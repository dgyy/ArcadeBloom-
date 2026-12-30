// Themed selections, validated by scripts/validate-collections.js (ADR-0011).
// Each has slug, title, thesis, 5–12 game slugs, comparisons (one reason per
// game), synthesis, canonicalUrl, socialImage and addedDate. Games must pass
// the directory-content policy. No gameplay evidence records are required.
'use strict';
// Keep these selections separate from Eleventy's built-in collections object.
module.exports = [
    {
        slug: 'browser-racing-lines',
        category: 'racing-sports',
        title: 'Six Browser Racing Games That Change How You Corner',
        thesis: 'Where should you turn in when the road wraps around a planet, the tyres lose grip or your snow tube refuses to stop sliding?',
        games: ['formula-racer', 'apex-gp', 'tidebloom-rally', 'orbit-rally', 'the-slope', 'jozi-rush'],
        comparisons: [
            'Start on the Las Vegas Strip. Pick a braking point before the bend and see whether releasing the brake earlier helps you turn without locking the front wheels.',
            'Take the same bend in dry weather and in rain. Comparing those runs makes it easier to choose a starting tyre for a longer race with changeable weather.',
            'The fastest line can be the one that looks too wide. A detour to collect pearls early raises your top speed for the straights ahead.',
            'Watch the drift meter as you exit a corner. Release on blue and the slide pays for your next burst of speed. Try it again in low gravity.',
            'Let go of the steering a little before the gate. The tube keeps moving sideways, and hitting the gate gives you more speed to manage before the next one.',
            'A waving passenger changes the route mid-shift. A tight turn might win the fare, but a ticket could eat up the tip. Compare earnings at the end of each run.',
        ],
        synthesis: 'For a clean comparison, take two laps in Formula Racer and change only where you brake. Try Apex GP next if you want to see how rain alters that decision. Prefer to turn a slide into speed? Pick Tidebloom Rally for its pickups or Orbit Rally for its drift meter. The Slope and Jozi Rush take the idea off the circuit, with a choice between threading gates and chasing fares.',
        canonicalUrl: 'https://arcadebloom.com/collection/browser-racing-lines/',
        socialImage: '/og-image.png',
        addedDate: '2026-12-28',
    },
];
