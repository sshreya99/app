# SOOR — सुर · Cinematic Wedding Invitation (PRD)

## Original problem statement
"PROJECT: SOOR — A Journey Written in the Stars, Carried by Melody." Build a complete, cinematic, highly interactive Indian luxury wedding invitation website for Rohan Shah & Surabhi Mishra (26 January 2027, Lucknow). The user's full brief covered: a sunset sky intro, a falling suitcase that unlocks, a 3D passport that opens with a "SOOR JOURNEY APPROVED" stamp, the California love story (SF / LA / San Jose meeting at San Jose Civic around 7:45 PM, "Surabhi, let's go."), a scroll-driven airplane flight across the site, India itinerary chapters (Vadodara with Laxmi Vilas Palace, Lucknow with Rumi Darwaza & Bara Imambara, the Wedding, Vadodara Reception, Rajahmundry on the Godavari), 7 collectible stamps, travel-style navigation, an RSVP boarding pass, original audio, reduced motion, mobile-first design, a mandated palette, and never inventing dates or venues.

User choices: event details stay as editable placeholders; RSVP is static for now (next phase); gentle original melody generated in the browser plus sound effects; AI-generated storybook illustrations based on the references.

## Architecture
- React (CRA + craco) + Tailwind, framer-motion (UI and reveals), GSAP ScrollTrigger and MotionPath (scroll scrubs), Lenis (smooth scrolling), and CSS 3D for the suitcase and passport. No backend use yet.
- Data: `src/data/wedding.js` holds all events, stamps, flights and map stops. Placeholder value: `TBA`.
- Audio: `src/lib/audio.js` uses the Web Audio API to play a tanpura drone, Bhupali santoor-like phrases and the sound effects.
- Flight: `components/flight/FlightLayer.jsx` builds one route down the whole page from `[data-wp]` markers. The plane follows where the route crosses the middle of the screen.
- Scenes: `src/scenes/*` use sticky stages scrubbed through the `useScrub` hook.
- Progress: stamps and the reduced-motion setting are saved in localStorage.
- Assets: `/public/assets/*.webp` are AI-generated illustrations, character cut-outs and the user's emblem and caricature.

## User personas
- Wedding guests, mostly on phones, who need dates, venues and RSVP fast.
- The couple and their families, who want a memorable, on-brand invitation.

## What's been implemented (2026-11-17)
- Loader. Intro: sky, falling suitcase with bounce and dust, buckles unlocking, 3D lid, light and petals, passport rising, cover opening by tap or swipe, stamp press with ink and particles, then the transition into the journey. Skip-intro and mute buttons.
- Hero with masked line reveal, a tilting 3D emblem arch and a city marquee.
- California: two city panels for Rohan and Surabhi, a scrubbed route map converging on San Jose, the first-meeting scene with characters walking in, and a montage where musical notes turn into the emblem.
- Four boarding interludes: split-flap board, announcement card, big plane on a MotionPath, parting clouds.
- Four destination reveals: the emblem window expands into the landmark (Lucknow glides through the arch into Bara Imambara), flowers bloom, a pattern draws itself and the stamp presses.
- Nine event scenes, each with its own effect, an unfolding invitation card and TBA placeholders. Wedding climax scene with the couple in wedding attire.
- Passport with page-turn flipping, the stamp collection and a "go to destination" action. Journey map, route transition when jumping between stops, dock navigation, calm (reduced-motion) mode, replay.
- Static RSVP boarding pass with check-in disabled. Closing scene with a musical flourish.

## Backlog
- P0: Real event details (date, time, venue, address, dress code, map links) in `wedding.js`.
- P1: Working RSVP (backend, validation, CONFIRMED stamp, plane, confetti), printable boarding pass, guest-specific invitations and guest counts.
- P1: Optional licensed music file; a better transparent version of the plane image.
- P2: React Three Fiber suitcase and passport, rigged or Lottie character animation, add to calendar, Hindi and Gujarati language toggle.

## Next tasks
- Collect the real event details, then build the RSVP backend.

