import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const ROOT_DIR = path.resolve(here, '..');
export const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
export const CONTENT_DIR = process.env.CONTENT_DIR || path.join(here, 'content');
export const DB_PATH = process.env.DB_PATH || path.join(ROOT_DIR, 'data', 'lernkurs.db');

// Ein Durchlauf gilt ab 80 % richtiger Antworten als bestanden.
export const PASS_PERCENT = 80;

export const DEFAULT_PORT = 3100;
