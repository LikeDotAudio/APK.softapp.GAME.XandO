// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// Run: node --test   (from this folder; Node 18+, no dependencies)
//
// The game stays one file: the inline script is taken out of index.html and run
// in a vm against a stub DOM; findWin/isDraw are read off the context.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
function stub() {
    return new Proxy(function () {}, {
        get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : stub()),
        set: () => true, apply: () => stub(), construct: () => stub(),
    });
}
const ctx = vm.createContext({ document: stub(), Math });
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], ctx);
const { findWin, isDraw } = ctx;
const board = (s) => s.split('').map(c => (c === '.' ? '' : c));
const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

test('every one of the eight lines wins, for X and for O', () => {
    for (const p of ['X', 'O'])
        for (const line of lines) {
            const s = Array(9).fill('');
            line.forEach(i => (s[i] = p));
            assert.deepEqual([...findWin(s)], line, `${p} on ${line}`);
        }
});

test('no line, no win: empty board, mixed lines, two in a row', () => {
    assert.equal(findWin(board('.........')), null);
    assert.equal(findWin(board('XXO......')), null);
    assert.equal(findWin(board('XX.OO....')), null);
});

test('draw: a full board with no line', () => {
    assert.equal(isDraw(board('XOXXOOOXX')), true);
    assert.equal(isDraw(board('XOXXOO.XX')), false, 'not full');
});

test('a full board WITH a line is a win, not a draw', () => {
    const s = board('XXXOOXOXO');
    assert.deepEqual([...findWin(s)], [0, 1, 2]);
    assert.equal(isDraw(s), false);
});

test('every image the page names is in the repo', () => {
    const imgs = [...html.matchAll(/"\.\/([^"]+\.png)"/g)].map(m => m[1]);
    assert.ok(imgs.length >= 9);
    imgs.push(...[...html.matchAll(/url\('([^':]+\.png)'\)/g)].map(m => m[1]));
    assert.ok(imgs.includes('new_playing_card.png'));
    for (const f of imgs) assert.ok(fs.existsSync(path.join(ROOT, f)), f);
    // The scans left the served tree (see .gitignore); a local restore is fine,
    // tracking it again is not.
    assert.match(fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8'), /^\/archive\/$/m);
});
