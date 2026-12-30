#!/usr/bin/env node
// One-off: regenerate src/_data/games.js from scripts/js13k-games-merged.json,
// preserving the schema docstring header. Never restore retired imports.
'use strict';
const fs = require('fs');
const path = require('path');
const merged = require('./js13k-games-merged.json');
const { isImportedPlaceholder } = require('./lib/directory-policy');
if (merged.some(isImportedPlaceholder)) {
    throw new Error('The historical import contains retired placeholders. No catalogue changes written.');
}

const HEADER = `// =============================================================================
// ArcadeBloom game catalogue — outbound-link directory
// =============================================================================
// SCHEMA (per ADR-0001 + CONTEXT.md). Every entry MUST be filled completely.
//
//   id            number   stable, monotonic
//   slug          string   kebab-case, unique, matches /game/<slug>/
//   name          string   display title
//   category      string   one of site.categories[].slug (6 values)
//   tagline       string   one-line subtitle (<=80 chars)
//   about         string   concise sourced introduction (30+ words for indexing)
//   howToPlay     string   brief getting-started instructions (10+ words for indexing)
//   keyFeatures   string[] 3–6 bullets
//   screenshots   string[] 1–5 root-relative image paths (empty until content phase)
//   sourceName    string   author / project name (for attribution + CTA label)
//   sourceUrl     string   canonical outbound play URL (the ONLY play action)
//   licence       string   SPDX id | 'source-available' | 'proprietary'
//   tags          string[] 3–5 slugs from the controlled vocabulary (_data/tags.js)
//   addedDate     string   ISO date — when ArcadeBloom added it (drives /new/)
//   releaseDate   string   year or ISO date — when the game itself shipped
//   featured      boolean  editor pick (drives /featured/)
//   ai            object?  types: ['ai-designated'] alone, or disclosed types[] with note, sourceUrl, checkedDate
//   directoryStatus string? listed (default) | draft | unlisted
//
// REMOVED vs legacy schema: plays, rating, image, gameUrl (per ADR-0001).
//
// Published entries must contain a game-specific introduction and instructions.
// =============================================================================

`;

const body = 'module.exports = ' + JSON.stringify(merged, null, 4) + ';\n';
fs.writeFileSync(path.join(__dirname, '..', 'src', '_data', 'games.js'), HEADER + body);
console.log(`Wrote ${merged.length} entries to src/_data/games.js`);
