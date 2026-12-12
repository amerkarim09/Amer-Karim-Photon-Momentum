import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import p from '../lib.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

test('a 500 nm photon carries 2.48 eV and 1.325e-27 of momentum', () => {
  const a = p.photonFromWavelength(500);
  assert.ok(Math.abs(a.energyJ - 3.972892e-19) < 1e-24);
  assert.ok(Math.abs(a.energyEv - 2.479684) < 1e-5);
  assert.ok(Math.abs(a.momentum - 1.325214e-27) < 1e-32);
});

test('the wavelength comes back out of the energy', () => {
  const back = p.photonFromEnergy(2.479684);
  assert.ok(Math.abs(back.wavelengthNm - 500) < 0.01);
  assert.ok(Math.abs(back.momentum - 1.325214e-27) < 1e-32);
});

test('the frequency times the wavelength is the speed of light', () => {
  const a = p.photonFromWavelength(600);
  assert.ok(Math.abs(a.frequencyHz * a.wavelengthM - 299792458) < 1e-3);
});

test('a kilowatt per square metre pushes with 3.34 micropascals', () => {
  const a = p.pressure(1000, false);
  assert.ok(Math.abs(a.pressurePa - 3.335641e-6) < 1e-12);
  assert.ok(Math.abs(a.pressureUpa - 3.335641) < 1e-6);
});

test('a mirror surface takes twice the push of a black one', () => {
  const black = p.pressure(1000, false);
  const mirror = p.pressure(1000, true);
  assert.ok(Math.abs(mirror.pressurePa / black.pressurePa - 2) < 1e-12);
});

test('two square metres in a reflected kilowatt feel 6.67 micronewtons', () => {
  const f = p.force(1000, 2, true);
  assert.ok(Math.abs(f.intensityWm2 - 500) < 1e-9);
  assert.ok(Math.abs(f.forceN - 6.671282e-6) < 1e-12);
});

test('red light carries less momentum than blue at the same brightness', () => {
  const rows = p.compare(550);
  assert.equal(rows.length, 4);
  assert.ok(rows[0].momentum < rows[3].momentum);
  assert.ok(Math.abs(rows[1].ratioToTarget - 1) < 1e-12);
  assert.ok(rows[0].nm === 700 && rows[3].nm === 300);
});

test('nonsense is refused with an Arabic message', () => {
  assert.throws(() => p.photonFromWavelength(0), /الطول الموجي لازم يكون أكبر من صفر/);
  assert.throws(() => p.photonFromEnergy(-1), /الطاقة لازم يكون أكبر من صفر/);
  assert.throws(() => p.pressure(0, false), /شدة الضوء لازم يكون أكبر من صفر/);
  assert.throws(() => p.force(0, 1, false), /القدرة لازم يكون أكبر من صفر/);
  assert.throws(() => p.force(100, 0, false), /المساحة لازم يكون أكبر من صفر/);
  assert.throws(() => p.photonFromWavelength('abc'), /لازم يكون رقم/);
});

test('the library defines its global in a bare context with no module object', () => {
  const source = readFileSync(path.join(root, 'lib.js'), 'utf8');
  const sandbox = { globalThis: {} };
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox);
  assert.equal(typeof sandbox.globalThis.PhotonMomentum.pressure, 'function');
  assert.ok(Math.abs(sandbox.globalThis.PhotonMomentum.photonFromWavelength(500).energyEv - 2.479684) < 1e-5);
});

test('the page loads the same library the tests run and holds no second copy of the constants', () => {
  const page = readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(page, /<script src="lib\.js\?v=\d{8}"><\/script>/);
  assert.match(page, /PhotonMomentum\.photonFromWavelength/);
  assert.match(page, /PhotonMomentum\.force/);
  assert.doesNotMatch(page, /6\.62607015e-34/);
});
