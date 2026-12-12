// System Back, installed once before the title can open a dialog.
import { activeScreen, closeModal, closeScreen, dialogOpen, onDialogChange, onScreenChange } from './dom';
import { isIosSafari } from '../fx/pwa';
import { APP_PLATFORM } from '../platform';

type Action = () => void;
let officeBack: Action | null = null;
let matchBack: Action | null = null;
let sync: Action | undefined;

// Replacing a sheet can close and reopen the slot in the same turn.
function changed(): void {
  if (sync) queueMicrotask(sync);
}

export function setOfficeBack(action: Action | null): void {
  officeBack = action;
  changed();
}

export function setMatchBack(action: Action | null): void {
  matchBack = action;
  changed();
}

function topAction(): Action | null {
  if (dialogOpen()) return closeModal;
  if (activeScreen()) return closeScreen;
  return officeBack ?? matchBack;
}

export function closeTopMost(): boolean {
  const action = topAction();
  if (!action) return false;
  action();
  return true;
}

async function installAndroidBack(): Promise<void> {
  const { App } = await import('@capacitor/app');
  await App.addListener('backButton', closeTopMost);
  // Disabled in capacitor.config.ts so the original dispatcher handles an empty stack.
  let enabled = false;
  sync = () => {
    const needed = topAction() !== null;
    if (enabled === needed) return;
    enabled = needed;
    void App.toggleBackButtonHandler({ enabled });
  };
  sync();
}

function installBrowserBack(): void {
  // Back lands on the original entry. A fresh push there replaces the forward
  // entry, so even nested dialogs and repeated visits cost just one slot.
  const sentinel = () => history.state?.nrlBack === true;
  // On iOS Safari, traversing history on a tap to dismiss can break the next
  // reload. Keep the slot for the next sheet or pass a real Back through.
  // Android must retire it on close so Back at the root can leave the app.
  const retireOnClose = !isIosSafari();
  let armed = sentinel();
  let retiring = false;
  const reconcile = () => {
    if (retiring) return;
    if (topAction()) {
      armed = true;
      if (!sentinel()) history.pushState({ nrlBack: true }, '', window.location.href);
    } else if (retireOnClose && sentinel()) {
      retiring = true;
      history.back();
    }
  };
  window.addEventListener('popstate', () => {
    // A tap on Close already did the work. A new sheet may have opened since.
    const popped = armed && !sentinel();
    armed = sentinel();
    if (!retiring && popped && !closeTopMost()) {
      // Nothing open. Continue to the page the player came from.
      history.back();
      return;
    }
    retiring = false;
    reconcile();
  });
  // A reload can restore the sentinel. Reuse it on the next open instead of
  // starting a second navigation while WebKit is restoring the page.
  sync = reconcile;
  if (topAction()) reconcile();
}

export function installBack(): void {
  if (APP_PLATFORM === 'ios') return;
  onDialogChange(changed);
  onScreenChange(changed);
  if (APP_PLATFORM === 'android') void installAndroidBack();
  else installBrowserBack();
}
