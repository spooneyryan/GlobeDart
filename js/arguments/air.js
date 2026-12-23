// Air without a container.
//
// The claim is that air next to a vacuum needs a lid. This demonstration sets
// two accounts of the air side by side at any height:
//
//   held down by gravity   the pressure at a height is the weight of the air above it. The figures are
//                          the International Standard Atmosphere (js/atmosphere.js), the table aircraft
//                          altimeters are built on, which is itself an average of measurements
//   sealed in, no pull     a container with nothing pulling the gas down: the same pressure at every
//                          height, taken to be the sea-level figure
//
// Neither is the almanac's. What is measured is what a barometer reads up a
// hill, which is the "check" below.
import { SEA_LEVEL_HPA, ESCAPE_SPEED_M_S, standardAir, pressureAtHpa, airAboveKgPerM2, scaleHeightM, molecularSpeedMS, sealedPressureHpa } from '../atmosphere.js';

// Places to compare, with their heights above sea level in metres.
const PLACES = [
  ['Sea level', 0],
  ['Three floors up', 10],
  ['Denver', 1609],
  ['El Alto airport, Bolivia', 4062],
  ['The top of Everest', 8849],
  ['An airliner cruising', 11000],
  ['A weather balloon', 30000],
];

const INK = { text: '#e6edf5', muted: '#93a4b8', grid: '#243243', globe: '#7fb4ff', flat: '#ffb224' };

