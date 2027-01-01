#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const start = '<!-- venice:start -->';
const end = '<!-- venice:end -->';
const names = ['venice-automation', 'venice-healthcheck', 'venice-capabilities'];

function inspect(file) {
  return fs.lstatSync(file, { throwIfNoEntry: false });
}

function install(target) {
  if (!target || target.startsWith('-') || process.argv.length !== 3) {
    throw new Error('Usage: node scripts/install-venice.js <existing-project-directory>');
  }
  const project = path.resolve(target);
  if (!inspect(project)?.isDirectory()) throw new Error('Expected an existing, non-linked directory.');
  const root = fs.realpathSync(project);
  const home = os.homedir();
  if (root === path.parse(root).root || (inspect(home) && root === fs.realpathSync(home))) {
    throw new Error('Choose a project directory, not a filesystem root or home directory.');
  }

  const instructions = fs.readFileSync(path.join(__dirname, '../docs/venice.md'), 'utf8');
  const block = start + '\n' + instructions + end + '\n';
  const writes = [];

  // Check the whole destination tree before modifying either host.
  function plan(relative, content, append = false) {
    const file = path.join(root, relative);
    let dir = root;
    for (const part of path.dirname(relative).split(path.sep)) {
      dir = path.join(dir, part);
      const parent = inspect(dir);
      if (parent && !parent.isDirectory()) throw new Error('Not a regular directory: ' + dir);
    }
    const stat = inspect(file);
    if (!stat) {
      if (!append && inspect(dir) && fs.readdirSync(dir).length) {
        throw new Error('Refusing to add a skill to an occupied directory: ' + dir);
      }
      writes.push(() => {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, content, { flag: 'wx' });
      });
      return;
    }
    if (!stat.isFile() || stat.nlink !== 1) throw new Error('Refusing linked or special file: ' + file);
    const original = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
    if (original.includes('\0')) throw new Error('Expected UTF-8 Markdown: ' + file);
    if (!append && original === content) return;
    if (append && !original.includes(start) && !original.includes(end)) {
      writes.push(() => {
        const current = inspect(file);
        if (!current?.isFile() || current.nlink !== 1 || current.ino !== stat.ino ||
            current.dev !== stat.dev || current.size !== stat.size) {
          throw new Error('File changed during installation: ' + file);
        }
        fs.appendFileSync(file, (original ? '\n\n' : '') + content);
      });
      return;
    }
    if (append && original.includes(block.trimEnd()) &&
        original.split(start).length === 2 && original.split(end).length === 2) return;
    throw new Error('Conflict: review existing Venice content before installing: ' + file);
  }

  for (const file of ['AGENTS.md', 'CLAUDE.md']) plan(file, block, true);
  for (const name of names) {
    const template = fs.readFileSync(path.join(__dirname, 'venice', name + '.md'), 'utf8');
    for (const host of ['.agents', '.claude']) {
      plan(path.join(host, 'skills', name, 'SKILL.md'), template);
    }
  }
  for (const write of writes) write();
  console.log('Venice: ' + writes.length + ' files changed in ' + root);
}

try {
  install(process.argv[2]);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
