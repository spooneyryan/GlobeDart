# GlobeDart

A static, no-backend web app that shows the same moment and the same observer under two models,
a globe and the usual flat-earth map, and scores each against what people actually measure:
the sun, the moon, the stars, how long real flights take, what disappears over the horizon, and what level flight
takes.

## Run it

It is plain static files, but browsers will not load JavaScript modules from `file://`, so serve the folder:

```bash
node tools/serve.mjs
```

Then open http://localhost:5173. There is no build step and nothing is fetched from the internet at runtime.

Check the maths:

```bash
node tools/check-maths.mjs
```

## Put it online

Any static host works, because every path in the app is relative. For GitHub Pages:

1. Push this repository to GitHub.
2. In the repository's Settings, open Pages, choose "Deploy from a branch", and pick `main` and `/ (root)`.

The empty `.nojekyll` file tells GitHub Pages to serve the files exactly as they are.

## How it is put together

The code is written to be read by someone who suspects it of cheating. Nothing is built or minified: what is in
`js/` is what the browser runs. Every file starts by saying what it does and what its units are, and each sum is
written out in a comment above the function that does it, so that it can be done again by hand. Three files hold
the whole argument about the sky:

1. `js/astro.js` is the almanac. Its first lines say which figures both models are handed (the place the sun is
   overhead) and which neither is handed (where an observer sees it).
2. `js/models.js` is the two models, each a few lines of geometry on those inputs.
3. `tools/check-maths.mjs` is what is checked, and against what.

| Path | What it does |
|---|---|
| `js/astro.js` | Wrapper round astronomy-engine: subsolar point, measured sun and star positions, sunrise/sunset, seasons |
| `js/models.js` | The two models. Each takes the point an object is overhead plus the observer's position and predicts azimuth, elevation and apparent width. Also the scoring |
| `js/refraction.js` | How much the air lifts what you see, for standard air or a given temperature and pressure. The measurement and both models all use it |
| `js/planets.js` | The Earth, Venus and Mars each going round the sun on an ellipse, from six published numbers apiece, and what that makes of a planet seen from the Earth |
| `js/shadowpath.js` | The moon's shadow over the course of one eclipse of the sun: which published eclipse is going on, and its track under each model |
| `js/place.js` | What kind of country the observer is in, for the scenery under the observer's sky |
| `js/stars.js` | A hand-entered table of 96 bright stars and the lines that join them into familiar figures, the five planets, and stars added from the full catalogue |
| `js/distances.js` | Distances under each model, the non-stop flights used to test them, and the test of whether four places can lie on any flat sheet |
| `js/horizon.js` | What is hidden behind the horizon under each model, and how the air near the ground changes it |
| `js/presets.js` | Well-known long views across water, each with the sources for its figures |
| `js/raytrace.js` | Light followed step by step through air whose temperature changes with height, over curved or flat ground |
| `js/atmosphere.js` | The standard atmosphere: how the air's pressure falls with height when gravity holds it down |
| `js/clouds.js` | Which side of a cloud each model's sun lights: the top, the underside, or neither |
| `js/rotation.js` | A turning globe: speed of the ground, the weight the turn takes off, and how a pendulum's swing turns |
| `js/flight.js` | Level flight: how fast the nose comes down to follow a globe, and what flying dead straight would do |
| `js/space.js` | Where the Sun, the Earth, the Moon and five planets are in space, and how the Earth is turned, as the almanac has them |
| `js/earth.js` | A link that opens Google Earth at a place, a link that opens a map of live webcams round it, KML files of the view and of a line of sight, and a reader for KML and KMZ files |
| `js/arguments/` | The demonstrations, one file per flat-earth argument, the list of them and of the tours, and the controls an argument can have of its own |
| `js/explain.js` | What every number means and how it is worked out, written to be shown with the live numbers |
| `js/info.js` | The small "i" buttons and the box each one opens |
| `js/observations.js` | Horizon observations the user enters themselves: what bending each one implies, how each model fares, and the text form used in links |
| `js/measurements.js` | Measurements of the sun or a star that the user enters themselves: stick-and-shadow conversion, scoring against both models, and the text form used in links |
| `js/views/globeView.js`, `flatView.js` | Outside views of each model |
| `js/views/eclipseShade.js` | The moon's shadow drawn on the ground of the two outside views |
| `js/views/skyView.js` | The observer's sky: a first-person view, used once per model with a shared look direction |
| `js/views/ground.js` | The ground under the observer's sky: the field, desert, snow or sea, its landmarks, and the shadows |
| `js/views/horizonView.js` | The horizon drawings: the scene from the side and through a telescope, once per model |
| `js/views/flightView.js` | The level-flight drawings: one lap speeded up, and a stretch to true scale |
| `js/views/spaceView.js` | The view from space: everything to scale, with a camera that can go to any of the bodies, stay with any of them, or move freely |
| `js/views/earthBall.js` | The ball of the Earth and its day and night, shared by the globe model's outside view and the view from space |
| `js/main.js` | State, controls, result panels, shareable URL, and the helpers handed to each argument |
| `js/cities.js` | Preset places and the reference observers used for scoring |
| `data/land-110m.json` | Natural Earth 1:110m land outlines (public domain) |
| `data/bright-stars.json` | The Bright Star Catalogue: the 8,404 stars down to magnitude 6.5, drawn as the background stars |
| `data/star-catalogue.json` | What the SIMBAD database gives for each of the 96 stars, kept so the star table can be checked offline |
| `tools/check-stars.mjs` | Compares the star table with SIMBAD online |
| `tools/fetch-bright-stars.mjs` | Fetches the Bright Star Catalogue from VizieR and rewrites `data/bright-stars.json` |
| `data/sunlight.js` | Sunlight as NOAA's instruments recorded it at four stations on the two solstices of 2023, in five-minute averages |
| `tools/fetch-sunlight.mjs` | Fetches those records from NOAA and rewrites `data/sunlight.js` |
| `vendor/` | three.js 0.187 and astronomy-engine 2.1.19, copied in unmodified (both MIT) |
| `docs/refraction-plan.md` | Plan for modelling refraction properly. All four stages are built |
| `docs/maths.md` | Every formula in one place: in words, in symbols, where it is in the code, and what checks it |
| `docs/flight-times.md` | The timetable behind the flight times, with the source for each flight |
| `docs/views.md` | The well-known views: every figure, where it was read, and where sources disagree |
| `docs/future.md` | Ideas for later |

