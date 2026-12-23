// The pole star from many latitudes.
//
// Measured: the height of Polaris above the horizon from the observer and from
// a list of cities, as the star's catalogued place and the almanac give it.
// Each model is handed only the place on the Earth the star is overhead. The
// flat model puts it at the height set for its stars in the panel, and each
// city's measured angle also gives a height of its own, by the same sum as
// for the sun: H = d × tan(e) (`implied`, js/models.js).
export default {
  id: 'polaris',
  group: 'stars',
  label: 'Pole star',
  title: 'The pole star: one star, many latitudes',
  claim: 'Polaris sinks as you travel south because of perspective, not because the ground curves.',
  ask: "If Polaris sinks only because of perspective, should it ever drop below the horizon altogether?",
  check: "Measure the height of Polaris with a protractor and a weighted string. It matches your latitude.",
  tool: 'sky',
  pair: 'outside',
  show: { sun: false },
  apply({ state, city, setObserver, goToMidnight, STAR_DEMO }) {
    setObserver(city('London'), true);
    goToMidnight();
    Object.assign(state, STAR_DEMO, { star: 'Polaris' });
  },
  /** The point in one line for each model. */
  point(c, { deg }) {
    const s = c.stars;
    if (!s) return null;
    // The city that has the star furthest below its horizon.
    const low = s.cities.reduce((a, b) => (b.obs.el < a.obs.el ? b : a));
    if (low.obs.el > 0) return null;
    return {
      globe: [`From ${low.name}, ${s.name} is ${low.globe.el > 0 ? 'in view' : '<b>below the horizon</b>: nobody there can see it'}`, low.globe.el < 0],
      flat: [`From ${low.name}, ${s.name} would be ${low.flat.el > 0 ? `<b>${deg(low.flat.el)}</b> up, in plain view` : 'below the horizon'}`, low.flat.el < 0],
    };
  },
  body(c, { state, deg, km, REF_CITIES, STARS_OFF }) {
    if (!c.stars) return STARS_OFF;
    const i = c.stars.selected;
    // The cities from which the star is measured below the horizon, and the heights the rest give it.
    const south = c.stars.cities.filter((x) => x.obs.el < 0);
    const heights = c.stars.cities.map((x) => x.implied).filter((h) => h !== null);
    return `
    <p>${c.stars.name} is measured <b class="m">${deg(c.stars.measured[i].el)}</b> above the horizon here, at
    latitude ${deg(Math.abs(state.lat))}. Anywhere in the north, its height is your latitude to within a degree.
    That is how sailors found their latitude for centuries.</p>
    <p>The teal lines are the directions people in ${REF_CITIES.length} cities measure to it right now. On the globe
    they are parallel. On the flat map they would put the star anywhere from
    <b class="f">${heights.length ? `${km(Math.min(...heights))} to ${km(Math.max(...heights))}` : 'nowhere'}</b> up.</p>
    <p>From ${south.length} of those cities it cannot be seen at all, because the ground is in the way. On a flat
    earth nothing is in the way: in ${south[0]?.name ?? 'the south'} it would stand
    <b class="f">${deg(south[0]?.flat.el ?? 0)}</b> up in plain view.</p>
    <p class="try">Try: move the observer south, or change the height of the flat model's stars. Then pick
    "Southern stars".</p>`;
  },
};
