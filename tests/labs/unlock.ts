// Tests that open Developer settings the way a tester does after the title-logo unlock
// (Leon, 8 Dec 2026): the device key set before the screen is drawn. Uses the stubbed
// localStorage the test already has, or stubs one (vi.unstubAllGlobals takes it away).
import { DEV_SETTINGS_UNLOCK_KEY } from '../../src/core/storageKeys';
import { stubLocalStorage } from '../commercial/memStorage';

export function unlockDevSettings(): void {
  if (typeof localStorage === 'undefined') stubLocalStorage();
  localStorage.setItem(DEV_SETTINGS_UNLOCK_KEY, '1');
}
