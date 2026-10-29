// One foreground owner for this repository's reader and Studio. No Astro CLI daemon.
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createServer } from 'node:net';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
export const PORTS = { reader: 8900, studio: 8901 };
const SCRIPT = fileURLToPath(import.meta.url), HOST = '127.0.0.1';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

export function sameProject(actual, expected) {
  const normalize = value => process.platform === 'win32' ? path.resolve(value).toLowerCase() : path.resolve(value);
  return actual?.id === expected.id && typeof actual.repoRoot === 'string' && normalize(actual.repoRoot) === normalize(expected.repoRoot);
}

async function available(port) {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', error => error.code === 'EADDRINUSE' ? resolve(false) : reject(error));
    probe.listen(port, HOST, () => probe.close(() => resolve(true)));
  });
}

export async function inspectService(kind, port, project) {
  if (await available(port)) return false;
  const url = `http://${HOST}:${port}${kind === 'reader' ? '/__workspace' : '/api/health'}`;
  let identity;
  try { identity = (await (await fetch(url, { signal: AbortSignal.timeout(1500) })).json()).project; } catch { /* Foreign or older service. */ }
  if (!sameProject(identity, project)) throw new Error(`Port ${port} is occupied by a service that cannot be identified as ${project.id}. It was left running; stop it through its owner before starting this workspace.`);
  return true;
}

async function startReader({ repoRoot, port, project }) {
  const site = path.join(repoRoot, 'site'), require = createRequire(path.join(site, 'package.json'));
  const { dev } = await import(pathToFileURL(require.resolve('astro')).href);
  const server = await dev({
    root: site, server: { host: HOST, port },
    vite: { server: { strictPort: true }, plugins: [{ name: 'local-workspace-identity', configureServer(vite) {
      vite.middlewares.use((request, response, next) => {
        if (request.url?.split('?')[0] !== '/__workspace') return next();
        response.setHeader('content-type', 'application/json'); response.end(JSON.stringify({ project }));
      });
    } }] },
  });
  return { stop: () => server.stop() };
}

async function startStudio({ repoRoot, port, built }) {
  const app = path.join(repoRoot, 'apps/mtw');
  const child = spawn(process.execPath, ['--import', 'tsx', SCRIPT, '--studio-child', String(port), ...(built ? ['--built'] : [])], {
    cwd: app, stdio: ['inherit', 'inherit', 'inherit', 'ipc'], windowsHide: true,
  });
  const closed = new Promise(resolve => { child.once('exit', code => resolve(code ?? 1)); child.once('error', () => resolve(1)); });
  const stop = async () => {
    if (!child.pid || child.exitCode !== null || child.signalCode) return;
    if (child.connected) child.send('stop');
    await Promise.race([closed, sleep(4000)]);
    if (child.exitCode === null && !child.signalCode) { child.kill(); await closed; }
  };
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Studio did not become ready within 30 seconds.')), 30000);
      const finish = (error) => { clearTimeout(timer); child.off('message', ready); child.off('exit', failed); child.off('error', finish); error ? reject(error) : resolve(); };
      const ready = message => { if (message === 'ready') finish(); };
      const failed = code => finish(new Error(`Studio exited before readiness (${code}).`));
      child.on('message', ready); child.once('exit', failed); child.once('error', finish);
    });
  } catch (error) { await stop(); throw error; }
  return { stop, closed };
}

/** Dependencies are injected only for the small ownership/lifecycle tests. */
export async function launchWorkspace({ repoRoot = ROOT, reader = true, studio = true, built = false, inspect = inspectService, readerStart = startReader, studioStart = startStudio, log = console.log } = {}) {
  const project = { id: JSON.parse(readFileSync(path.join(repoRoot, 'package.json'), 'utf8')).name, repoRoot };
  const requested = [reader && ['reader', PORTS.reader], studio && ['studio', PORTS.studio]].filter(Boolean);
  const status = [];
  // Check both ports before creating either service. Never stop or steal a pre-existing listener.
  for (const [kind, port] of requested) status.push({ kind, port, reused: await inspect(kind, port, project) });
  const owned = []; let stopping;
  const stop = () => stopping ??= (async () => { for (const service of owned.slice().reverse()) { try { await service.stop(); } catch (error) { console.error(`Could not close owned ${service.kind}: ${error.message}`); } } })();
  try {
    for (const service of status) {
      if (service.reused) { log(`Reusing ${project.id} ${service.kind} on ${service.port}.`); continue; }
      const handle = await (service.kind === 'reader' ? readerStart : studioStart)({ repoRoot, port: service.port, project, built });
      owned.push({ ...handle, kind: service.kind });
    }
  } catch (error) { await stop(); throw error; }
  const url = `http://${HOST}:${studio ? PORTS.studio : PORTS.reader}/`;
  log(`${studio ? 'Workspace' : 'Reader'} ready: ${url}`);
  if (reader && studio) log(`Comic reader: http://${HOST}:${PORTS.reader}/`);
  return { stop, status, studioClosed: owned.find(service => service.kind === 'studio')?.closed };
}

async function studioChild(args) {
  const port = Number(args[args.indexOf('--studio-child') + 1]);
  const appRoot = path.join(ROOT, 'apps/mtw');
  const { startApp } = await import(pathToFileURL(path.join(appRoot, 'server/app.ts')).href);
  const app = await startApp({ repoRoot: ROOT, appRoot, port, dev: !args.includes('--built') });
  let stopping = false;
  const stop = async () => { if (stopping) return; stopping = true; await app.close(); process.exit(0); };
  process.on('message', message => { if (message === 'stop') void stop(); });
  process.on('disconnect', () => void stop()); process.on('SIGINT', () => void stop()); process.on('SIGTERM', () => void stop());
  process.send?.('ready');
}

export async function runWorkspace(args = process.argv.slice(2)) {
  if (args.includes('--studio-child')) return studioChild(args);
  const reader = !args.includes('--studio-only'), studio = !args.includes('--reader-only');
  for (const directory of [reader && 'site', studio && 'apps/mtw'].filter(Boolean)) {
    if (!existsSync(path.join(ROOT, directory, 'node_modules'))) throw new Error(`Install this workspace dependency first: npm --prefix ${directory} ci`);
  }
  if (args.includes('--built') && studio && !existsSync(path.join(ROOT, 'apps/mtw/dist/web/index.html'))) throw new Error('Build Studio first: npm --prefix apps/mtw run build');
  let workspace, stopping = false;
  const stop = async (code = 0) => { if (stopping) return; stopping = true; await workspace?.stop(); process.exit(code); };
  process.on('SIGINT', () => void stop()); process.on('SIGTERM', () => void stop());
  process.on('message', message => { if (message === 'stop') void stop(); }); process.on('disconnect', () => void stop());
  workspace = await launchWorkspace({ reader, studio, built: args.includes('--built') });
  workspace.studioClosed?.then(code => { if (!stopping) { console.error(`Studio stopped (${code}); closing its owned reader.`); void stop(code || 1); } });
}

if (process.argv[1] && path.resolve(process.argv[1]) === SCRIPT) runWorkspace().catch(error => { console.error(error.message); process.exitCode = 1; });
