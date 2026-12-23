import type { ChildProcess } from 'node:child_process';
export function startPreview(options: { dist: string; port: number }): { server: ChildProcess; ready: Promise<void> };