## Update — Instant journey entry (Jul 2026)
- Root cause of the long blank screen after "Enter the Journey": the flight-route builder (`FlightLayer`) sampled the page-long SVG path with thousands of `getPointAtLength` calls, freezing the main thread while the journey mounted; on top of that the intro waited 1.4s and the journey faded in over 1.2s with delayed hero animations.
- Fixes: route samples now computed with plain bezier maths; `Journey` is pre-mounted (hidden, scroll-locked, Lenis stopped) behind the loader/intro and revealed with a 0.45s crossfade the moment the guest clicks Enter/Skip; hero entrance starts immediately; all illustrations are warmed in the background after the loader so later scenes do not wait on the network.
- Verified with browser automation: enter, skip, jump-to-itinerary, replay intro, scrolling.

## Backlog
- P0: RSVP boarding-pass backend (Phase 2)
- P1: Real dates/venues in `src/data/wedding.js`; audio autoplay/quality review
- P2: Couple's RSVP dashboard

## Update — Cutouts, new logo, copy cleanup (Jul 2026)
- Character cutouts (`groom_casual`, `couple_wedding`): removed baked-in checkerboard/white patches in gaps between arms/legs and smoothed the checker showing through the bride's veil. Assets are cache-busted via `?v=2` in `data/wedding.js`.
- New user-supplied cream round SOOR logo (extracted from an 1182px screenshot) replaces `soor_logo.webp` everywhere; hero shows it un-cropped; destination `logoFocus` points re-mapped.
- Closing emblem uses `.emblem-medallion.thin` (2px gold ring).
- Removed landmark names and the "Illustrated city landmark — not the event venue." line from destination titles; also dropped "by the Godavari"/"by the river" wording.
- Tested by testing agent: /app/test_reports/iteration_1.json (frontend 100%).

## Update — Real event details (Jul 2026)
- All "To be announced" placeholders replaced with real dates, times and venues in `src/data/wedding.js` (`VENUES`, `D`, `ev()` helper). Dress codes not supplied yet: the row is hidden until `dress: '...'` is added to an event.
- New chronological order: Lucknow bride side (22–23 Jan, B-226 Rajajipuram) -> Vadodara groom side (23 Jan, Embe Opulence) -> baraat flight -> Lucknow together (25 Jan Carnival, Ring & Sangeet; 26 Jan wedding card with Baarat/Varmala/Wedding schedule, The Centrum) -> Vadodara reception (30 Jan, Sahajanand) -> Rajahmundry reception (5 Feb, Surya Gardens).
- New 8th passport stamp `wedding` (section `baraat`); map route and passport pages updated; cards support a `schedule` list; Directions buttons open a Google Maps search for the venue.
- New illustrations: tilak, devi poojan, ganesh sthapana, ring & sangeet, baraat.
- Tested: /app/test_reports/iteration_2.json (frontend 100%).

## Backlog
- P0: RSVP boarding-pass backend
- P1: Dress codes per event; exact map pins for venues; audio autoplay/quality review
- P2: Couple's RSVP dashboard

## Update — Cinematic opening + journey modes (Jul 2026)
- Fix: wedding-scene medallion showed a blank gold disc (percentage padding resolved against the full-width parent). Now `.emblem-medallion.thin` (2px ring) with the logo visible.
- Welcome screen redesigned as a layered painted world (`components/cinematic/IntroWorld.jsx`): sky painting, cloud sprites, Laxmi Vilas Palace + Rumi Darwaza/Bara Imambara silhouettes, flowering branches, birds, petals, SMIL plane with gold flourish trail, animated logo reveal. Copy: "SOOR — सुर / Two hearts. One melody. / A journey across skies, cities, and forever." Button "Begin Our Journey". Assets: `public/assets/intro_*.webp` (`INTRO_IMG`, preloaded by the loader).
- Suitcase scene: palace terrace floor image, contact shadows, light pool, leather grain/sheen.
- Passport: "Enter the Journey" now turns the identity leaf to a new spread "Which Journey Brings You Here?" (`components/passport/JourneyChoice.jsx`; two-page spread on desktop, single tall sheet on phones). Picking stamps the card and opens the site.
- Journey modes `groom | bride | complete` (viewing preference only, never RSVP/invitation logic): `JOURNEY_MODES`, `isEventVisible`, `getJourney(mode)` in `data/wedding.js` are the single source for chapters, itinerary, flights (first flight departs SJC), map stops, stamps. State in `App.js` (`mode`, `setMode`, `journey`), persisted in localStorage `soor-journey` and `?journey=`.
- Switching: header pill (`JourneySwitch` in Dock.jsx) and the passport drawer's "Change journey" spread. `Journey.jsx` refreshes ScrollTrigger/Lenis and restores the viewed section + offset; `FlightLayer` re-measures (uses offsetHeight so the page shrinks).
- Map: one marker per city, route built from visible stops, ordered chapter chips. Stamp totals follow the mode (7 / 7 / 8).
- Skip intro with no saved mode leads to the selection; Replay keeps the mode. Links to a chapter hidden in the current mode switch to Complete.
- Tested: /app/test_reports/iteration_3.json (frontend 100%).

