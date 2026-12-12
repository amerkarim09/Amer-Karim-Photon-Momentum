# Amer Karim — Photon Momentum and Radiation Pressure

A photon has no rest mass, but it carries momentum. This page works that momentum out from the wavelength, then the pressure light puts on a surface that absorbs it or reflects it.

**Live page:** https://amerkarim09.github.io/Amer-Karim-Photon-Momentum/

## What it does

- **The photon.** A wavelength gives the energy in electron volts and joules, the momentum in kg m/s and the frequency.
- **Radiation pressure.** The intensity and the area give the pressure in micropascals and the force on the surface, for a black surface that absorbs and for a mirror that reflects.
- **A colour comparison** with the energy, the momentum and the ratio to the wavelength typed above, so the way momentum grows as the wavelength shortens is visible at a glance.

Every number comes from `lib.js`, the same file the test suite runs. The page and its messages are in Arabic.

## The physics

    p = h / λ        E = hc / λ        f = c / λ
    P = I / c  (absorbed)        P = 2I / c  (reflected)

A 500 nm photon carries 2.480 eV, which is 3.973 × 10⁻¹⁹ J, and 1.325 × 10⁻²⁷ kg m/s. Sunlight at a kilowatt per square metre pushes with only 3.34 µPa when it is absorbed, and twice that when it is reflected, which is why a solar sail needs a very large area for a very small force.

## Worked cases

- 500 nm: 2.480 eV, 1.325 × 10⁻²⁷ kg m/s, 5.996 × 10¹⁴ Hz.
- 1 kW/m² absorbed: 3.336 µPa; reflected: 6.671 µPa.
- 1 kW over 2 m² reflected: 6.671 µN.

## What it does not do

No Compton scattering, no Doppler shift of the reflected light, and no account of the angle of incidence. The pressure figures assume the light hits square on.

## Why the numbers can be trusted

The suite in `test/photon.test.mjs` covers ten cases: the 500 nm photon energy and momentum, the wavelength coming back out of the energy, the frequency times the wavelength, the kilowatt per square metre pressure, the doubling on a mirror, the force over two square metres, the colour table order and ratios, every refusal with its Arabic message (a zero wavelength, energy, intensity, power or area, and a word), the library in a bare context, and that the page loads the same library with no second copy of Planck's constant.

```bash
npm test
```

## Files

- `lib.js` — the physics, no DOM, works in the page and in Node.
- `index.html` — the page, three sections, Arabic labels, numbers isolated left to right.
- `test/photon.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22.

MIT licensed.