## Seeing the maths

Nothing in the app is meant to be taken on trust, including its own arithmetic.

- The small **i** beside a number or a heading opens a box that says how it is worked out, in words and in
  symbols, with the numbers on show put in. It follows the numbers as they change. On a phone it is a sheet along
  the bottom, so the views stay in sight.
- "All the maths for this tool", at the foot of the results, lists every working together.
- Each box ends by naming the file and function that does the calculation.
- `docs/maths.md` has all of it on one page, with the checks that test each formula.

Three things keep the explanations and the code from drifting apart. The numbers in a box are the ones the model
produced, not worked out again for display. The model functions are written with the same symbols and steps the
boxes use. And `tools/check-maths.mjs` fails if a box names a function that does not exist, if a button has no
explanation, or if any explanation comes out with a number missing.

Most of the explanatory text that used to sit permanently on the page now lives in these boxes. What is left on
the page is what changes with the numbers, and the short instructions needed to use a control.

## Ground rules the code follows

- "Measured" values are the published almanac figures, worked out by Astronomy Engine. The one exception is the "Measured sunlight" demonstration, whose measured column is instrument readings. The app takes no readings of its own, and says so on the page. The almanac and the globe model come from the same astronomy, so the globe matching it is true by construction and is not offered as the evidence. The evidence is that the almanac matches the sky, which anyone can test with a stick, a compass and a clock, and "Your own measurements" scores both models against such a reading.
- Both models get the same single input for each object: the point on Earth it is directly overhead. Neither is handed the answer.
- The flat model's own account of night counts. With straight light, a place beyond the reach of its sun's light is drawn dark, with the sun a dull disc where the model still has it, and the table says the sun cannot be seen. The score has a second line for it: in how many city-hours each model has the sun up or down rightly. For the almanac and both models alike the sun is up while any of its disc shows above the horizon, as it appears through the air.
- The flat model is given the kindest reading available: its sun is sized to look correct when overhead, it is scored on daytime moments only, and its sun and stars each get their own adjustable height.
- The globe side has no free parameters. The flat side has every knob exposed.

## The observer's sky

The two lower views show what each model says the observer sees, from where the observer stands.

- In farming country the observer stands in a mown field where two farm tracks cross. One track runs north to
  south and the other east to west, so each compass point on the horizon has a track leading to it. There are
  hay bales, a fence, a tree to the north and a farmhouse to the south.
- The scenery suits the place. In the tropics it is dry grass and red earth, with a palm and a thatched hut. In
  the great deserts it is sand, with rocks, a cactus and a mud-brick house. On the ice of Antarctica, Greenland
  and the far north it is snow, with a marker flag and a red hut. On the open sea the observer stands on a
  wooden deck, with a buoy near by and a sailing boat far off. The sorting is rough: it goes by the app's coarse
  map, by latitude and by a short list of deserts (`js/place.js`), and takes no account of the season.
- All of it is scenery. It is the same in both views, and neither model has any say in it. Nothing in the east
  or the west stands taller than the eye, so the horizon is clear for sunrise and sunset. The tall thing is
  always to the north and the dwelling to the south.
- The light and the shadows do follow each view's own sun. The bales (or rocks, or posts), the tree and the observer cast shadows
  away from it, long when it is low. Look down and away from the sun to see your own. The two views differ
  wherever the models put the sun at different heights.
