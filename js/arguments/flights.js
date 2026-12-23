// Southern flights.
//
// The measurement here is an airline timetable: how long a real non-stop
// flight is scheduled to take each way (js/distances.js lists the flights).
// Neither model is told it. Each gives its own distance between the two
// cities, and the distance over the scheduled hours is the speed the aircraft
// would have to average on that model (`c.route`, from routeStats).
export default {
  id: 'flights',
  group: 'travel',
  label: 'Southern flights',
  title: 'Southern flights: how far is it really?',
  claim: 'The flat map shows the true distances between places.',
  ask: "How long should a non-stop flight from Sydney to Santiago take, if the flat map's distances are right?",
  check: "Look up the scheduled time of a southern non-stop flight, and divide each map's distance by it.",
  tool: 'sky',
  pair: 'outside',
  show: { sun: false, observer: false, tuck: true },
  apply({ state, focusRoute, SUN_DEMO }) {
    Object.assign(state, SUN_DEMO, { route: { from: 'Sydney', to: 'Santiago' } });
    focusRoute();
  },
  /** The point in one line for each model. */
  point(c, { km, kmh, SOUND_KMH }) {
    const r = c.route;
    if (!r) return null;
    if (!r.hours) return { globe: [`<b>${km(r.globeKm)}</b> apart`], flat: [`<b>${km(r.flatKm)}</b> apart`] };
    const line = (speed) => [
      speed > SOUND_KMH
        ? `The plane would have to fly at <b>${kmh(speed)}</b>, ${(speed / SOUND_KMH).toFixed(1)} times the speed of sound`
        : `The plane flies at <b>${kmh(speed)}</b>, an ordinary airliner's speed`,
      speed <= SOUND_KMH,
    ];
    return { globe: line(r.globeKmh), flat: line(r.flatKmh) };
  },
  body(c, { km, kmh, hoursMinutes, esc, SOUND_KMH }) {
    const r = c.route;
    if (!r || !r.preset) {
      return `<p>Pick one of the flights listed under "Distances and flight times" to see it drawn on both
      maps.</p>`;
    }
    return `
    <p>${esc(r.preset.flights)} fly ${r.preset.from} to ${r.preset.to} non-stop in about
    ${hoursMinutes(r.preset.there)}, and back in about ${hoursMinutes(r.preset.back)}.</p>
    <p>On the globe the two are <b class="g">${km(r.globeKm)}</b> apart, so the plane averages
    <b class="g">${kmh(r.globeKmh)}</b>: an ordinary airliner.</p>
    <p>On the flat map they are <b class="f">${km(r.flatKm)}</b> apart in a straight line. The same flight would
    have to average <b class="f">${kmh(r.flatKmh)}</b>${
      r.flatKmh > SOUND_KMH
        ? `, which is ${(r.flatKmh / SOUND_KMH).toFixed(1)} times the speed of sound. No airliner in service
           can do that.`
        : '. Here the two maps nearly agree, because the route runs mostly north and south.'
    }</p>
    <p class="try">Try: the other flights in the list below. On the flat map the thick line is the shortest path it
    allows. It turns red where an airliner at its usual 900 km/h would be when the real flight has landed. The thin
    white line is the route really flown.</p>`;
  },
};
