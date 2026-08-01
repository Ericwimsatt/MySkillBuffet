import os from 'node:os';
import path from 'node:path';
import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const skillDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const codexHome = process.env.CODEX_HOME || path.join(os.homedir(), '.codex');
const targetDir = path.join(codexHome, 'skills', 'create-design-language');

await mkdir(path.dirname(targetDir), { recursive: true });
await rm(targetDir, { recursive: true, force: true });
await cp(skillDir, targetDir, { recursive: true });

console.log(`Installed create-design-language to ${targetDir}`);
