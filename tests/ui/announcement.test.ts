import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { activeScreen, closeModal, closeScreen, el, openModal, openScreen } from '../../src/ui/dom';
import { ANNOUNCEMENT_SEEN_KEY, createAnnouncementPresenter, type AnnouncementSurface } from '../../src/ui/announcement';
import { StubNode, stubDocument } from './stubDom';

const appBase = new URL('https://example.test/game/');
const testMessage = {
  title: 'Club bulletin',
  body: 'There is a new guide to explore.',
  cta: { kind: 'action', action: 'settings', label: 'Open Settings' },
};
const stubBody = () => document.body as unknown as StubNode;
const card = () => stubBody().querySelector('.nrl-announcement');
const liveStorage = () => {
  const map = new Map<string, string>();
  return { getItem: vi.fn((key: string) => map.get(key) ?? null), setItem: vi.fn((key: string, value: string) => map.set(key, value)) };
};

function harness(start: AnnouncementSurface = 'title', sessionStore = liveStorage()) {
  let surface = start;
  const openAction = vi.fn(), openLink = vi.fn();
  const update = (next: AnnouncementSurface) => { surface = next; };
  const presenter = createAnnouncementPresenter({ appBase, surface: () => surface, openAction, openLink, sessionStore });
  return { ...presenter, update, openAction, openLink, sessionStore };
}

beforeEach(() => {
  stubDocument();
  vi.stubGlobal('HTMLElement', StubNode);
  vi.stubGlobal('window', { location: { origin: appBase.origin } });
});
afterEach(() => {
  closeModal();
  closeScreen();
  vi.unstubAllGlobals();
});

