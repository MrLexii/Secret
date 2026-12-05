import { Injectable, signal } from '@angular/core';

const KEY = 'pages-decouvertes';

@Injectable({ providedIn: 'root' })
export class DiscoveryService {
  private _found = signal<string[]>(this.load());

  private load(): string[] {
    try { return JSON.parse(localStorage.getItem(KEY) ?? '[]'); }
    catch { return []; }
  }

  isFound(id: string): boolean {
    return this._found().includes(id);
  }

  count(): number {
    return this._found().length;
  }

  discover(id: string) {
    if (this._found().includes(id)) return;
    const next = [...this._found(), id];
    this._found.set(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  }
}