- When a model has the moon hiding the sun, its sky darkens by the share hidden. With all of it hidden the sky
  is dark, with dusk all round the horizon.
- Drag to look around and scroll or pinch to zoom. The three dots in the corner of the globe model's sky open the options for both skies. "Keep the sun in view" there turns the view
  to follow the sun, the moon or the chosen star, keeping some ground in sight unless it is nearly overhead.
- "Draw grid lines", in the same list, draws lines of equal elevation every 10° and of
  equal bearing every 30°, with their labels and the line of the horizon. It is off to begin with and is carried
  in the link.

## Your own measurements

"Your own measurements" in the right-hand panel takes the sun's elevation (typed in, or worked out from an upright
stick and the length of its shadow) and, optionally, a compass bearing. Each one is recorded at the time and place
currently on show and scored against both models.

A measurement can also be of a star: choose it under "What you measured". A star throws no shadow, so its height
is sighted directly, along a straight edge with a protractor and plumb line or with a phone's level.

- Each model is told only the place the star stood over at that moment, as it is for the sun.
- The flat model's stars have a height of their own, so star measurements are fitted to a height separately from
  sun measurements. The pole star measured from two places a long way apart is enough to show that no one height
  works.
- Adding or showing a star measurement turns the stars on and follows that star, so its mark sits beside it.

- With no bearing, only elevations are compared, and the sky views draw a line at that elevation instead of a marker.
- A single elevation can always be matched by choosing a flat sun height. The panel says so, and shows the height
  each measurement implies so that two or more can be compared.
- An air temperature can be noted with a measurement. It is optional and changes the result only slightly, near
  the horizon.
- Measurements are kept in the browser's local storage and are included in the link from "Copy link to this view".
  Opening a link adds its measurements to the ones already there.

## Bending of light by the air

"Bending of light by the air" in the Display section has three settings: off, standard air (10 °C, 1010 hPa), and
your own temperature and pressure.

- Every position is worked out as plain geometry and then lifted by one formula. The same lift goes on the
  measurement and on both models, so the setting cannot favour either.
- The last row of the "At the observer" table shows the lift the air really gives next to the lift each model would
  need. At a sunset the air gives about 0.6°; the flat model needs about 24° the other way.
- A temperature noted with one of your own measurements is used when that measurement is scored.
- Temperature is in °C and pressure in hPa. Use the pressure where you are standing, not the sea-level figure from a
  weather report.

## A flat model with bending light

Under "Flat-model settings", "Its light travels" can be switched from straight lines to curving upward. This is
the version some supporters propose so that the flat sun can set.

- Nothing says how much light should curve, so it is set from what it has to explain: the sun is seen exactly on
  the horizon from the distance its light is said to reach. The same curve is applied to the moon and the stars.
- It gives the flat model a sunset. It does not make it fit. Over a whole day from the reference cities, the best
  height and reach still leave the sun about 26° from where it is measured, which the maths check confirms.
- The bearing to the sun is untouched by it, so sunrise is still in the wrong direction, and so are the
  distances across the map.

## Stars

"Show the stars" draws 96 bright stars in both skies: white where the model puts each one, teal where it is
measured to be. One star is followed at a time, with its own table, sight lines from the reference cities, and a
score across every star.

- Star positions were typed in by hand, to the nearest second. All 96 have been checked against the SIMBAD
  astronomical database and are within 8 arcseconds (0.002°) of it, which is the rounding. `node
  tools/check-stars.mjs` repeats the comparison online; the maths check repeats it against a saved copy.
- The stars' own slow drift since 2000 is not allowed for. The largest is Alpha Centauri's, about 0.03°.
- Behind the 96 named stars are the other 8,300 or so that the eye can see: the Bright Star Catalogue, down to
  magnitude 6.5. Each model places every one of them from the point it is overhead, as it does the named stars, so
  the whole sky can be compared.
- Click or tap any star in either sky to follow it. A star from the catalogue is then known by its number there,
  such as "HR 7018", appears in both star lists, and can be measured like a named one. Up to 15 can be added, and
  links carry them.
- The five planets the eye can see are in the lists too. A planet has no fixed place among the stars, so its place
  is worked out for the date. It is otherwise treated exactly like a star, and the flat model puts it at the
  height of the stars.
- Two demonstrations go further with the planets. "Mars doubles back" follows Mars for the hundred days either
  side of an opposition, when it stops among the stars, goes backward for about eleven weeks and carries on.
  "Phases of Venus" follows Venus through the 584 days in which it goes from a small full disc to a thin crescent
  six times as wide. In both, the measurement is set against a sum that is given no positions in the sky: the
  Earth and the planet each going round the sun on an ellipse, from six published numbers apiece
  (`js/planets.js`). That sum puts Mars within 0.05° of its published place on every day and has each of its
  turns within two hours, and gives the lit share of Venus within a thousandth. The flat model has no rule for
  either. Each demonstration draws what its simplest reading would give.
