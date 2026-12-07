import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { test } from 'node:test';

const deniedVolume = process.env.SECURITY_TEST_DENIED_VOLUME;
const cli = process.env.SECURITY_TEST_TOTAL_RECALL || 'total-recall';

function probe(...targets) {
  const result = spawnSync(cli, ['security', 'volume-probe', ...targets, '--json'], { encoding: 'utf8', timeout: 30000 });
  assert.ifError(result.error);
  const report = JSON.parse(result.stdout);
  assert.equal(report.schema, 'security-volume-probe/v1');
  return { result, report };
}

test('volume probe distinguishes a readable directory and an absent path', {
  skip: process.platform !== 'darwin' || !process.env.SECURITY_TEST_TOTAL_RECALL
}, () => {
  const missing = path.join(process.cwd(), `absent-volume-probe-target-${process.pid}`);
  const { result, report } = probe(process.cwd(), missing);
  assert.equal(result.status, 1);
  assert.equal(report.ok, false);
  assert.deepEqual(report.volumes[0].directory, { status: 'readable' });
  assert.equal(report.volumes[1].directory.status, 'unavailable');
  assert.equal(report.volumes[1].directory.error.code, 'ENOENT');
});

test('volume probe preserves EPERM on a mounted macOS backup volume', {
  skip: process.platform !== 'darwin' || !deniedVolume
}, () => {
  const { result, report } = probe(deniedVolume);
  assert.equal(result.status, 1);
  assert.equal(report.ok, false);
  const [volume] = report.volumes;
  assert.equal(volume.path, deniedVolume);
  assert.equal(volume.mount.mountPoint, deniedVolume);
  assert.ok(volume.mount.apfsRoles.includes('Backup'));
  assert.equal(volume.directory.status, 'denied');
  assert.equal(volume.directory.error.code, 'EPERM');
});
