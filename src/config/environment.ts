import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import dotenv from 'dotenv';

export type EnvironmentName = 'dev' | 'qa' | 'staging' | 'prod';

export interface EnvironmentConfig {
  name: EnvironmentName;
  baseURL: string;
  headless: boolean;
}

const allowedEnvironments: EnvironmentName[] = ['dev', 'qa', 'staging', 'prod'];
const projectRoot = process.cwd();
const defaultEnvPath = resolve(projectRoot, '.env');

function readEnvironmentFile(path: string): Record<string, string> {
  if (!existsSync(path)) {
    return {};
  }

  return dotenv.parse(readFileSync(path));
}

function loadEnvironmentFiles(): EnvironmentName {
  const externalVariables = new Set(Object.keys(process.env));
  const defaultValues = readEnvironmentFile(defaultEnvPath);
  const selected = process.env.TEST_ENV ?? defaultValues.TEST_ENV ?? 'prod';

  if (!allowedEnvironments.includes(selected as EnvironmentName)) {
    throw new Error(`Unsupported TEST_ENV "${selected}". Use dev, qa, staging, or prod.`);
  }

  const environmentName = selected as EnvironmentName;
  const environmentFile = resolve(projectRoot, `.env.${environmentName}`);
  const environmentValues = readEnvironmentFile(environmentFile);

  for (const [key, value] of Object.entries(defaultValues)) {
    if (!externalVariables.has(key)) {
      process.env[key] = value;
    }
  }
  for (const [key, value] of Object.entries(environmentValues)) {
    if (!externalVariables.has(key)) {
      process.env[key] = value;
    }
  }

  return environmentName;
}

function parseBoolean(value: string | undefined, defaultValue: boolean): boolean {
  if (value === undefined) {
    return defaultValue;
  }

  if (value.toLowerCase() === 'true') {
    return true;
  }
  if (value.toLowerCase() === 'false') {
    return false;
  }

  throw new Error(`HEADLESS must be "true" or "false"; received "${value}".`);
}

function resolveBaseURL(name: EnvironmentName): string {
  const environmentVariable = `${name.toUpperCase()}_BASE_URL`;
  const configuredUrl = process.env.BASE_URL ?? process.env[environmentVariable];
  const baseURL = configuredUrl ?? (name === 'prod' ? 'https://www.carwale.com' : undefined);

  if (!baseURL) {
    throw new Error(
      `No base URL configured for ${name}. Set BASE_URL or ${environmentVariable} in the environment.`,
    );
  }

  let parsedURL: URL;
  try {
    parsedURL = new URL(baseURL);
  } catch (error) {
    throw new Error(`Invalid base URL "${baseURL}". Provide a full URL including https://.`, {
      cause: error,
    });
  }

  if (!['http:', 'https:'].includes(parsedURL.protocol)) {
    throw new Error(`Unsupported base URL protocol "${parsedURL.protocol}".`);
  }

  return parsedURL.toString().replace(/\/$/, '');
}

const name = loadEnvironmentFiles();

export const environment: EnvironmentConfig = {
  name,
  baseURL: resolveBaseURL(name),
  headless: parseBoolean(process.env.HEADLESS, true),
};