- The catalogue is a saved copy in `data/`, fetched from VizieR by `node tools/fetch-bright-stars.mjs`. All 96
  hand-entered stars are in it within 0.03°, which the maths check confirms. The two come from different sources.
- The flat model puts every star at one height, turning about the point above the north pole once a day. That
  height has its own slider and its own best-fit button.
- Stars fade in daylight but never vanish, so a demonstration works at any hour.

## The moon

"Show the moon" adds the moon to both skies, with a panel of its own. Like the sun and the stars, both models are
told the place on Earth it is directly overhead. The globe is also told how far away it is, because the moon is
close enough for that to shift it by up to a degree depending on where you stand.

- **Where it is.** With its distance, the globe model matches the published position within 0.01°. Without it,
  the model would be up to a degree out.
- **Its phase.** The round insets show the moon as each model lights it. On the globe everyone sees the same
  phase. A ball lit by the flat model's sun would show a different phase from every city at once.
- **Which face.** The table lists how far each city's view of the moon would be turned from the observer's. On
  the globe it is under 2° for everyone. On the flat model it can be more than 90°.
- **Eclipses.** The Earth's shadow at the moon is worked out from the sizes and distances of the sun, Earth and
  moon. That one sum gives every partial and total eclipse published for 2020 to 2035 and no others. On the flat
  model the Earth is never between the sun and the moon.
- **Eclipses of the sun.** The middle of the moon's shadow is on the line from the sun through the moon. Where
  that line meets a ball of the Earth's radius is where the eclipse is seen. That one sum, tried at all 198 new
  moons from 2020 to 2035, picks out the 34 published eclipses, each of the right kind, and puts the shadow
  within 65 km of the published place. The flat model's moon has to be lower than its sun to cast a shadow at
  all, and nothing says by how much. "Solar eclipse" gives it the height that suits the eclipse on show best and
  then follows both shadows across a map: the flat one is thousands of km out at the ends of the track, wrong
  again at the next eclipse, and on the map at far more new moons than have an eclipse. The Moon table has a row
  for how much of the sun is hidden from the observer.
- **The shadow on the maps.** During an eclipse of the sun the two outside views draw each model's own shadow on
  the ground: light where part of the sun is hidden and dark where all of it is. Every point of the map is asked
  what the observer is asked: how far apart the sun and moon look from there, and how wide each is. Each view
  also has the track of the middle of its shadow, and a teal ring at the published place. The flat map carries
  the globe's track in blue as well, and the line from its sun through its moon to the ground. With "Flat map
  shading" set to the real daylight, the flat map shows the real shadow instead.
- **Tides.** "Tides" works out how far the moon and the sun would raise a sea that covered the whole globe: two
  high waters each time the moon comes round, about 12 hours 25 minutes apart, biggest at new and full moon. A
  pull from the flat model's moon could only heap the sea up beneath it, once a day. The app holds no tide
  tables, so this one has no measured column: it says what to look for in a tide table of your own.
- "Next full moon" and "Next eclipse" jump to those moments and move the observer to where the moon is high.
- The flat model's moon is treated as a ball lit by its sun. A moon that gives its own light would say nothing
  about phases, so there is nothing in that version to test.

## Distances and flight times

Pick two places, or one of the listed non-stop flights, to draw the route on both maps and compare the shortest
distance under each. For a listed flight the app divides each distance by the scheduled time to get the speed the
aircraft would need.

- Flight times are the scheduled gate-to-gate times for the week of 10 to 16 November 2026. Each is worked out
  in the code from the timetable's local departure and arrival times, which are listed with their sources in
  `docs/flight-times.md`. Fourteen of the eighteen were read from the airline's own site; the four LATAM flights
  came from airport boards and a tracking site, because LATAM's site refused the lookup.
- They move by a quarter of an hour or so with the season.
- The flat distances are for the standard north-pole-centred map only.

## Over the horizon

The "The horizon" button above the views swaps the sun-and-stars tool for a second one, "Over the horizon": something of a
chosen height, a chosen distance away, seen by an eye at a chosen height above the water.

- Top row: the scene from the side, with heights stretched so the curve can be seen. Bottom row: the view
  through a telescope, zoomed so the target always fills it.
- The globe hides the target from the bottom up once it is past the horizon. The flat model hides nothing at any
  distance. "Send it away" plays that out.
- "The air" sets how strongly light is bent near the ground, as the surveyors' coefficient `k`, from none to light
  that follows the curve. It can be worked out from a temperature, a pressure and how the temperature changes with
  height. The same air is applied to both models.
- The results say what air the flat model would need to hide the same amount, and compare it with air that can
  exist.
- There is no published measurement in this tool: it shows what each model predicts, for you to compare with
  what you see.
- "Your own observations" records what you saw, with the sizes set at the time: how much was hidden, and the air
  and water temperatures if you noted them. Each one is marked on the drawings and comes with the bending the
  globe would need to match it, said as a change of temperature with height, and what the flat model would need.
