'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');
const { lintSkill } = require('./lib/skill-lint');

function project(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'venice project '));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return root;
}

function run(...args) {
  return spawnSync(process.execPath, [path.join(__dirname, 'install-venice.js'), ...args], {
    encoding: 'utf8',
  });
}

function install(root) {
  const result = run(root);
  assert.equal(result.status, 0, result.stderr);
}

test('fresh and repeated installs match the standalone instructions and lint in both hosts', t => {
  const root = project(t);
  const fallback = fs.readFileSync(path.join(__dirname, '../docs/venice.md'), 'utf8');
  assert.match(fallback, /automation/i);
  assert.match(fallback, /health check/i);
  install(root);
  install(root);
  for (const file of ['AGENTS.md', 'CLAUDE.md']) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    assert.equal(text.split(fallback).length, 2);
  }
  const names = new Set(['venice-automation', 'venice-healthcheck', 'venice-capabilities']);
  for (const name of names) {
    const template = fs.readFileSync(path.join(__dirname, 'venice', name + '.md'), 'utf8');
    for (const host of ['.agents', '.claude']) {
      const dir = path.join(root, host, 'skills');
      assert.equal(fs.readFileSync(path.join(dir, name, 'SKILL.md'), 'utf8'), template);
      assert.deepEqual(lintSkill(name, dir, names).errors, []);
    }
  }
});

test('preserves existing instructions, user additions and unrelated skills', t => {
  const root = project(t);
  const file = path.join(root, 'AGENTS.md');
  const other = path.join(root, '.agents/skills/other/SKILL.md');
  fs.mkdirSync(path.dirname(other), { recursive: true });
  fs.writeFileSync(other, 'keep');
  fs.writeFileSync(file, 'first\r\nsecond');
  install(root);
  fs.appendFileSync(file, 'after');
  const before = fs.readFileSync(file, 'utf8');
  assert.match(before, /^first\r\nsecond\n/);
  install(root);
  assert.equal(fs.readFileSync(file, 'utf8'), before);
  assert.equal(fs.readFileSync(other, 'utf8'), 'keep');
});

test('conflicts abort before changing any file', t => {
  for (const name of ['CLAUDE.md', '.claude/skills/venice-healthcheck/SKILL.md']) {
    const root = project(t);
    const file = path.join(root, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const original = name === 'CLAUDE.md' ? '<!-- venice:start -->\ncustom' : 'custom';
    fs.writeFileSync(file, original);
    assert.notEqual(run(root).status, 0);
    assert.equal(fs.existsSync(path.join(root, 'AGENTS.md')), false);
    assert.equal(fs.readFileSync(file, 'utf8'), original);
  }
});

test('rejects missing targets, filesystem roots and linked paths', t => {
  const outside = project(t);
  assert.notEqual(run().status, 0);
  assert.notEqual(run(path.parse(outside).root).status, 0);
  assert.notEqual(run(path.join(outside, 'missing')).status, 0);
  const root = project(t);
  fs.symlinkSync(outside, path.join(root, '.claude'), 'junction');
  assert.notEqual(run(root).status, 0);
  assert.deepEqual(fs.readdirSync(outside), []);
  assert.deepEqual(fs.readdirSync(root), ['.claude']);
  const file = path.join(outside, 'original');
  fs.writeFileSync(file, 'private');
  const linked = project(t);
  fs.linkSync(file, path.join(linked, 'AGENTS.md'));
  assert.notEqual(run(linked).status, 0);
  assert.equal(fs.readFileSync(file, 'utf8'), 'private');
});

test('rejects a modified block or skill and never repairs over a conflict', t => {
  for (const name of ['AGENTS.md', '.agents/skills/venice-automation/SKILL.md']) {
    const root = project(t);
    install(root);
    const file = path.join(root, name);
    const changed = fs.readFileSync(file, 'utf8').replace('##', '## Custom');
    fs.writeFileSync(file, changed);
    fs.unlinkSync(path.join(root, 'CLAUDE.md'));
    assert.notEqual(run(root).status, 0);
    assert.equal(fs.existsSync(path.join(root, 'CLAUDE.md')), false);
    assert.equal(fs.readFileSync(file, 'utf8'), changed);
  }
});

test('does not adopt an occupied skill directory or follow a linked instruction file', t => {
  const root = project(t);
  const dir = path.join(root, '.agents/skills/venice-automation');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'custom.md'), 'mine');
  assert.notEqual(run(root).status, 0);
  assert.deepEqual(fs.readdirSync(dir), ['custom.md']);
  if (process.platform !== 'win32') {
    const linked = project(t);
    const outside = path.join(root, 'outside');
    fs.symlinkSync(outside, path.join(linked, 'CLAUDE.md'));
    assert.notEqual(run(linked).status, 0);
    assert.equal(fs.existsSync(outside), false);
    assert.equal(fs.existsSync(path.join(linked, 'AGENTS.md')), false);
  }
});
