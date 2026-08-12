import os from 'node:os';
import path from 'node:path';
import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skillsRoot = path.join(projectRoot, 'skills');
const codexHome = process.env.CODEX_HOME || path.join(os.homedir(), '.codex');
const installedSkillsRoot = path.join(codexHome, 'skills');
const skillNames = [];

async function findSkillDirs(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const found = [];
  if (entries.some(entry => entry.isFile() && entry.name === 'SKILL.md')) found.push(dir);
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    found.push(...await findSkillDirs(path.join(dir, entry.name)));
  }
  return found;
}

const skillDirs = await findSkillDirs(skillsRoot);

await mkdir(installedSkillsRoot, { recursive: true });

for (const sourceDir of skillDirs) {
  const skillName = path.basename(sourceDir);
  const targetDir = path.join(installedSkillsRoot, skillName);
  await rm(targetDir, { recursive: true, force: true });
  await cp(sourceDir, targetDir, { recursive: true });
  skillNames.push(skillName);
}

if (skillNames.length === 0) {
  throw new Error(`No skills found under ${skillsRoot}`);
}
console.log(`Installed ${skillNames.length} skill(s) to ${installedSkillsRoot}: ${skillNames.join(', ')}`);
