import { spawnSync } from 'node:child_process';
import { mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

/**
 * A disposable folder for real Git runs. Git there sees no inherited `GIT_*` variable, such as a
 * hook's `GIT_DIR` or `GIT_INDEX_FILE` or injected config, no system or global config or ignores,
 * and no repository around the temporary folder.
 * @param {import('node:test').TestContext} t
 * @param {string} prefix
 * @param {NodeJS.ProcessEnv} [inherited] the environment to start from
 */
export async function disposableGit(t, prefix, inherited = process.env) {
  const root = await realpath(await mkdtemp(path.join(os.tmpdir(), prefix)));
  t.after(() => rm(root, { recursive: true, force: true }));
  const empty = path.join(root, 'empty-config');
  await writeFile(empty, '');
  /** @type {NodeJS.ProcessEnv} */
  const env = Object.fromEntries(Object.entries(inherited).filter(([name]) => !name.toUpperCase().startsWith('GIT_')));
  Object.assign(env, { GIT_CONFIG_GLOBAL: empty, GIT_CONFIG_NOSYSTEM: '1', GIT_CEILING_DIRECTORIES: path.dirname(root) });
  const git = (/** @type {string} */ cwd, /** @type {string[]} */ ...args) =>
    spawnSync('git', ['-c', `core.excludesFile=${empty}`, '-c', 'init.defaultBranch=main', ...args], { cwd, encoding: 'utf8', env });
  return { root, git };
}