describe('offline launch announcement (#451)', () => {
  it('defaults to nothing without an injected, usable message', () => {
    const presenter = harness();
    expect(presenter.show(null)).toBe(false);
    expect(card()).toBeNull();
    expect(presenter.sessionStore.setItem).not.toHaveBeenCalled();
  });

  it('lets a valid title message dispatch exactly once without allowing a second message in this page', () => {
    const presenter = harness();
    expect(presenter.show(testMessage)).toBe(true);
    expect(card()?.attrs).toMatchObject({ role: 'dialog', 'aria-modal': 'true' });
    const action = card()?.querySelector('.nrl-btn-primary');
    action?.click();
    action?.click();
    expect(presenter.openAction.mock.calls).toEqual([['settings']]);
    expect(card()).toBeNull();
    expect(presenter.show({ ...testMessage, title: 'Another' })).toBe(false);
    expect(harness().show(testMessage)).toBe(false);
    expect(presenter.sessionStore.setItem.mock.calls).toEqual([[ANNOUNCEMENT_SEEN_KEY, '1']]);
  });

  it('honours the separate seen marker across document reload', () => {
    const session = liveStorage();
    expect(harness('title', session).show(testMessage)).toBe(true);
    closeModal();
    stubDocument();
    expect(harness('between-matches', session).show(testMessage)).toBe(false);
    expect(card()).toBeNull();
  });

  it('keeps playing if session storage is unavailable', () => {
    const missing = { getItem: vi.fn(() => { throw new Error('denied'); }), setItem: vi.fn(() => { throw new Error('denied'); }) };
    const presenter = harness('title', missing);
    expect(presenter.show(testMessage)).toBe(true);
    card()?.querySelector('.nrl-announcement-close')?.click();
    expect(card()).toBeNull();
    expect(presenter.show(testMessage)).toBe(false);
  });

  it('does not take over a modal or navigation sheet; rejected attempts do not count as seen', () => {
    const presenter = harness();
    openModal(el('div', { text: 'Another dialog' }));
    expect(presenter.show(testMessage)).toBe(false);
    expect(stubBody().textContent).toContain('Another dialog');
    closeModal();
    openScreen(el('div', { text: 'Another screen' }));
    expect(presenter.show(testMessage)).toBe(false);
    expect(activeScreen()?.textContent).toBe('Another screen');
    closeScreen();
    expect(presenter.sessionStore.setItem).not.toHaveBeenCalled();
    expect(presenter.show(testMessage)).toBe(true);
  });

  it('defers while playing and closes without dispatch when leaving the original surface', () => {
    const presenter = harness('unavailable');
    const message = { ...testMessage, cta: { kind: 'action', action: 'league', label: 'Open League' } };
    expect(presenter.show(message)).toBe(false);
    presenter.update('title');
    expect(presenter.show(message)).toBe(false); // League belongs to the club.
    presenter.update('between-matches');
    expect(presenter.show(message)).toBe(true);
    const action = card()?.querySelector('.nrl-btn-primary');
    presenter.update('unavailable');
    action?.click(); // A stale input cannot dispatch even before surfaceChanged arrives.
    expect(card()).toBeNull();
    expect(presenter.openAction).not.toHaveBeenCalled();
    expect(presenter.openLink).not.toHaveBeenCalled();
  });

  it('can remove itself on a surface change without closing a replacement dialog', () => {
    const presenter = harness();
    expect(presenter.show(testMessage)).toBe(true);
    presenter.update('between-matches');
    presenter.surfaceChanged();
    expect(card()).toBeNull();
    openModal(el('div', { text: 'Recovery' }));
    presenter.update('unavailable');
    presenter.surfaceChanged();
    expect(stubBody().textContent).toContain('Recovery');
  });

  it('renders literal markup as text, ignores unsafe art and gives a validated link only to the injected callback', () => {
    const presenter = harness();
    expect(presenter.show({ ...testMessage, title: '<b>Fixture</b>', body: '<img src=x onerror=alert(1)>',
      image: { src: '//elsewhere.test/promo/art.png' }, cta: { kind: 'link', url: 'https://example.net/guide', label: 'Read guide' } })).toBe(true);
    expect(card()?.textContent).toContain('<img src=x onerror=alert(1)>');
    expect(card()?.all().some(node => node.tagName === 'IMG')).toBe(false);
    card()?.querySelector('.nrl-btn-primary')?.click();
    expect(presenter.openLink.mock.calls).toEqual([['https://example.net/guide']]);
    expect(presenter.openAction).not.toHaveBeenCalled();
  });

  it('resolves local raster art beneath the trusted app subpath', () => {
    const presenter = harness();
    expect(presenter.show({ ...testMessage, image: { src: '/promo/badges/guide.png', alt: 'Guide badge' } })).toBe(true);
    const image = card()?.all().find(node => node.tagName === 'IMG');
    expect(image?.attrs).toMatchObject({ src: 'https://example.test/game/promo/badges/guide.png', alt: 'Guide badge' });
  });

  it.each(['promo/../bad.png', 'promo/%2e%2e/bad.png', 'promo/guide.svg', 'promo/guide.png?redirect=elsewhere'])(
    'keeps the message available without untrusted art %j', src => {
      expect(harness().show({ ...testMessage, image: { src } })).toBe(true);
      expect(card()?.all().some(node => node.tagName === 'IMG')).toBe(false);
    });

  it.each([
    'javascript:alert(1)', 'data:text/html,test', 'https://', 'https:///example.net', 'https://user:secret@example.net/', 'http://example.net', '//example.net', 'https://example.net\\@other.net', 'https://example.net\n/guide',
  ])('rejects unsafe or malformed link %j without marking seen', (url) => {
    const presenter = harness();
    expect(presenter.show({ ...testMessage, cta: { kind: 'link', label: 'Continue', url } })).toBe(false);
    expect(presenter.sessionStore.setItem).not.toHaveBeenCalled();
    expect(presenter.openLink).not.toHaveBeenCalled();
  });

  it('does not accept arbitrary game commands', () => {
    const presenter = harness('between-matches');
    expect(presenter.show({ ...testMessage, cta: { kind: 'action', action: 'advanceWeek', label: 'Play' } })).toBe(false);
    expect(presenter.openAction).not.toHaveBeenCalled();
  });
});
