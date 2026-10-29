// Internal Studio-only entrypoint. The normal app command is `npm run dev` (reader8900 + Studio8901).
import { spawnSync } from 'node:child_process';
import { runWorkspace, ROOT, PORTS } from './start-workspace.mjs';

const args = process.argv.slice(2);
const portAt = args.indexOf('--port');
if (portAt >= 0 && Number(args[portAt + 1]) !== PORTS.studio) throw new Error(`Comic Studio uses fixed port ${PORTS.studio}; no automatic port drift.`);
if (args.includes('--build')) {
  const result = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['--prefix', 'apps/mtw', 'run', 'build'], { cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32', windowsHide: true });
  process.exitCode = result.status ?? 1;
} else {
  await runWorkspace(['--studio-only', ...(args.includes('--built') ? ['--built'] : [])]);
}