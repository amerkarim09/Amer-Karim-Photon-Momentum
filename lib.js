/* Amer Karim - Photon Momentum and Radiation Pressure
 * The momentum a photon carries from its wavelength, the force and pressure
 * light puts on a surface, absorbed or reflected. Arabic messages, no DOM.
 */
(function (root, factory) {
  if (typeof module === 'object' && module && module.exports) {
    module.exports = factory();
  } else {
    root.PhotonMomentum = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var H = 6.62607015e-34;
  var C = 299792458;
  var E = 1.602176634e-19;

  function num(value, name) {
    var n = typeof value === 'string' ? Number(value) : value;
    if (typeof n !== 'number' || !isFinite(n)) {
      throw new TypeError(name + ' لازم يكون رقم');
    }
    return n;
  }

  function positive(value, name) {
    var n = num(value, name);
    if (n <= 0) {
      throw new Error(name + ' لازم يكون أكبر من صفر');
    }
    return n;
  }

  function photonFromWavelength(nm) {
    var lambda = positive(nm, 'الطول الموجي') * 1e-9;
    var energy = H * C / lambda;
    return {
      wavelengthNm: nm,
      wavelengthM: lambda,
      energyJ: energy,
      energyEv: energy / E,
      frequencyHz: C / lambda,
      momentum: H / lambda
    };
  }

  function photonFromEnergy(ev) {
    var energyEv = positive(ev, 'الطاقة');
    var energy = energyEv * E;
    var lambda = H * C / energy;
    return {
      energyEv: energyEv,
      energyJ: energy,
      wavelengthNm: lambda * 1e9,
      frequencyHz: C / lambda,
      momentum: energy / C
    };
  }

  function pressure(intensityWm2, reflected) {
    var i = positive(intensityWm2, 'شدة الضوء');
    var p = reflected ? 2 * i / C : i / C;
    return {
      intensityWm2: i,
      reflected: !!reflected,
      pressurePa: p,
      pressureUpa: p * 1e6
    };
  }

  function force(powerW, areaM2, reflected) {
    var w = positive(powerW, 'القدرة');
    var a = positive(areaM2, 'المساحة');
    var p = pressure(w / a, reflected);
    return {
      intensityWm2: w / a,
      pressurePa: p.pressurePa,
      forceN: p.pressurePa * a
    };
  }

  function compare(nm) {
    var rows = [
      { label: 'ضوء أحمر', nm: 700 },
      { label: 'ضوء أخضر', nm: 550 },
      { label: 'ضوء أزرق', nm: 450 },
      { label: 'فوق بنفسجي', nm: 300 }
    ];
    var target = photonFromWavelength(nm);
    return rows.map(function (r) {
      var p = photonFromWavelength(r.nm);
      return {
        label: r.label,
        nm: r.nm,
        energyEv: p.energyEv,
        momentum: p.momentum,
        ratioToTarget: p.momentum / target.momentum
      };
    });
  }

  return {
    constants: { h: H, c: C, elementaryCharge: E },
    photonFromWavelength: photonFromWavelength,
    photonFromEnergy: photonFromEnergy,
    pressure: pressure,
    force: force,
    compare: compare
  };
});
