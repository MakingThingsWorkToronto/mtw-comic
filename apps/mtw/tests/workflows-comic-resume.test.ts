import { afterEach, describe, expect, it } from 'vitest';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Services, TerminalInfo } from '../modules/types';
import { RunEngine } from '../modules/workflows/lib/engine';
import type { RunState } from '../modules/workflows/lib/engine';
import { WorkflowSchema, problemsOf } from '../modules/workflows/lib/schema';
import type { Workflow } from '../modules/workflows/lib/schema';
import { parsePrompt } from '../server/core/prompts';

const repo = path.resolve(fileURLToPath(new URL('..', import.meta.url)), '..', '..');
const ids = ['comics-build-story', 'comics-build-scenes', 'comics-run-checks'];
const operations = ids.map(id => parsePrompt(readFileSync(path.join(repo, 'wiki/operations/prompts', `${id}.md`), 'utf8'), `${id}.md`).def);
const workflow = (id: string): Workflow => WorkflowSchema.parse(JSON.parse(readFileSync(path.join(repo, 'wiki/workflows', `${id}.json`), 'utf8')));
const resume = () => workflow('agentic-systems-resume-20261015');
const ledger = path.join(repo, 'wiki/comics-library/records/agentic-systems-build-20261015/state.json');
const cleanups: (() => void)[] = [];
afterEach(() => { for (const close of cleanups.splice(0)) close(); });

/** No provider, shell, media tool or real canonical decision log is available to these dry runs. */
function harness() {
  const stateDir = mkdtempSync(path.join(os.tmpdir(), 'comic-resume-dry-'));
  const terminals: TerminalInfo[] = [];
  const launches: { id: string; params: Record<string, string>; runner?: string }[] = [];
  const decisions: unknown[] = [];
  const services = {
    repoRoot: stateDir,
    operations: {
      list: async () => operations,
      launch: async (id: string, params: Record<string, string>, runner?: string) => {
        launches.push({ id, params, runner });
        const terminal: TerminalInfo = { id: `fake-${launches.length}`, runner: runner ?? 'unexpected-default', title: id, operation: id, module: 'workflows', pid: 0, startedAt: new Date().toISOString(), status: 'running' };
        terminals.push(terminal);
        return terminal;
      },
    },
    terminals: { list: () => terminals, kill: () => undefined },
    decisions: { append: async (_library: string, decision: unknown) => { decisions.push(decision); return decision; } },
    events: { emit: () => undefined },
  } as unknown as Services;
  const engine = new RunEngine(services, { stateDir, pollMs: 0 });
  cleanups.push(() => { engine.stop(); rmSync(stateDir, { recursive: true, force: true }); });
  const exit = async (code = 0) => {
    for (const terminal of terminals.filter(t => t.status === 'running')) Object.assign(terminal, { status: 'exited', exitCode: code, exitedAt: new Date().toISOString() });
    await engine.progress();
  };
  return { engine, launches, decisions, exit };
}

describe('Codex-native comic workflow recovery', () => {
  it('validates both definitions against actual installed comic procedures', () => {
    const context = { operations: new Map(operations.map(op => [op.id, op])) };
    for (const id of ['comic-build', 'agentic-systems-resume-20261015']) {
      const w = workflow(id);
      expect(problemsOf(w, context)).toEqual([]);
      expect(w.nodes.filter(n => n.kind === 'operation').every(n => n.runner === 'codex')).toBe(true);
    }
    expect(operations.every(op => op.runner === 'codex')).toBe(true);
  });

  it('resumes at the pending human story gate without launching an operation', async () => {
    const h = harness();
    const run = await h.engine.begin(resume());
    expect(run.status).toBe('waiting');
    expect(run.nodes['approve-story']?.status).toBe('waiting');
    expect(run.nodes.scenes?.status).toBe('pending');
    expect(h.launches).toEqual([]);
  });

  it('a real gate decision in the dry run selects Codex for every remaining operation and stops at acceptance', async () => {
    const before = readFileSync(ledger);
    const h = harness();
    let run = await h.engine.begin(resume());
    run = await h.engine.decide(run.runId, 'approve-story', 'approve', 'Fixture-only approval; no real canonical decision.');
    expect(h.launches).toEqual([{ id: 'comics-build-scenes', runner: 'codex', params: { slug: 'agentic-systems', build: '20261015', note: 'Fixture-only approval; no real canonical decision.' } }]);
    await h.exit();
    expect(h.launches.at(-1)).toEqual({ id: 'comics-run-checks', runner: 'codex', params: { story: 'agentic' } });
    await h.exit();
    run = h.engine.get(run.runId) as RunState;
    expect(run.status).toBe('waiting');
    expect(run.nodes['accept-issue']?.status).toBe('waiting');
    expect(h.launches.map(l => l.id)).toEqual(['comics-build-scenes', 'comics-run-checks']);
    expect(h.launches.every(l => l.runner === 'codex')).toBe(true);
    await h.engine.decide(run.runId, 'accept-issue', 'approve', 'Fixture only');
    expect(h.engine.get(run.runId)?.status).toBe('succeeded');
    expect(readFileSync(ledger).equals(before)).toBe(true);
  });

  it('rejecting the recovered words launches no production and never mutates the canonical approval', async () => {
    const before = readFileSync(ledger);
    const h = harness();
    const run = await h.engine.begin(resume());
    await h.engine.decide(run.runId, 'approve-story', 'reject', 'Fixture rejection');
    expect(h.launches).toEqual([]);
    expect(h.engine.get(run.runId)?.nodes.scenes?.status).toBe('skipped');
    expect(readFileSync(ledger).equals(before)).toBe(true);
  });

  it('a failed scene step cannot fall through into issue acceptance', async () => {
    const h = harness();
    const run = await h.engine.begin(resume());
    await h.engine.decide(run.runId, 'approve-story', 'approve', 'Fixture only');
    await h.exit(1);
    expect(h.launches.map(l => l.id)).toEqual(['comics-build-scenes']);
    expect(h.engine.get(run.runId)?.nodes.finish?.status).toBe('skipped');
    expect(h.engine.get(run.runId)?.nodes['accept-issue']?.status).toBe('skipped');
    expect(h.engine.get(run.runId)?.status).toBe('failed');
  });

  it('the generic workflow also selects Codex without a saved Claude DSL or nested CLI launch', async () => {
    const h = harness();
    const w = workflow('comic-build');
    let run = await h.engine.begin(w, { slug: 'agentic-systems', build: 'fixture', brief: 'Dry workflow only' });
    expect(h.launches.map(l => [l.id, l.runner])).toEqual([['comics-build-story', 'codex']]);
    await h.exit();
    run = h.engine.get(run.runId) as RunState;
    expect(run.nodes['approve-story']?.status).toBe('waiting');
    await h.engine.decide(run.runId, 'approve-story', 'approve', 'Fixture only');
    await h.exit();
    await h.exit();
    expect(h.launches.map(l => [l.id, l.runner])).toEqual([
      ['comics-build-story', 'codex'],
      ['comics-build-scenes', 'codex'],
      ['comics-run-checks', 'codex'],
    ]);
    expect(h.engine.get(run.runId)?.nodes['accept-issue']?.status).toBe('waiting');
  });
});
