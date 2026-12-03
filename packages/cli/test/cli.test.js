import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const __dirname = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const packageJson = require('../package.json');
const cliPath = join(__dirname, '..', 'dist', 'index.js');

function runCli(args) {
  return spawnSync(process.execPath, [cliPath, ...args], {
    cwd: join(__dirname, '..'),
    encoding: 'utf8',
  });
}

test('prints help with the package version', () => {
  const result = runCli(['--help']);

  assert.equal(result.status, 0);
  assert.match(result.stdout, new RegExp(`sessionstellar v${packageJson.version}`));
});

test('prints version for long and short version flags', () => {
  for (const flag of ['--version', '-v']) {
    const result = runCli([flag]);

    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), packageJson.version);
    assert.equal(result.stderr, '');
  }
});
