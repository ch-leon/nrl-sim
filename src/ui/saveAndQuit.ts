import { saveForQuit } from '../core/save';
import { reloadApp } from './back';
import type { Nav } from './nav';
import { confirmDialog } from './parts';

export function registerSaveAndQuit(nav: Nav, reload = reloadApp): void {
  const quit = (): void => {
    const problem = saveForQuit();
    if (!problem) {
      reload();
      return;
    }
    const dialog = confirmDialog({
      title: 'Couldn’t save & quit',
      line: problem,
      cancel: 'Keep playing',
      confirm: 'Retry save & quit',
      onConfirm: quit,
    });
    dialog.querySelector<HTMLElement>('[data-confirm="no"]')?.focus();
  };
  nav.registerScreen('quit', 'Save & quit', quit, { gear: true });
}
