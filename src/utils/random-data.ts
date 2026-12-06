import { randomInt, randomUUID } from 'node:crypto';

export function uniqueTestId(prefix = 'test'): string {
  if (!/^[a-zA-Z0-9_-]+$/.test(prefix)) {
    throw new Error('Test ID prefixes may contain only letters, numbers, underscores, and hyphens.');
  }

  return `${prefix}-${randomUUID()}`;
}

export function testEmail(domain = 'example.test'): string {
  if (!/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(domain)) {
    throw new Error(`Invalid test email domain "${domain}".`);
  }

  return `qa-${randomUUID()}@${domain}`;
}

export function randomInteger(minimum: number, maximum: number): number {
  if (!Number.isInteger(minimum) || !Number.isInteger(maximum) || minimum > maximum) {
    throw new Error('randomInteger requires integer bounds where minimum <= maximum.');
  }

  return randomInt(minimum, maximum + 1);
}
