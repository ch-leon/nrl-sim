/** Shared positioning and document-listener lifetime for menus attached to screen controls. */
export interface AnchoredMenu {
  readonly isOpen: boolean;
  open(menu: HTMLElement): void;
  close(restoreFocus?: boolean): void;
  dispose(): void;
}

export function anchoredMenu(trigger: HTMLElement): AnchoredMenu {
  let menu: HTMLElement | null = null;
  let disposed = false;
  let listening = false;
  let observer: MutationObserver | null = null;

  const position = (): boolean => {
    const host = trigger.closest('.nrl-screen') as HTMLElement | null;
    if (!host || !menu) return false;
    const hostRect = host.getBoundingClientRect();
    const triggerRect = trigger.getBoundingClientRect();
    const top = Math.round(triggerRect.bottom - hostRect.top + 4);
    menu.style.top = `${top}px`;
    menu.style.maxHeight = `calc(100% - ${top + 4}px)`;
    menu.style.right = `${Math.max(14, Math.round(hostRect.right - triggerRect.right))}px`;
    return true;
  };

  const cleanupListeners = (): void => {
    if (!listening) return;
    listening = false;
    document.removeEventListener('pointerdown', outside, true);
    document.removeEventListener('keydown', onKey, true);
    if (typeof window !== 'undefined') window.removeEventListener('resize', onResize);
    observer?.disconnect();
    observer = null;
  };

  const close = (restoreFocus = false): void => {
    menu?.remove();
    menu = null;
    trigger.setAttribute('aria-expanded', 'false');
    cleanupListeners();
    if (restoreFocus && trigger.isConnected) trigger.focus();
  };

  const outside = (event: Event): void => {
    const open = menu;
    if (!open) return;
    if (!trigger.isConnected || !open.isConnected) { close(); return; }
    const target = event.target as Node | null;
    if (target && !trigger.contains(target) && !open.contains(target)) close();
  };

  const onKey = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || !menu) return;
    event.preventDefault();
    event.stopPropagation();
    close(true);
  };

  const onResize = (): void => {
    if (!trigger.isConnected || !menu?.isConnected || !position()) close();
  };

  return {
    get isOpen(): boolean { return menu !== null; },
    open(next): void {
      if (disposed || !trigger.isConnected) return;
      if (menu) close();
      const host = trigger.closest('.nrl-screen') as HTMLElement | null;
      if (!host) return;
      menu = next;
      if (!position()) { menu = null; return; }
      host.append(next);
      trigger.setAttribute('aria-expanded', 'true');
      document.addEventListener('pointerdown', outside, true);
      document.addEventListener('keydown', onKey, true);
      if (typeof window !== 'undefined') window.addEventListener('resize', onResize);
      listening = true;
      if (typeof MutationObserver !== 'undefined' && document.documentElement) {
        observer = new MutationObserver(() => {
          if (!trigger.isConnected || !menu?.isConnected) close();
        });
        observer.observe(document.documentElement, { childList: true, subtree: true });
      }
    },
    close,
    dispose(): void {
      if (disposed) return;
      disposed = true;
      close();
    },
  };
}
