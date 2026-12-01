# SlackLine API reference

SlackLine runs in the browser. The map and place features request public map and reference data directly from their providers. Trip plans, stay allocations, dates, and notes are stored in the browser.

## External services

| API or service | What SlackLine uses it for | Where it is implemented |
| --- | --- | --- |
| [OpenFreeMap Liberty](https://openfreemap.org/quick_start/) via `tiles.openfreemap.org/styles/liberty` | Default basemap style and OpenStreetMap-derived vector tiles. SlackLine adds dots to rendered city labels and uses those mapped cities for place cards and stop snapping. | [RouteMap.tsx](../src/RouteMap.tsx) in `RouteMap`, `paintMap`, `addCityDots`, and `cityNear`. |
| [MapTiler Cloud Maps API](https://docs.maptiler.com/cloud/api/maps/) via `api.maptiler.com/maps/streets-v2/style.json` | Optional Streets v2 basemap. Setting `VITE_MAPTILER_KEY` switches the basemap to MapTiler and bypasses the default style's custom hillshading and water shimmer. | [RouteMap.tsx](../src/RouteMap.tsx) in the map setup and load handler. |
| [Mapzen Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) via `s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png` | Public Terrarium elevation PNGs for hillshading on the default basemap. MapLibre renders them as a raster DEM with source tiles through zoom 12. `?nohill` disables the layer. The public bucket requires no AWS account or API key. | [RouteMap.tsx](../src/RouteMap.tsx) in `paintMap`, using the `relief` source and `relief-shade` layer. |
| [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) via `geocoding-api.open-meteo.com/v1/search` | English-language town and city lookup against GeoNames data. Results include coordinates, region, country, and population when available. The GeoNames URL in each result is a source link. | [places.ts](../src/places.ts) in `searchPlaces` and `searchDestinations`. Used by the departure and destination pickers in [Ticket.tsx](../src/Ticket.tsx) and the planner search in [Chrome.tsx](../src/Chrome.tsx). |
| [English Wikipedia Action API](https://www.mediawiki.org/wiki/API:Main_page) via `en.wikipedia.org/w/api.php` | Place search and nearby suggestions with coordinates and short descriptions. Nearby results use Wikipedia incoming-link rank as a popularity proxy. Opening a card can resolve a city to an article by name and location, then fetch a short introduction and a freely licensed thumbnail. The browser loads the returned image URL directly. | [places.ts](../src/places.ts) in `searchWikipedia`, `suggestPlaces`, `searchDestinations`, `findCityArticle`, and `loadPlacePreview`. The map and `PlaceCard` in [RouteMap.tsx](../src/RouteMap.tsx) consume the results. |
| [Wikidata Action API](https://www.wikidata.org/w/api.php?action=help&modules=wbgetentities) via `www.wikidata.org/w/api.php` | `wbgetentities` resolves an English Wikipedia article title to the corresponding English Wikivoyage guide, when the Wikidata item has that sitelink. | [travelGuide.ts](../src/travelGuide.ts) in `loadTravelGuide`, called from `PlaceCard` in [RouteMap.tsx](../src/RouteMap.tsx). |
| [English Wikivoyage Action API](https://www.mediawiki.org/wiki/API:Parsing_wikitext) via `en.wikivoyage.org/w/api.php` | `action=parse` fetches the linked guide's content and revision. The place card shows up to three short, attributed backpacker quotes about local transport, activities, cheap eats, or budget accommodation. | [travelGuide.ts](../src/travelGuide.ts) in `loadTravelGuide` and `readNotes`. Rendered by `PlaceCard` in [RouteMap.tsx](../src/RouteMap.tsx). |

## When requests run

- Opening the planner loads the selected basemap. Nearby Wikipedia suggestions are requested after the camera settles, starting at map zoom 4. The map shows up to ten suggestion overlays from the viewport results and bundled city list, alongside the basemap's own city symbols.
- Typing at least two characters triggers debounced search. The ticket combines [bundled cities](../src/cities.ts) with Open-Meteo results. Planner search queries Wikipedia and Open-Meteo in parallel.
- Opening a place card triggers the article preview and guide lookups. Nearby and geocoding results use a 30-minute in-memory cache. Article previews and guide lookups have separate in-memory caches. Moving the map, changing a query, or closing a card cancels the corresponding pending lookup.

## Client-side APIs

| API | Where and why |
| --- | --- |
| [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/API/) and WebGL | [RouteMap.tsx](../src/RouteMap.tsx) uses the bundled MapLibre library for map rendering, navigation, querying city features, and projecting geographic coordinates into the SVG overlay. |
| Fetch, `AbortController`, and `URLSearchParams` | [places.ts](../src/places.ts) and [travelGuide.ts](../src/travelGuide.ts) build and send API requests. The planner, ticket, and place card cancel requests when their inputs change. |
| SVG geometry, Canvas 2D, and Pointer Events | [RouteMap.tsx](../src/RouteMap.tsx) samples the SVG yarn path to find the closest leg, draws the city icon with Canvas 2D, and captures pointer drags to edit the route. [main.tsx](../src/main.tsx) uses pointer capture for draggable postcards and trip reordering. |
| Web Storage and Web Crypto | [main.tsx](../src/main.tsx) reads and writes the trip library through `localStorage` under `slackline.library.v1`. [model.ts](../src/model.ts) uses `crypto.randomUUID()` for trips, stops, and legs. |
| Browser dates and locale formatting | [model.ts](../src/model.ts) computes relative day ranges and formats calendar dates using the trip start date and UTC day offsets. |

Route distances are calculated locally as straight-line distances in [model.ts](../src/model.ts). Map and provider requests serve the display and place lookup features. Trip-budget calculations, notes, and saved trips run without an application backend.
