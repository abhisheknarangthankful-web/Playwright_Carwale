import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import pino, { type Logger as PinoLogger } from 'pino';
import type { TestInfo } from '@playwright/test';

const logsDirectory = resolve(process.cwd(), 'logs');
mkdirSync(logsDirectory, { recursive: true });

export class TestLogger {
  private readonly sink: PinoLogger;
  private readonly entries: string[] = [];
  private readonly maxEntries = 500;

  constructor(testInfo: TestInfo) {
    const safeId = `${testInfo.testId}-${testInfo.retry}`.replace(/[^a-zA-Z0-9_-]/g, '_');
    const file = resolve(logsDirectory, `${safeId}-${process.pid}.log`);
    const level = process.env.LOG_LEVEL ?? 'info';

    this.sink = pino(
      {
        level,
        base: {
          testId: testInfo.testId,
          project: testInfo.project.name,
          worker: testInfo.workerIndex,
          retry: testInfo.retry,
        },
        timestamp: pino.stdTimeFunctions.isoTime,
      },
      pino.destination({ dest: file, sync: true }),
    );
  }

  info(message: string, fields: Record<string, unknown> = {}): void {
    this.write('info', message, fields);
    this.sink.info(fields, message);
  }

  warn(message: string, fields: Record<string, unknown> = {}): void {
    this.write('warn', message, fields);
    this.sink.warn(fields, message);
  }

  error(message: string, error?: unknown, fields: Record<string, unknown> = {}): void {
    const errorMessage = error instanceof Error ? error.message : String(error ?? '');
    this.write('error', message, { ...fields, error: errorMessage });
    this.sink.error({ ...fields, err: error }, message);
  }

  debug(message: string, fields: Record<string, unknown> = {}): void {
    this.write('debug', message, fields);
    this.sink.debug(fields, message);
  }

  async attach(testInfo: TestInfo): Promise<void> {
    await testInfo.attach('execution-log', {
      body: this.entries.join('\n'),
      contentType: 'application/x-ndjson',
    });
  }

  private write(level: string, message: string, fields: Record<string, unknown>): void {
    if (this.entries.length >= this.maxEntries) {
      this.entries.shift();
    }

    this.entries.push(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        level,
        message,
        ...fields,
      }),
    );
  }
}

export function createTestLogger(testInfo: TestInfo): TestLogger {
  return new TestLogger(testInfo);
}
