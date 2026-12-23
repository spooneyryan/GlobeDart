// The phases of the moon.
//
// Measured: the share of the moon's face that is lit, as published in the
// almanac (`m.lit.measured`). Each model works its own share out by one rule
// (litFraction in js/models.js): a ball lit on the side facing the sun shows
//   (1 + cos angle) ÷ 2
// of its face lit, with the angle at the moon between the sun and the viewer.
// Only the places differ: the globe has the sun and moon at their published
// distances, and the flat model has both at the heights set in the panel.
export default {
  id: 'phases',
  group: 'moon',
  label: 'Moon phases',
  title: 'Why does everyone see the same phase?',
  claim: 'The moon is a small light circling above the flat earth, at about the height of the sun.',
  ask: 'At full moon, where does the sun have to be for you to see the whole face lit? Can it be there on the flat model?',
  check: 'Ring someone in another country tonight and compare the shape of the moon. It is the same for both of you.',
  tool: 'sky',
  pair: 'sky',
  apply({ state, setObserver, nextFullMoon, cityUnderMoon, MOON_DEMO }) {
    state.date = nextFullMoon(state.date);
    Object.assign(state, MOON_DEMO);
    setObserver(cityUnderMoon(state.date), true);
  },
  /** The point in one line for each model. */
  point(c, { percent }) {
    const m = c.moon;
    if (!m) return null;
    const lits = m.cities.filter((x) => x.obs.el > 0).map((x) => x.litFlat);
    if (!lits.length) return null;
    const [low, high] = [Math.min(...lits), Math.max(...lits)];
    return {
      globe: [`Everyone sees <b>${percent(m.lit.globe)}</b> of it lit`, Math.abs(m.lit.globe - m.lit.measured) < 0.02],
      flat: [`From ${percent(low)} to ${percent(high)} lit, depending on the city. Here, <b>${percent(m.lit.flat)}</b>`, Math.abs(low - m.lit.measured) < 0.05 && Math.abs(high - m.lit.measured) < 0.05],
    };
  },
  body(c, { state, km, percent, MOON_OFF }) {
    const m = c.moon;
    if (!m) return MOON_OFF;
    // The cities with the moon above their horizon, and the share lit that the flat model gives each of them.
    const seen = m.cities.filter((x) => x.obs.el > 0);
    const lits = seen.map((x) => x.litFlat);
    return `
    <p>The moon is a ball, lit on the side that faces the sun. How much of the lit side you see depends on one
    thing: the angle at the moon between the sun and you.</p>
    <p>Right now <b class="m">${percent(m.lit.measured)}</b> of its face is lit, and that is what everyone on the
    night side of the Earth sees. On the globe the sun is 400 times further away than the moon, so the whole Earth
    looks at the moon from almost the same direction: <b class="g">${percent(m.lit.globe)}</b>, for everybody.</p>
    <p>On the flat model the sun and the moon are both about ${km(state.moonHeightKm)} up, and you look up at the
    moon from underneath while the sun lights it from the side. Here that gives <b class="f">${percent(m.lit.flat)}</b>.
    Across the ${seen.length} cities that can see it, anything from <b class="f">${percent(Math.min(...lits))}</b> to
    <b class="f">${percent(Math.max(...lits))}</b>, all at the same moment.</p>
    <p class="try">Try: the round insets show the moon as each model lights it. Move the observer, or press Play
    and watch a month go by. If the moon made its own light instead, the flat model would have no account of
    phases at all.</p>`;
  },
};
