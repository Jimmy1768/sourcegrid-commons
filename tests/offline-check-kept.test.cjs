const assert = require('node:assert/strict');
const test = require('node:test');
const { exercise, nodeCommands, railsCommands } = require('./offline-check-fixture.cjs');

for (const lock of [false, true]) {
  test(`default Expo preserves command order with ${lock ? 'an existing' : 'no'} lockfile`, () => {
    const result = exercise(['demo'], { lock });
    assert.equal(result.status, 0, result.output);
    const commands = nodeCommands(result);
    assert.deepEqual(commands.slice(0, -1), [
      ['node', '-v'], ['npm', '-v'],
      ...(!lock ? [['npm', 'install']] : []),
      ['npm', 'ci'], ['npx', 'jest', '--ci'], ['npx', 'jest', '--ci', '__tests__/conventions-probe.test.ts'], ['npx', 'expo', 'lint'],
    ]);
    assert.deepEqual(commands.at(-1).slice(0, 3), ['npx', 'audit-ci@7.1.0', '--config']);
    assert.match(commands.at(-1)[3], /recipes\/demo\/audit-ci\.jsonc$/);
    assert.equal(result.lockMade, true);
    assert.equal(result.sourceHasLock, lock, 'only the assembled app receives a lockfile');
    assert.equal(result.appKept, true);
    assert.match(result.output, /Expo SDK 54/);
    assert.match(result.output, /Expo SDK 55 installed/);
    assert.match(result.output, /every step passed; tested on Node 22\.14\.0 \(npm 10\.9\.2\) and Expo SDK 55/);
    for (const event of result.events.filter(e => ['node', 'npm', 'npx'].includes(e.tool))) {
      assert.equal(event.env.CI, '1');
      assert.equal(event.env.EXPO_NO_TELEMETRY, '1');
    }
  });
}

for (const keep of [false, true]) {
  test(`default Rails provisions PostgreSQL and ${keep ? 'keeps' : 'cleans up'} it`, () => {
    const result = exercise(['demo', ...(keep ? ['--keep'] : [])], { rails: true });
    assert.equal(result.status, 0, result.output);
    assert.match(result.output, /ruby 4\.0\.7/);
    assert.match(result.output, /PostgreSQL of its own: PostgreSQL 17\.4/);
    assert.match(result.output, /every step passed/);
    const steps = railsCommands(result);
    assert.deepEqual(steps.map(e => [e.tool, ...e.args]), [
      ['setup', '--skip-server'], ['rails', 'test'], ['rails', 'test', 'test/conventions_probe_test.rb'], ['rubocop'], ['brakeman', '--no-pager'],
    ]);
    const init = result.events.find(e => e.tool === 'initdb');
    assert.ok(init, 'a server is initialized');
    assert.ok(init.args.includes('--no-locale'));
    assert.equal(result.events.filter(e => e.tool === 'pg_ctl' && e.args.includes('start')).length, 1);
    for (const step of steps) {
      assert.equal(step.env.PGHOST, '127.0.0.1');
      assert.match(step.env.PGPORT, /^\d+$/);
      assert.equal(step.env.PGUSER, 'postgres');
      assert.equal(step.env.PGGSSENCMODE, 'disable');
      for (const key of ['DATABASE_URL', 'PGDATABASE', 'PGPASSWORD']) assert.equal(step.env[key], undefined);
      assert.deepEqual(step.env, steps[0].env, 'all steps address the same private server');
    }
    assert.equal(result.events.filter(e => e.tool === 'pg_ctl' && e.args.includes('stop')).length, keep ? 0 : 1);
    assert.equal(result.serverFolders.length, keep ? 1 : 0);
    assert.equal(result.appKept, true);
    assert.match(result.output, keep ? /--keep: its PostgreSQL is still running/ : /stopped and deleted its PostgreSQL/);
  });
}

for (const step of [
  { tool: 'npm', args: ['install'] },
  { tool: 'npm', args: ['ci'] },
  { tool: 'npx', args: ['jest', '--ci'] },
  { tool: 'npx', args: ['expo', 'lint'] },
  { tool: 'npx', args: ['audit-ci@7.1.0'] },
]) {
  test(`default Expo stops on failed ${step.tool} ${step.args.join(' ')}`, () => {
    const result = exercise(['demo'], { fail: step });
    assert.notEqual(result.status, 0);
    assert.deepEqual(nodeCommands(result).at(-1).slice(0, 1 + step.args.length), [step.tool, ...step.args]);
    assert.match(result.output, /exited 23/);
    assert.doesNotMatch(result.output, /every step passed/);
  });
}

for (const step of [
  { tool: 'setup', args: ['--skip-server'] },
  { tool: 'rails', args: ['test'] },
  { tool: 'rubocop', args: [] },
  { tool: 'brakeman', args: ['--no-pager'] },
]) {
  test(`default Rails stops and cleans PostgreSQL on failed ${step.tool}`, () => {
    const result = exercise(['demo'], { rails: true, fail: step });
    assert.notEqual(result.status, 0);
    assert.deepEqual(railsCommands(result).at(-1).args, step.args);
    assert.equal(railsCommands(result).at(-1).tool, step.tool);
    assert.match(result.output, /exited 23/);
    assert.doesNotMatch(result.output, /every step passed/);
    assert.equal(result.events.filter(e => e.tool === 'pg_ctl' && e.args.includes('stop')).length, 1);
    assert.equal(result.serverFolders.length, 0);
  });
}
