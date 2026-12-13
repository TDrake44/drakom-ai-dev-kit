import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

const source = new URL('../skills/drakom-ship/SKILL.md', import.meta.url);

test('ship limits authority to one explicit request, with no dependency on sibling installs', async () => {
  const text = (await readFile(source, 'utf8')).replace(/\s+/g, ' ');
  for (const rule of [
    /explicit.*drakom-ship/i, /never.*merge.*deploy/i, /never.*force.push/i,
    /draft.*promot/i, /no.*settings/i, /missing.*below/i,
    /authorized.*sharing.*quota/i, /without GitHub/i, /same.*branch.*base/i,
    /never.*second PR/i, /never.*post.*review/i,
  ]) assert.match(text, rule);
  assert.doesNotMatch(text, /skills\/drakom-|\.agents\/skills|\.claude\/skills/);
});

test('ship bounds repairs and distinguishes pending evidence from success', async () => {
  const text = (await readFile(source, 'utf8')).replace(/\s+/g, ' ');
  for (const rule of [
    /three repair rounds/i, /same.*check.*twice/i, /unresolved.*findings/i,
    /pending/i, /fresh.*review/i, /current base and head/i, /required approvals/i,
    /Ready to merge/, /Needs inspection/, /Blocked/, /pre-existing/i,
  ]) assert.match(text, rule);
});

test('the documented preflight detects staged, unstaged and untracked changes in a real repo', async (t) => {
  const text = await readFile(source, 'utf8');
  const command = text.match(/`git status (--porcelain=v1 --untracked-files=all)`/);
  assert.ok(command);
  const root = await mkdtemp(path.join(os.tmpdir(), 'ship-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const git = (/** @type {string[]} */ ...args) => {
    const result = spawnSync('git', args, { cwd: root, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    return result.stdout;
  };
  git('init', '-q');
  const changes = () => git('status', ...command[1].split(' '));
  assert.equal(changes(), '');
  await writeFile(path.join(root, 'tracked'), 'first');
  git('add', 'tracked');
  await writeFile(path.join(root, 'tracked'), 'second');
  await writeFile(path.join(root, 'extra'), 'third');
  assert.match(changes(), /^AM tracked$/m);
  assert.match(changes(), /^\?\? extra$/m);
});

test('ship distinguishes withheld publication, a moving base and missing evidence on a PR', async () => {
  const text = (await readFile(source, 'utf8')).replace(/\s+/g, ' ');
  assert.match(text, /base moves.*full review.*without.*repair/i);
  assert.match(text, /Blocked.{0,280}cannot publish/i);
  assert.match(text, /Needs inspection.{0,120}published/i);
  assert.match(text, /initial failure.*counts/i);
  assert.match(text, /shared account.*independence/i);
});