## Backlog
- P0: RSVP boarding-pass backend (kept separate from journey mode)
- P1: Dress codes per event; exact map pins; audio autoplay/quality review
- P2: Couple's RSVP dashboard; silence GSAP "target not found" warnings on hero mount

## Update — Master update (8 changes) (Dec 2026)
1. Automatic opening: one click (Begin Our Journey) -> Ganpati blessing (`phase 'bless'`) -> suitcase -> passport opens/stamps -> journey choice. Unlock/Enter buttons removed (`Intro.jsx begin()` timeline).
2. `scenes/BusScene.jsx` replaces the California map (`RoutesScene` deleted): scroll-scrubbed bus LA -> San José, Rohan waiting, 0-7h clock; leads into unchanged `FirstMeetingScene`.
3. Filtering: Vadodara Reception is groom+complete, Rajahmundry Reception bride+complete; Lunch is its own event. Totals 9 / 8 / 14. Flights derive from the previous visible chapter (`code` per destination). Hero marquee and header end-code follow the mode.
4. Fold/Unfold removed; address always visible; Directions kept (`EventScene.jsx`, overlays `Fx` removed).
5. Rajahmundry Reception: Friday, 5 February 2027, "12:00 PM followed by Lunch", Surya Gardens.
6. RSVP/Check-in section and dock shortcut removed (`RsvpScene` deleted).
7. `scenes/ClosingScene.jsx` rebuilt: royal garden, plane trail -> musical note, couple in wedding attire (equal height) meet under the arch, final message, FOREVER stamp, passport closes; timed sequence runs once (`data-step` 0-9), resets on Replay.
8. Event art: `/assets/events/<event-id>.webp` (text-free 4:5, edited from the user's posters), originals at `/assets/posters/<event-id>.webp` (+ 4 family/blessing posters and `wedding-varmala`, stored but not shown). Mapping is by event id in `art()` in `data/wedding.js`.
- Tested: /app/test_reports/iteration_4.json (one marquee leak found and fixed afterwards).

## Backlog
- P1: Dress codes; exact map pins; place for the family/blessings posters; poster viewer if wanted
- P2: Silence GSAP "target not found" warnings on hero mount; true walk-cycle animation for the finale couple

## Update — Frameless ceremony artwork (Dec 2026)
- 14 event illustrations now have per-scene irregular transparent edges baked into `/assets/events/<id>.webp?v=4` (sizes in `src/data/eventArt.js`); arch frames, shadows and wipe reveal removed in `EventScene.jsx`; haze behind + two sprigs in front with scroll parallax; emerge (fade/un-blur) reveal.
- Flight trail runs down the right edge in event sections (waypoints in `DestinationScene.jsx`, `WeddingScene.jsx`) and passes behind event articles (`z-[31]`).
- Calm: the opening now plays in full with Calm on (`Intro.jsx`, `App.js`). Still pending from the approved Calm plan: bus, flight, city reveals and finale still freeze in Calm; Calm still auto-enables from device settings; no toast.
- Tested: /app/test_reports/iteration_5.json (100%).

## Backlog
- P1: Finish Calm plan (see above); ChatGPT wedding guide (llm skill loaded, questions unanswered); dress codes
- P2: Scene-specific foreground details; family/blessings posters section