- An observation that needs an inversion is said to need one, not counted as a fit. Water colder than the air is
  noted as the weather that produces it, and warmer water as weather that does not.
- Observations are kept in the browser's local storage and are included in the link from "Copy link to this
  view".
- "Two sunsets" is a second experiment. Watch the sun set from low down, get up, and time how long until it sets
  again. The panel gives the gap the globe predicts for your two eye heights, latitude and date, and turns a
  timing of your own into a radius for the Earth. On the flat model there is no second sunset.
- "A well-known view" sets the tool up for a real place: Chicago from two spots on the Michigan shore, Toronto
  from Fort Niagara, and the Pyrenees from Marseille and from Allauch. The distance is worked out from the two
  positions, heights are taken from the surface of the water, and the sources are linked under the picker.
  `docs/views.md` lists every figure and the views that were left out for want of a source.
- Besides ships, buildings and lighthouses, the tool can draw a mountain.
- Heights and distances can be shown in metres and kilometres or in feet and miles.

### Layers of air

"Follow light through layers of air" replaces the single bending with air described by four things that can be
measured: the air temperature, the water temperature, how deep the layer of air the water affects is, and how the
temperature changes above that. Each ray is then followed step by step, over curved ground for the globe and over
flat ground for the flat model.

- With water and air the same, it gives the same answers as the single bending, to within a tenth of a metre.
- Water colder than the air bends light down along the sea, and brings into view what is usually hidden.
- Water warmer than the air bends light upward near the surface. That hides the foot of distant things on
  **both** models, and shows as a mirage. The results say how to tell it from the globe's hiding: it grows in
  step with distance, it comes with an upside-down image, and it goes when the water is cooler than the air.
- The telescope view is built a row at a time from the traced rays, so it shows the squashing, stretching and
  upside-down images that real air produces. The exponential shape of the layer is a simplification: real air
  over water changes fastest in the first few centimetres.

## Level flight

The "Level flight" button opens a third tool, for the claim that pilots would have to keep pushing the nose down.
The top row is one whole lap speeded up; the bottom row is a stretch of flight drawn to true scale.

- On the globe the nose comes down as fast as the aircraft goes round: about 0.13° a minute for an airliner. On
  the flat model it never moves.
- Both models say the pilot feels nothing and pushes nothing, so the tool says plainly that this argument cannot
  tell them apart from the cockpit. It then names the instruments that do sense the turning.
- Two dials are drawn in the top row. The artificial horizon is pulled upright by gravity, so it reads level all
  the way round on either model. A gyro left free keeps its direction against the stars, so on the globe it shows
  the turn building up, and on the flat model nothing.

## From space

The "From space" button opens a fourth tool: one picture of the Sun, the Earth and Moon, and Mercury, Venus, Mars,
Jupiter and Saturn, each where the almanac puts it for the moment on show.

- It is the globe model's own picture, and there is no flat-model view beside it. That model has no outside to
  stand in. Its sun and moon circle above the map, which "Sun, stars, maps" shows.
- Sizes, distances and the Earth's tilt are to scale. From far enough off to see an orbit the bodies are too small
  to see, so each also has a dot and a name. The dots are markers of a fixed size on screen.
- "Go to" picks what to look at: a body, the Earth and Moon together, or the orbits out to Mars or out to Saturn.
  Dragging looks round it, scrolling or pinching moves in and out, and clicking a dot goes to that body.
- "Stay with" picks the body the camera keeps its place beside as the time runs. Stay with the Sun and the Earth
  goes round it. Stay with the Earth, from far enough off to have the Sun in the picture, and the Sun goes round
  the Earth. It is the same motion both times, seen by a camera that is carried along with one body or the other.
- "Move freely" takes the camera off its circle. Dragging turns it where it is. Dragging with the right mouse
  button takes hold of a body and turns it any way, as a hand turns a ball: the camera goes round that body, and
  dragging round the outside of it twists the picture. The body is the one the drag begins on, or the nearest.
  Scrolling or pinching goes towards whatever is under the pointer, or back from it. "Go to", or going back to
  the circle, sets the camera level again.
  The six buttons on the view move it while they are held. So do the keys W, A, S and D, with E for up and Q
  for down, three times as fast with Shift. Each second it covers 0.7 of the distance to the nearest surface, so it
  slows as it comes near a body and is quick across the gaps. That speed is for getting about and is nothing's
  real speed. The camera still stays with the chosen body as the time runs, and "Go to" still works.
- The time bar is the same one "Sun, stars, maps" uses, with faster speeds on offer, up to 30 days a second.
- The Earth is lit as in the globe model's outside view, from the same code, and the observer's place is marked
  on it. The Moon's shadow falls on the Earth at an eclipse of the sun, and the Earth's on the Moon at an eclipse
  of the moon.
