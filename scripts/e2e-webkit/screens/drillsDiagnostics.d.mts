import type { Browser, BrowserContext, Page } from 'playwright-core';

interface FailureDetail {
  kind: string;
  step: string;
  message: string;
  browserConnected: boolean;
  pageClosed: boolean | null;
  browserContexts: number;
}

interface MemorySnapshot {
  nodeRssBytes: number;
  hostFreeBytes: number;
  hostTotalBytes: number;
}

interface DrillsReport {
  problems: string[];
  failure?: FailureDetail & {
    memoryAtStart: MemorySnapshot;
    memoryAtFailure: MemorySnapshot;
    events: { name: string; step: string; elapsedMs: number; cleaningUp: boolean }[];
    screenshotError?: string;
  };
  operationFailure?: FailureDetail & { memoryAtFailure: MemorySnapshot };
  cleanupError?: string;
}

export function withDrillDiagnostics(
  browser: Browser,
  viewport: { width: number; height: number },
  rec: DrillsReport,
  screenshot: (page: Page, name: string) => Promise<unknown>,
  check: (options: {
    ctx: BrowserContext;
    openPage(): Promise<Page>;
    step(name: string): void;
    problem(...problems: string[]): void;
    shot(name: string): Promise<void>;
  }) => Promise<void>,
): Promise<void>;
