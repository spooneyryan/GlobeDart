// The sun's angle from many cities at once.
//
// Measured: the direction of the sun from each of a list of cities at one
// moment, as the almanac has it. Those directions are the teal lines. The same
// measured angles are then drawn on each model's Earth. For the flat map each
// city also gives a height for the sun: with d its distance over the map from
// the place under the sun and e the sun's measured height, and light going straight,
//   H = d × tan(e)
// (`implied`, from impliedSunHeightKm in js/models.js, which has the sum for
// bending light too). On a flat earth every city would get the same H.
import { globePredict, skySeparation } from '../models.js';

export default {
  id: 'angles',
  group: 'sun',
  label: 'Sun angles from many cities',
  title: 'Where is the sun? Ask many cities at once',
  claim: 'The sun is small and close, a few thousand kilometres up, circling above a flat earth.',
  ask: "If the sun is a few thousand kilometres up, people in different cities should all work out the same height for it. Do they?",
  check: "Measure a stick's shadow at an agreed moment with friends in other cities, and work out the sun's height from each.",
  tool: 'sky',
  pair: 'outside',
  show: { observer: false },
  apply({ state, city, setObserver, isoDay, SUN_DEMO }) {
    setObserver(city('Cairo'), true);
    state.date = new Date(Date.parse(`${isoDay(state.date)}T11:00:00Z`));
    Object.assign(state, SUN_DEMO, { sightLines: true });
  },
  /** The point in one line for each model. */
  point(c, { km }) {
    const heights = c.cities.map((x) => x.implied).filter((h) => h !== null);
    if (heights.length < 2) return null;
    const [low, high] = [Math.min(...heights), Math.max(...heights)];
    // The globe's own answer for each city against what is measured there: the furthest out, in degrees.
    const wrong = Math.max(...c.cities.map((x) => skySeparation(x.obs, globePredict(c.sub, x.lat, x.lon))));
    return {
      globe: ['Every line points the <b>same way</b>: one sun, very far off', wrong < 1],
      flat: [`The lines meet nowhere. The sun would have to be from <b>${km(low)}</b> to <b>${km(high)}</b> up at once`, high < 1.05 * low],
    };
  },
  body(c, { km }) {
    // The heights the cities give. A city with the sun below its horizon gives none, and with bending light
    // neither does one beyond the reach of that light.
    const heights = c.cities.map((x) => x.implied).filter((h) => h !== null);
    const range = heights.length ? `${km(Math.min(...heights))} to ${km(Math.max(...heights))}` : 'nothing consistent';
    return `
    <p>Each teal line starts at a city and points to where people there measure the sun <em>right now</em>.</p>
    <p>On the globe the lines are parallel, exactly as they must be for a source 150 million km away.</p>
    <p>Draw the same measured angles on the flat map and they cross at heights from <b class="f">${range}</b>.
    There is no single place the sun could be.</p>
    <p class="try">Try: orbit the flat map to look along the lines, then compare the last column of the table
    below.</p>`;
  },
};
