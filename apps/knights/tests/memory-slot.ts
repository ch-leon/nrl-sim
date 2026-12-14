export class Slot implements Storage {
  data = new Map<string, string>();
  writes = 0;
  blocked = false;
  get length() { return this.data.size; }
  key(i: number) { return [...this.data.keys()][i] ?? null; }
  getItem(key: string) { return this.data.get(key) ?? null; }
  setItem(key: string, value: string) {
    if (this.blocked) throw new Error('No space');
    this.writes++;
    this.data.set(key, value);
  }
  removeItem(key: string) { this.data.delete(key); }
  clear() { this.data.clear(); }
}