- Not real: the lines of the orbits, the Earth's axis and its grid; the plain colours of the planets and the
  Moon; and Saturn's rings, which are left out. The stars are the app's own short list, as dots in their true
  directions.
- The checks hold this picture against the figures the rest of the app uses: the side of the Earth that faces
  the Sun is the place the almanac has the sun overhead, to a hundredth of a degree, and the same for the Moon.
- There are no demonstrations or tours for this tool yet.

A link ending `#v=s&sv=earthmoon` opens it. `sv` is what it looks at: `earth`, `earthmoon`, `moon`, `sun`,
`inner`, `all`, or a planet's name in lower case. `sw` is the body the camera stays with, where that is not the
one it looks at (`sw=earth` with `sv=inner`, say), and `sf=1` has it moving freely. Where a free camera has got
to is not kept in a link.

## Google Earth

In the sun-and-stars tool, "Open this place in Google Earth" opens Google Earth looking down at the observer, or
at the route if one is on show. "Save this view as a KML file" writes a file with the observer, the place the sun
is overhead, the followed star and the route.

- Google publishes no specification for links into Google Earth. The link uses the form Google Earth shows in its
  own address bar, which could change. The KML file is a published standard.
- Google Earth is drawn as a globe, so it is somewhere to look at the real ground, not evidence for either model.
- Nothing is sent anywhere until the link is clicked. The app still loads nothing from the internet.

**A line of sight.** In the horizon tool, a well-known view knows where its two ends are, so it can be opened in
Google Earth or saved as a KML file. The file holds both ends at their heights, the way along the ground, and the
line of sight itself with and without the air bending it. Where the line goes under the surface, the water is in
the way. In Google Earth Pro, "Show Elevation Profile" on the ground line shows the real terrain along it. Heights
in the file are above sea level, so the height of the water matters and can be set.

**Reading a KML or KMZ file.** "Load places from a KML or KMZ file" lists the pins and paths in a file saved from Google Earth.
A pin can become the observer. Two pins, or the two ends of a path, can become the ends of a line of sight, which
sets the horizon tool's distance. The file is read in the browser and sent nowhere. A KMZ file, which is a zipped
KML, is unzipped in the browser too. Only pins and paths are read.

## Live cameras

In the sun-and-stars tool, "Find live cameras near this place" opens Windy's map of webcams round the observer.
It is a way to see for yourself whether it is day or night somewhere right now, and where the sun is: press "Now"
first, so that the app is showing the same moment.

- Windy publishes no specification for these links. The link uses the form Windy shows in its own address bar,
  which could change.
- The cameras are other people's. The app does not choose them and cannot vouch for any one of them. Many
  refresh every few minutes and are not true live video; each says how old its picture is.
- Nothing is sent anywhere until the link is clicked. The app still loads nothing from the internet.

## Measured sunlight

Everywhere else in the app, "measured" means the almanac. The "Measured sunlight" demonstration is the exception:
its measured column is what instruments read.

- NOAA's Global Monitoring Laboratory keeps instruments at fixed stations that record, every minute, how much
  sunlight is falling on level ground. The app holds two whole days from four of them: the South Pole, American
  Samoa, Boulder in Colorado, and Utqiagvik (Barrow) in the north of Alaska, on 21 June and 21 December 2023.
- The records are a saved copy in `data/sunlight.js`, fetched by `node tools/fetch-sunlight.mjs`, which names the
  files and says what is done to them. Readings NOAA has not marked as good are left out, and the rest are
  averaged over five minutes at a time. Nothing else is changed.
- It counts as light when the reading is over 5 W/m², about what a clear sky gives with the sun's top edge on the
  horizon. The globe has it light while any of the sun's disc is above the horizon. The flat model has it light
  while the place is within reach of its sun's light, which is its own account of day and night.
- Over the four stations the globe disagrees with the instruments for 35 minutes on the June day and 45 minutes
  on the December day, at the ends of the day. A flat sun whose light reaches 10,000 km is out for about four and
  a half hours in June and almost 29 hours in December. No reach of its light brings it within 25 hours of the
  instruments over the two days together. The maths check holds each of these.
- On the flat map the South Pole is the whole rim, not one place. The station is put on the rim at its own
  longitude, which decides when its light comes, not for how long.
- Four stations and two days are a sample, chosen to span the Earth from south to north on the two days when the
  difference is greatest. NOAA publishes every day of every station for anyone to repeat this with.

## The tours

"Take a tour" starts the short tour and lists the others beneath it. Each walks through a few arguments in order, easiest first, and is meant for one
person showing another.

| Tour | Steps |
|---|---|
| The short tour | sunset, sunrise direction, sun angles from many cities, southern stars, southern flights, a ship over the horizon |
| Sun, stars and planets | sunset, clouds lit from beneath, sunrise direction, December daylight, measured sunlight, sun angles, the pole star, southern stars, Mars doubling back, the phases of Venus |
| The moon | phases, the same face, eclipses of the moon, eclipses of the sun, the tides |
| The horizon | a ship, two mountains, the horizon at eye level, water finding its level, the Bedford Level, things seen from too far away, two sunsets |
| Travel, motion and air | southern flights, the ice wall, any flat map, pilots and the nose, feeling the spin, air without a container |

