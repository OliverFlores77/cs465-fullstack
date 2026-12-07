import { InjectionToken } from '@angular/core';

// the token other files use to get to the browser's local storage
export const BROWSER_STORAGE = new InjectionToken<Storage>('Browser Storage', {
  providedIn: 'root',
  factory: () => localStorage
});

export class Storage {
}
