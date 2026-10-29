import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import { ROOT, PORTS, inspectService, launchWorkspace, sameProject } from '../scripts/studio/start-workspace.mjs';

const id = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).name;
test('one owner starts both services and stops each once in reverse order', async () => {
  const calls = [], lines = [];
  const workspace = await launchWorkspace({
    inspect: async kind => { calls.push(`inspect:${kind}`); return false; },
    readerStart: async ({ port }) => { assert.equal(port, PORTS.reader); calls.push('start:reader'); return { stop: async () => calls.push('stop:reader') }; },
    studioStart: async ({ port }) => { assert.equal(port, PORTS.studio); calls.push('start:studio'); return { stop: async () => calls.push('stop:studio') }; },
    log: line => lines.push(line),
  });
  await workspace.stop(); await workspace.stop();
  assert.deepEqual(calls, ['inspect:reader', 'inspect:studio', 'start:reader', 'start:studio', 'stop:studio', 'stop:reader']);
  assert.equal(lines.filter(line => line.startsWith('Workspace ready:')).length, 1);
  const debug = JSON.parse(readFileSync(new URL('../.vscode/launch.json', import.meta.url), 'utf8')).configurations[0];
  assert.match(lines.find(line => line.startsWith('Workspace ready:')), new RegExp(debug.serverReadyAction.pattern));
  assert.equal(debug.program, '${workspaceFolder}/scripts/studio/start-workspace.mjs');
});

test('a matching pre-existing Studio is reused and never stopped', async () => {
  const calls = [];
  const workspace = await launchWorkspace({ inspect: async kind => kind === 'studio',
    readerStart: async () => ({ stop: async () => calls.push('stop:reader') }),
    studioStart: async () => { throw Error('Must reuse Studio'); }, log: () => {},
  });
  await workspace.stop(); assert.deepEqual(calls, ['stop:reader']);
});

test('a foreign busy port aborts before creating either child', async () => {
  const calls = [];
  await assert.rejects(launchWorkspace({ inspect: async kind => { if (kind === 'studio') throw Error('foreign port'); return false; },
    readerStart: async () => { calls.push('reader'); }, studioStart: async () => { calls.push('studio'); }, log: () => {},
  }), /foreign port/);
  assert.deepEqual(calls, []);
});

test('a failed Studio startup closes its owned reader', async () => {
  const calls = [];
  await assert.rejects(launchWorkspace({ inspect: async () => false,
    readerStart: async () => ({ stop: async () => calls.push('stop:reader') }),
    studioStart: async () => { throw Error('Studio startup failed'); }, log: () => {},
  }), /startup failed/);
  assert.deepEqual(calls, ['stop:reader']);
});

test('project identity requires both repository and project name', () => {
  const expected = { id, repoRoot: ROOT };
  assert.equal(sameProject(expected, expected), true);
  assert.equal(sameProject({ ...expected, id: 'another-project' }, expected), false);
  assert.equal(sameProject({ ...expected, repoRoot: ROOT + '-another' }, expected), false);
  assert.equal(sameProject(undefined, expected), false);
});

test('busy-port inspection reads actual loopback identity and refuses a foreign repository', async () => {
  const expected = { id, repoRoot: ROOT }; let project = expected;
  const server = http.createServer((_request, response) => { response.setHeader('content-type', 'application/json'); response.end(JSON.stringify({ ok: true, project })); });
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  try {
    const port = server.address().port;
    assert.equal(await inspectService('studio', port, expected), true);
    project = { ...expected, repoRoot: ROOT + '-foreign' };
    await assert.rejects(inspectService('studio', port, expected), /left running/);
  } finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
});
