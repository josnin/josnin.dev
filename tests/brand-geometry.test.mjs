import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const phi = (1 + Math.sqrt(5)) / 2;
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-7, `${actual} != ${expected}`);

function readGeometry(name) {
  const svg = readFileSync(new URL(`../src/images/brand/${name}`, import.meta.url), 'utf8');
  const stem = svg.match(/d="M ([\d.]+) ([\d.]+) V ([\d.]+) A ([\d.]+) ([\d.]+) 0 0 1 ([\d.]+) ([\d.]+)"/);
  const cursor = svg.match(/d="M ([\d.]+) ([\d.]+) H ([\d.]+)"/);
  const stroke = svg.match(/stroke-width="([\d.]+)"/);
  assert.ok(stem && cursor && stroke, `Missing geometry in ${name}`);
  const [x, top, baseline, rx, ry, endX, endY] = stem.slice(1).map(Number);
  const [cursorX, cursorY, cursorEnd] = cursor.slice(1).map(Number);
  return { x, top, baseline, rx, ry, endX, endY, cursorX, cursorY, cursorEnd, stroke: Number(stroke[1]) };
}

test('brand marks share golden-ratio geometry and a tangent cursor', () => {
  const names = ['josnin-bold-dark.svg', 'josnin-bold-light.svg', 'josnin-bold-icon.svg', 'josnin-golden-construction.svg'];
  const marks = names.map(readGeometry);
  assert.deepEqual(marks[1], marks[0]);
  assert.deepEqual(marks[2], marks[0]);
  assert.deepEqual(marks[3], marks[0]);

  const { x, top, baseline, rx, ry, endX, endY, cursorX, cursorY, cursorEnd, stroke } = marks[0];
  const cursorLength = cursorEnd - cursorX;
  close(rx, ry);
  close(endX, x - 2 * rx);
  close(endY, baseline);
  close(cursorX, x - rx);
  close(cursorY, baseline + rx);
  close(cursorLength / rx, phi);
  close((baseline - top) / cursorLength, phi);
  close(rx / stroke, phi);

  for (const name of names.slice(0, 2)) {
    const svg = readFileSync(new URL(`../src/images/brand/${name}`, import.meta.url), 'utf8');
    const viewBox = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    assert.ok(viewBox, `Missing lockup dimensions in ${name}`);
    close(Number(viewBox[1]) / Number(viewBox[2]), phi);
  }
});