- "Choose your own" lists every argument with a tick box. Tick between two and twelve and they become a tour.
  Each one ticked joins the end of the list shown beneath the boxes, and the arrows beside each step move it
  earlier or later. Once the tour is running, "Copy link to this view" gives a link that carries the choice and
  its order.
- Each step opens with the claim and a question to ask before anything is shown. The views stay dimmed until
  "Show what each model says" is pressed, so the other person can commit to an answer first.
- The last step lists, for each argument in that tour, what anyone can go and check for themselves.
- Picking a demonstration directly leaves the tour. The tour, the step and whether its answer is showing are kept
  in the link.
- The tours are the `TOURS` list in `js/arguments/index.js`. Each argument carries its own question (`ask`) and
  self-check (`check`). The checks make sure every argument is in at least one tour.

### Short links

A link can name a demonstration or a tour and nothing else, and the app sets the scene itself:

| Link ends with | Opens |
|---|---|
| `#demo=bedford` | the demonstration with that name (the file names in `js/arguments/`) |
| `#tn=horizon` | that tour at its first step: `short`, `sky`, `moon`, `horizon` or `travel` |
| `#tn=own&tl=sunset~ship~bedford` | a tour of those arguments, in that order |

### What a link carries

The address after the `#` is rewritten as things are changed, so copying it gives a link to exactly what is on
screen. Every setting has a short name there. The full list is above `writeHash` in `js/main.js`.

- A setting that belongs to the tool on show is always written. One that belongs to another tool, or to
  something switched off, is written only if it has been changed, which keeps a link short. So a link made in
  the sun-and-stars tool still carries a ship's height that was set in the horizon tool.
- A link the app wrote always carries the time (`t`). Whatever such a link leaves out is as it is when the app
  first opens. A link typed by hand, with no time in it, changes only what it names.
- The views and the clock are in it too: the pair of views on show (`vp`), where the observer's sky looks when
  it follows nothing (`fw=0` and `lk`), whether the time is running (`pl=1`) and how fast (`cs`, and `scs` for
  the view from space), and whether the lap is being flown (`fy=1`). While the time runs the link is rewritten
  once a second.
- What is drawn is in it: `su=0` leaves the sun off the globe and the map, `ob=0` leaves the observer off them,
  and `hp` lists the views that are switched off (`hp=flat-view~flat-sky`).
- So is the layout of the sidebars, where it has been changed: `tk` says which are tucked away (`c` the settings,
  `r` the results, `0` neither) and `fd` which sections are folded, each as its sidebar's letter and its heading
  (`fd=c-display~r-cities`, or `0` for none). A link without them leaves the reader's own layout alone, and a
  link with them lays the screen out for that visit only.
- Not in a link, because none of it is a setting: where the outside views and the view from space have been
  dragged round to, a target on its way out to sea, the steps of a tour while they are being chosen, and what is
  typed into a form and not yet added.

### What to show, and saved setups

- "What to show", in the settings, can leave the sun off the globe and the flat map. Its marker, its light and
  the line between day and night all go, and both are lit evenly, which makes a route easier to see. The
  observer's dot and sight lines can be left off in the same way. Neither changes the observer's sky or any
  figure.
- The same section has a box for each view of the tool on show. A view that is switched off gives its room to
  the others.
- "Saved setups" keeps everything as it is now under a name, on this computer. A setup is a link, so loading
  one is the same as following it. "Save to a file" writes the kept setups as a small JSON file, and "Load from
  a file" adds a file's setups to the ones kept here. A setup from a file is read exactly as a link is, with
  every number held to the range its control allows.

## The demonstrations

The bar at the top lists the demonstrations under six headings: the sun, the moon, stars and planets, distances, the
horizon, and motion and air. Picking a heading shows its demonstrations beneath it. There are twenty-eight, each answering one
flat-earth claim, which is quoted above its explanation.

## Writing an argument

A demonstration opens with only what its point needs:

- Its point stands above the views in one line for each model. Where there is something measured to compare with, the
  line is marked "fits" or "does not fit", worked out from the numbers on show. Where there is not, or where the two
  models agree, there is no mark.
- It shows one pair of views, or its own drawing at full size where that makes the point better (two mountains, any
  flat map and the air, among others). The three about distances also leave out the sun, the observer, the clock and the settings.
- "Southern flights" draws the flat map's line in red from where an airliner at its usual 900 km/h would be when the
  real flight has landed.
- "Show everything" in the demonstration's card brings the rest back, and "Show only what matters" goes back again.
- Leaving a demonstration puts "What to show" back to how it was, except for anything changed by hand meanwhile.

