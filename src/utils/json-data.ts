import { readFileSync } from 'node:fs';
import { isAbsolute, resolve, sep } from 'node:path';

const testDataDirectory = resolve(process.cwd(), 'test-data');

export function readJsonData<T>(relativePath: string): T {
  if (isAbsolute(relativePath)) {
    throw new Error('Test data paths must be relative to the test-data directory.');
  }

  const filePath = resolve(testDataDirectory, relativePath);
  if (!filePath.startsWith(`${testDataDirectory}${sep}`)) {
    throw new Error(`Test data path "${relativePath}" resolves outside the test-data directory.`);
  }

  let contents: string;
  try {
    contents = readFileSync(filePath, 'utf-8');
  } catch (error) {
    throw new Error(`Unable to read test data file "${relativePath}".`, { cause: error });
  }

  try {
    return JSON.parse(contents) as T;
  } catch (error) {
    throw new Error(`Test data file "${relativePath}" is not valid JSON.`, { cause: error });
  }
}
