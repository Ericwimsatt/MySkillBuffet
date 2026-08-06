import os from 'node:os';
import path from 'node:path';
import { access, cp, mkdir, readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skillsRoot = path.join(projectRoot, 'skills');
const codexHome = process.env.CODEX_HOME || path.join(os.homedir(), '.codex');
const installedSkillsRoot = path.join(codexHome, 'skills');
const entries = await readdir(skillsRoot, { withFileTypes: true });
const skillNames = [];

await mkdir(installedSkillsRoot, { recursive: true });

for (const entry of entries) {
  if (!entry.isDirectory()) continue;

  const sourceDir = path.join(skillsRoot, entry.name);
  try {
    await access(path.join(sourceDir, 'SKILL.md'));
  } catch {
    continue;
  }

  const targetDir = path.join(installedSkillsRoot, entry.name);
  await rm(targetDir, { recursive: true, force: true });
  await cp(sourceDir, targetDir, { recursive: true });
  skillNames.push(entry.name);
}

if (skillNames.length === 0) {
  throw new Error(`No skills found under ${skillsRoot}`);
}
console.log(`Installed ${skillNames.length} skill(s) to ${installedSkillsRoot}: ${skillNames.join(', ')}`);
