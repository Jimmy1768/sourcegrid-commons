const assert = require('node:assert/strict');
const test = require('node:test');
const { exercise, nodeCommands, railsCommands } = require('./offline-check-fixture.cjs');

function passed(result) {
  assert.equal(result.status, 0, result.output);
  assert.match(result.output, /every step passed/);
}

for (const lock of [false, true]) {
  test(`offline Expo with ${lock ? 'an existing' : 'no'} lockfile uses offline installs and skips audit`, () => {
    const result = exercise(['demo', '--offline'], { lock });
    passed(result);
    assert.deepEqual(nodeCommands(result), [
      ['node', '-v'], ['npm', '-v'],
      ...(!lock ? [['npm', 'install', '--offline']] : []),
      ['npm', 'ci', '--offline'], ['npx', 'jest', '--ci'], ['npx', 'jest', '--ci', '__tests__/conventions-probe.test.ts'], ['npx', 'expo', 'lint'],
    ]);
    const lines = result.output.split('\n').filter(line => /audit/i.test(line) && /skip/i.test(line));
    assert.equal(lines.length, 1, 'one audit-skipped line is printed');
    assert.match(lines[0], /network/i, 'explain why audit is skipped');
    assert.equal(result.lockMade, true, 'the assembled app retains its lockfile');
    assert.equal(result.sourceHasLock, lock, 'the source recipe is never changed');
    assert.match(result.output, /Node 22\.14\.0/);
    assert.match(result.output, /Expo SDK 54/);
    assert.match(result.output, /Expo SDK 55 installed/);
    assert.match(result.output, /tested on Node 22\.14\.0.*Expo SDK 55/);
    for (const event of result.events.filter(e => ['node', 'npm', 'npx'].includes(e.tool))) {
      assert.equal(event.env.CI, '1');
      assert.equal(event.env.EXPO_NO_TELEMETRY, '1');
    }
  });
}

for (const flags of [['--offline', '--keep'], ['--keep', '--offline']]) {
  test(`offline accepts ${flags.join(' ')} and preserves Rails PostgreSQL keep`, () => {
    const result = exercise(['demo', ...flags], { rails: true });
    passed(result);
    assert.match(result.output, /--offline[^\n]*(?:no effect|nothing|does not|only|unchanged|ignor)/i, 'explain that offline changes nothing for Rails');
    assert.deepEqual(railsCommands(result).map(e => [e.tool, ...e.args]), [
      ['setup', '--skip-server'], ['rails', 'test'], ['rails', 'test', 'test/conventions_probe_test.rb'], ['rubocop'], ['brakeman', '--no-pager'],
    ]);
    assert.equal(result.events.some(e => e.tool === 'npm'), false);
    assert.equal(result.events.filter(e => e.tool === 'initdb').length, 1);
    assert.equal(result.events.filter(e => e.tool === 'pg_ctl' && e.args.includes('start')).length, 1);
    assert.equal(result.events.some(e => e.tool === 'pg_ctl' && e.args.includes('stop')), false);
    assert.equal(result.serverFolders.length, 1);
    assert.match(result.output, /--keep: its PostgreSQL is still running/);
  });
}

test('offline Rails without keep still stops and deletes its PostgreSQL', () => {
  const result = exercise(['demo', '--offline'], { rails: true });
  passed(result);
  assert.match(result.output, /--offline[^\n]*(?:no effect|nothing|does not|only|unchanged|ignor)/i);
  assert.equal(railsCommands(result).length, 5);
  assert.equal(result.events.filter(e => e.tool === 'pg_ctl' && e.args.includes('stop')).length, 1);
  assert.equal(result.serverFolders.length, 0);
});

test('usage and unexpected-argument errors advertise offline', () => {
  for (const args of [[], ['demo', '--unknown']]) {
    const result = exercise(args);
    assert.notEqual(result.status, 0);
    assert.match(result.output, /usage: recipes\/check <id>[^\n]*--offline/);
  }
});

for (const step of [
  { tool: 'npm', args: ['install'] },
  { tool: 'npm', args: ['ci'] },
  { tool: 'npx', args: ['jest', '--ci'] },
  { tool: 'npx', args: ['expo', 'lint'] },
]) {
  test(`offline stops and names failed ${step.tool} ${step.args.join(' ')}`, () => {
    const result = exercise(['demo', '--offline'], { fail: step });
    assert.notEqual(result.status, 0);
    const expected = [step.tool, ...step.args, ...(['install', 'ci'].includes(step.args[0]) ? ['--offline'] : [])];
    assert.deepEqual(nodeCommands(result).at(-1), expected, 'no later step runs');
    assert.ok(result.output.includes(expected.join(' ')), result.output);
    assert.match(result.output, /exited 23/);
    assert.doesNotMatch(result.output, /every step passed/);
  });
}