/** Plain text, without the dark edge the other drawings give theirs. */
function label(ctx, string, x, y, colour = INK.muted, align = 'left', weight = 400) {
  ctx.font = `${weight} 11px system-ui, -apple-system, 'Segoe UI', sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = colour;
  ctx.fillText(string, x, y);
}

/** A step for a scale that gives a few round-numbered marks up to `max`. */
function roundStep(max) {
  const raw = max / 4;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / pow;
  return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * pow;
}

/** A pressure in words, in hectopascals (the same as millibars), with more places the smaller it is. */
const hPa = (p) => `${p >= 100 ? Math.round(p).toLocaleString('en-US') : p >= 1 ? p.toFixed(1) : p.toPrecision(2)} hPa`;

export default {
  id: 'air',
  group: 'motion',
  label: 'Air without a container',
  title: 'Does the air need a container?',
  claim: 'Gas pressure cannot exist next to a vacuum without a container. So there must be a dome.',
  ask: 'If the air were held in by a lid, with nothing pulling it down, would it be any thinner at the top of a mountain?',
  check: 'Carry a phone with a barometer app up a tall building or a hill. The pressure falls by about 1.2 hPa for every 10 m you climb.',
  tool: 'flight',
  pair: 'outside',
  show: { drawing: true },
  controls: [
    { id: 'km', label: 'Height above the sea', min: 0.01, max: 80, scale: 'log', value: 11, show: (v, { fmtH }) => fmtH(v * 1000) },
  ],
  apply({ state }) {
    Object.assign(state, { speedKmh: 900, altitudeM: 11000, flightMinutes: 10, flying: false });
  },
  drawHeight: 210,
  /** Pressure across, height up: the curve gravity gives, and the straight line a sealed container would. */
  draw(ctx, { w, h }, fl, { fmtH }, own) {
    // A graph with plain, even scales: pressure across from 0 to 1,100 hPa, and height up from the sea to a
    // little above the height chosen (never less than 12 km, nor more than 80 km).
    const pad = { l: 58, r: 14, t: 14, b: 30 };
    const topM = Math.min(80000, Math.max(12000, own.km * 1000 * 1.3));
    const fullHpa = 1100;
    const X = (p) => pad.l + (p / fullHpa) * (w - pad.l - pad.r);
    const Y = (m) => h - pad.b - (m / topM) * (h - pad.t - pad.b);
    // The grid: a line every 250 hPa, and a few round-numbered heights.
    ctx.lineWidth = 1;
    ctx.strokeStyle = INK.grid;
    for (let p = 0; p <= 1000; p += 250) {
      ctx.beginPath();
      ctx.moveTo(X(p), Y(0));
      ctx.lineTo(X(p), Y(topM));
      ctx.stroke();
      label(ctx, String(p), X(p), h - pad.b + 10, INK.muted, 'center');
    }
    const step = roundStep(topM);
    for (let m = 0; m <= topM; m += step) {
      ctx.beginPath();
      ctx.moveTo(X(0), Y(m));
      ctx.lineTo(X(fullHpa), Y(m));
      ctx.stroke();
      label(ctx, fmtH(m), pad.l - 6, Y(m), INK.muted, 'right');
    }
    label(ctx, 'pressure, hPa', X(fullHpa), h - 8, INK.muted, 'right');

    // A sealed container with no gravity: the same pressure all the way up.
    ctx.strokeStyle = INK.flat;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(X(sealedPressureHpa()), Y(0));
    ctx.lineTo(X(sealedPressureHpa()), Y(topM));
    ctx.stroke();
    ctx.setLineDash([]);
    label(ctx, 'sealed in, no pull down', X(sealedPressureHpa()) - 6, Y(topM) + 10, INK.flat, 'right');

    // Held down by gravity: thinner the higher you go. The standard atmosphere's pressure at 121 heights, joined up.
    ctx.strokeStyle = INK.globe;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const m = (topM * i) / 120;
      if (i) ctx.lineTo(X(pressureAtHpa(m)), Y(m));
      else ctx.moveTo(X(pressureAtHpa(m)), Y(m));
    }
    ctx.stroke();
    label(ctx, 'held down by gravity', X(pressureAtHpa(topM * 0.55)) + 8, Y(topM * 0.55), INK.globe, 'left');

    // The height chosen, on both.
    const m = own.km * 1000;
    ctx.strokeStyle = 'rgba(230, 237, 245, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(X(0), Y(m));
    ctx.lineTo(X(fullHpa), Y(m));
    ctx.stroke();
    for (const [p, colour] of [[pressureAtHpa(m), INK.globe], [sealedPressureHpa(), INK.flat]]) {
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.arc(X(p), Y(m), 4, 0, Math.PI * 2);
      ctx.fill();
    }
    const above = Y(m) - 10 > pad.t + 8;
    label(ctx, hPa(pressureAtHpa(m)), X(pressureAtHpa(m)) + 8, Y(m) + (above ? -10 : 12), INK.text, 'left', 600);
  },
  /** The point in one line for each model. */
  point(fl, { fmtH }, own) {
    const at = fmtH(own.km * 1000);
    return {
      globe: [`Gravity holds the air down, so it thins: <b>${hPa(pressureAtHpa(own.km * 1000))}</b> at ${at}`],
      flat: [`Sealed in with nothing pulling it down: <b>${hPa(sealedPressureHpa())}</b> at every height`],
    };
  },
  body(fl, { fmtH }, own) {
    const heightM = own.km * 1000;
    const here = pressureAtHpa(heightM);
    // One row for each place, lowest first, with the height chosen among them.
    const rows =[...PLACES.map(([name, m]) => [m > 0 ? `${name}, ${fmtH(m)}` : name, m]), [`<b>Your height, ${fmtH(heightM)}</b>`, heightM]]
      .sort((a, b) => a[1] - b[1])
      .map(
        ([name, m]) =>
          `<tr><td>${name}</td><td>${hPa(pressureAtHpa(m))}</td>
           <td class="bad">${hPa(sealedPressureHpa())}</td></tr>`,
      )
      .join('');
    const speed = molecularSpeedMS();
    // In the text below: the pressure falls to 1/e of itself in one "scale height", so it falls by a third, to
    // two thirds, in
    //   scale height × ln(3 ÷ 2)
    // which is written to the nearest 100 m.
    return `
    <p>A gas does spread out to fill an empty space, when nothing else acts on it. Something does act on the air:
    its own weight. The air at any height is squeezed by the weight of all the air above it, and that squeeze is
    the pressure. At sea level there are <b class="g">${Math.round(airAboveKgPerM2(0)).toLocaleString('en-US')} kg</b>
    of air above every square metre.</p>
    <p>Climb, and there is less air above you, so the pressure is lower. It never meets a vacuum at an edge. It
    thins out, falling by about a third for every ${fmtH(Math.round(scaleHeightM() * Math.log(1.5) / 100) * 100)}
    climbed, and there is no height where it stops.</p>
    <p>A container with nothing pulling the gas down predicts something else: the same pressure at every height.
    This can be measured, and every aircraft altimeter is a barometer that relies on the answer.</p>
    <table class="data"><thead><tr><th>Where</th><th class="globe">Held down by gravity</th><th class="flat">Sealed in, nothing pulling down</th></tr></thead>
    <tbody>${rows}</tbody></table>
    <p>The usual reply is that density and buoyancy sort things out, with no need for gravity. But buoyancy is
    a difference in pressure: a thing floats because the fluid presses harder on its underside than on its top.
    Pressure only differs with height when something pulls the fluid down. Take the pull away and the right-hand
    column is what is left: the same pressure at every height, and nothing floats or sinks. Put a pull back, by
    any name, and the left-hand column follows from it, with the numbers that are measured.</p>
    <p>At ${fmtH(heightM)} the air is at <b class="g">${hPa(here)}</b>, ${((here / SEA_LEVEL_HPA) * 100).toPrecision(2)}% of
    what it is at the sea, and about ${Math.round(standardAir(heightM).tempK - 273.15)} °C. An airliner's cabin is
    a real container: it is pumped up because the air outside is too thin to breathe.</p>
    <p>What stops the air leaving is speed. An air molecule moves at about ${(speed / 1000).toFixed(1)} km a second.
    To leave the Earth for good it would need ${(ESCAPE_SPEED_M_S / 1000).toFixed(1)}, over twenty times more.
    The moon's pull is weaker, a molecule there needs only 2.4 km a second, and the moon has kept no air.</p>
    <p class="try">Try: drag "Height above the sea" and watch the pressure fall. Then check three floors of it
    yourself with a phone.</p>`;
  },
  checks({ check, near }) {
    check('air argument: the standard atmosphere is 1013.25 hPa at sea level and 226 hPa at 11 km', near(pressureAtHpa(0), 1013.25, 1e-9) && near(pressureAtHpa(11019), 226.3, 0.3), pressureAtHpa(11019).toFixed(2));
    check('air argument: and about 55 hPa at 20 km, 8.7 at 32 km and 1.1 at 47 km',
      near(pressureAtHpa(20063), 54.75, 0.1) && near(pressureAtHpa(32162), 8.68, 0.02) && near(pressureAtHpa(47350), 1.109, 0.005),
      [20063, 32162, 47350].map((m) => pressureAtHpa(m).toFixed(3)).join(', '));
    check('air argument: on top of Everest the air is about a third of what it is at the sea', near(pressureAtHpa(8849) / SEA_LEVEL_HPA, 0.31, 0.01), pressureAtHpa(8849).toFixed(1));
    check('air argument: climbing 10 m from the sea lowers the pressure by about 1.2 hPa', near(pressureAtHpa(0) - pressureAtHpa(10), 1.2, 0.02), (pressureAtHpa(0) - pressureAtHpa(10)).toFixed(3));
    check('air argument: about ten tonnes of air stand over every square metre at sea level', near(airAboveKgPerM2(0), 10332, 2));
    check('air argument: the pressure falls to 1/e in about 8.4 km, and is always lower higher up',
      near(scaleHeightM(), 8434, 5) && [0, 10, 1000, 11000, 20000, 47000, 71000].every((m, i, all) => i === 0 || pressureAtHpa(m) < pressureAtHpa(all[i - 1])));
    check('air argument: a small step in height changes the pressure by the weight of the air in that step',
      (() => {
        // The density of air from its pressure and temperature, in kg per cubic metre, by the gas law:
        //   density = pressure × (mass of a mole of air) ÷ (gas constant × temperature)
        // A metre of that air weighs density × g on each square metre, and that is the fall in pressure, in pascals.
        const air = standardAir(5000);
        const density = (air.hPa * 100 * 0.0289644) / (8.31446 * air.tempK);
        // Gravity is a little weaker 5 km up, which the standard allows for.
        const g = 9.80665 * (6356766 / (6356766 + 5000)) ** 2;
        return near((pressureAtHpa(5000) - pressureAtHpa(5001)) * 100, density * g, 0.001);
      })());
    check('air argument: an air molecule moves at about half a kilometre a second, a twentieth of what it takes to leave',
      near(molecularSpeedMS(), 498, 2) && ESCAPE_SPEED_M_S / molecularSpeedMS() > 20);
    check('air argument: a sealed container with no gravity has the same pressure at every height', sealedPressureHpa(0) === sealedPressureHpa(8849));
  },
};
