const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const script = path.resolve('recipes/check');
const rubyProbe = spawnSync('ruby', ['-rrbconfig', '-e', 'print RbConfig.ruby'], { encoding: 'utf8' });
assert.equal(rubyProbe.status, 0, rubyProbe.stderr);
const ruby = rubyProbe.stdout;

// Exercise the real check entrypoint in a disposable repository. Only its
// external tools are doubles: no npm, gems or PostgreSQL server is contacted.
function exercise(args = ['demo'], options = {}) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'offline-check-test-'));
  const root = path.join(home, 'checkout');
  const code = path.join(root, 'recipes/demo/code');
  const tools = path.join(home, 'tools');
  const temp = path.join(home, 'work');
  const log = path.join(home, 'events.jsonl');
  fs.mkdirSync(code, { recursive: true });
  fs.mkdirSync(tools);
  fs.mkdirSync(temp);
  fs.writeFileSync(path.join(root, 'recipes/demo/recipe.yml'), 'id: demo\nkind: base\n');
  fs.writeFileSync(path.join(root, 'recipes/demo/README.md'), 'A disposable check fixture.\n\n');
  const stub = `#!${process.execPath}
const fs = require('node:fs');
const path = require('node:path');
const tool = path.basename(process.argv[1]);
const args = process.argv.slice(2);
const keys = ['CI', 'EXPO_NO_TELEMETRY', 'PGHOST', 'PGPORT', 'PGUSER', 'PGGSSENCMODE', 'DATABASE_URL', 'PGDATABASE', 'PGPASSWORD'];
const env = Object.fromEntries(keys.filter(k => process.env[k] !== undefined).map(k => [k, process.env[k]]));
fs.appendFileSync(process.env.CHECK_TEST_LOG, JSON.stringify({ tool, args, cwd: process.cwd(), env, lock: fs.existsSync('package-lock.json') }) + '\\n');
const fail = JSON.parse(process.env.CHECK_TEST_FAIL || 'null');
if (fail && fail.tool === tool && JSON.stringify(fail.args) === JSON.stringify(args.filter(a => a !== '--offline').slice(0, fail.args.length))) process.exit(23);
const value = flag => args[args.indexOf(flag) + 1];
if (tool === 'rsync') fs.cpSync(args.at(-2), args.at(-1), { recursive: true });
if (tool === 'node') console.log('v22.14.0');
if (tool === 'ruby') console.log('ruby 4.0.7 (fixture)');
if (tool === 'npm') {
  if (args[0] === '-v') console.log('10.9.2');
  if (args[0] === 'install') fs.writeFileSync('package-lock.json', '{}');
  if (args[0] === 'ci') {
    if (!fs.existsSync('package-lock.json')) process.exit(24);
    fs.mkdirSync('node_modules/expo', { recursive: true });
    fs.writeFileSync('node_modules/expo/package.json', JSON.stringify({ version: '55.0.8' }));
  }
}
if (tool === 'initdb') fs.mkdirSync(value('-D'), { recursive: true });
if (tool === 'pg_ctl') {
  const pid = path.join(value('-D'), 'postmaster.pid');
  if (args.includes('start')) fs.writeFileSync(pid, 'fixture');
  if (args.includes('stop')) fs.rmSync(pid, { force: true });
}
if (tool === 'psql') console.log('17.4');
// The Conventions probe: the test command run on one file finds that one test.
if (tool === 'npx' && args[0] === 'jest' && args.length > 2) console.error('Tests:       1 passed, 1 total');
if (tool === 'rails' && args[0] === 'test' && args.length > 1) console.log('1 runs, 1 assertions, 0 failures, 0 errors, 0 skips');
`;
  function executable(file) {
    fs.writeFileSync(file, stub);
    fs.chmodSync(file, 0o755);
  }
  for (const tool of ['rsync', 'node', 'npm', 'npx', 'ruby', 'initdb', 'pg_ctl', 'psql']) executable(path.join(tools, tool));
  const conventions = options.rails
    ? 'language: Ruby\nruntime: Ruby, Rails\nrunner: minitest\ncommand: bin/rails test\ntest_dirs: [test]\nfile_pattern: "*_test.rb"\nframeworks: [rails/test_help]\n'
    : 'language: TypeScript\nruntime: Node, Expo\nrunner: jest\ncommand: npx jest --ci\ntest_dirs: [__tests__]\nfile_pattern: "*.test.{ts,tsx,js,jsx}"\nframeworks: [jest-expo]\n';
  fs.writeFileSync(path.join(root, 'recipes/demo/conventions.yml'), options.conventions ?? conventions);
  if (options.rails) {
    fs.writeFileSync(path.join(code, '.ruby-version'), '4.0.7\n');
    fs.mkdirSync(path.join(code, 'bin'));
    for (const tool of ['setup', 'rails', 'rubocop', 'brakeman']) executable(path.join(code, 'bin', tool));
    if (options.postgres !== false) {
      fs.mkdirSync(path.join(code, 'config'));
      fs.writeFileSync(path.join(code, 'config/database.yml'), 'development:\n  adapter: postgresql\n');
    }
  } else {
    fs.writeFileSync(path.join(code, 'package.json'), JSON.stringify({ dependencies: { expo: '~54.0.0' } }));
    fs.writeFileSync(path.join(root, 'recipes/demo/audit-ci.jsonc'), '// The demo base\'s audit config, so the check can run the audit.\n{ "moderate": true }\n');
    if (options.lock) fs.writeFileSync(path.join(code, 'package-lock.json'), '{}');
  }
  try {
    const toolPath = tools + path.delimiter + process.env.PATH;
    const result = spawnSync(ruby, [script, ...args], {
      cwd: root,
      env: { ...process.env, PATH: toolPath, RBENV_ORIG_PATH: toolPath, TMPDIR: temp,
        CHECK_TEST_LOG: log, CHECK_TEST_FAIL: JSON.stringify(options.fail || null),
        DATABASE_URL: 'must-not-reach-another-server', PGDATABASE: 'wrong', PGPASSWORD: 'wrong' },
      encoding: 'utf8', timeout: 20000,
    });
    assert.ifError(result.error);
    const events = fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse) : [];
    const assembled = fs.readdirSync(temp).find(name => name.startsWith('commons-demo-on-demo-'));
    return { ...result, output: result.stdout + result.stderr, events,
      lockMade: !!assembled && fs.existsSync(path.join(temp, assembled, 'package-lock.json')),
      sourceHasLock: fs.existsSync(path.join(code, 'package-lock.json')),
      serverFolders: fs.readdirSync(temp).filter(name => name.startsWith('commons-postgres-')),
      appKept: !!assembled,
    };
  } finally {
    fs.rmSync(home, { recursive: true, force: true });
  }
}

const nodeCommands = result => result.events.filter(e => ['node', 'npm', 'npx'].includes(e.tool)).map(e => [e.tool, ...e.args]);
const railsCommands = result => result.events.filter(e => ['setup', 'rails', 'rubocop', 'brakeman'].includes(e.tool));
module.exports = { exercise, nodeCommands, railsCommands };