An argument's `show` says what it opens with and its `point` gives the two lines. Both are described at the top of
`js/arguments/index.js`.

Each demonstration is one file in `js/arguments/`, listed in `js/arguments/index.js`. A file exports the heading it is listed under, the claim in
the flat-earth side's own words, a question to ask first, what to go and check, the tool it uses, a function that sets the scene, and a function that writes
the explanation from the live numbers. It can also export `checks`, which `tools/check-maths.mjs` runs, so an
argument's numbers are tested along with everything else. The top of `index.js` lists the fields.

An argument can have controls of its own, for a number none of the three tools has. It lists them as `controls`,
each a slider or a list to pick from, and the app draws them above the explanation and hands their values to the
argument as `own`:

```js
controls: [{ id: 'south', label: 'Sail round at', min: 10, max: 80, step: 1, value: 60, show: (v) => `${v}° south` }],
body(data, app, own) { /* own.south is the number on the slider */ }
```

An argument can also draw a picture of its own. It exports `draw(ctx, size, data, app, own)`, and the app gives it
a canvas above the explanation and redraws it whenever anything changes. "Air without a container" draws pressure
against height this way, "Any flat map" draws four cities laid out on a flat sheet, and "Clouds lit from beneath"
draws the light arriving at a layer of cloud under each model, and "Solar eclipse" draws the sun through eclipse
glasses and the track of the shadow on a map. The checks run every such
drawing at several sizes and with every setting of its controls.

The values go back to where they start each time the argument is opened, and are kept in links. Four arguments
use this so far: the ice wall (which line of latitude to sail round), water finding its level (a stretch of your
own), the Bedford Level (the length of water for a three-mark test) and the solar eclipse (which eclipse). A
control marked `sets: true` is a different scene for each value, so changing it runs `apply` again. `js/arguments/controls.js` describes the
fields, and the checks refuse a control that is badly described.

## Phones and tablets

Below about 1180 px wide the page scrolls and the views stay pinned at the top. On a phone only one pair of views
is shown at a time, switched with the second pair of buttons above them. Sky views take a one-finger drag to look around and a
two-finger pinch to zoom; the outside views use the usual one-finger orbit and two-finger zoom.

On a phone the explanation comes straight after the views. Two buttons beneath it, "Change the scene" and "See the
numbers", scroll to the settings and to the tables. In a tour the explanation is brought up under the views at
each step, and a step's question makes room for its answer once it has been answered.

## Finding your way about

- Each heading in the settings and the results folds its section away. "Display" and "Google Earth" start folded.
- A bar at the top of each sidebar has "Collapse all", which folds every section in that sidebar that is on show
  and turns into "Expand all" once they are all folded.
- On a screen wide enough to have the sidebars beside the views, "Hide" in the same bar tucks that sidebar away
  as a strip at its edge of the screen, and the views take the room. Clicking the strip brings it back. Choosing
  a demonstration or a tour brings the results back by itself, because the explanation is in that sidebar.
  What is folded and what is tucked away are remembered on the device, and are not carried in links.
  What is folded is remembered in the browser's local storage.
- Switching tool with "Sun, stars, maps", "The horizon" or "Level flight" brings up that tool's demonstrations.
  "From space" has none yet.
- Everything that sets the moment on show is in the bar above the views, not in the settings. "Play" and the
  speed the time runs at are at the far end of the row from those three. Under them is a row with the date, the
  time of day as a slider, the time by the sun at the observer, and the jumps to sunrise, noon, sunset and now.
  They stay in sight with the settings folded, tucked away or scrolled off. With both sidebars tucked away, or
  on a very wide screen, it is all one row.
- On a phone "Play" ends the row that switches between the two pairs of views. Under it are the date, the four
  jumps as one short list, and the speed. The time of day has a row to itself.
- "Play" is green. The two rows of the menu at the top have a colour of their own, a muted indigo, to set them
  apart from the settings and the tools.
- "Start again from the beginning", and the name at the top, load the page afresh as a plain visit. Measurements
  that were saved are kept.
- A plain visit opens on the present moment, or on that day's noon if it is night at the observer.
- For someone who has asked their device for less motion, nothing glides and no scene starts moving by itself.

## Licence

Use it freely, for anything, with no credit needed. The one thing not allowed is redistributing the whole of
GlobeDart unchanged or nearly unchanged. The full terms are in `LICENSE`.

three.js and Astronomy Engine in `vendor/` are other people's work under the MIT licence. In `data/`, the map is
Natural Earth's, in the public domain. The star figures come from the SIMBAD database, and the background stars
from the Bright Star Catalogue (Hoffleit and Warren, 1991) through VizieR, both operated at CDS, Strasbourg,
France. Those keep their own terms. The sunlight records are NOAA's, a United States government agency, and are
in the public domain.

## Not built yet

A flat model drawn on a different map. "Any flat map" shows why no such map could fit, without needing one. More
ideas are in `docs/future.md`.
