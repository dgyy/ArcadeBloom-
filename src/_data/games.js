// =============================================================================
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

module.exports = [
    {
        "id": 2,
        "slug": "proxx",
        "name": "PROXX",
        "category": "puzzle",
        "tagline": "A slick, neon reimagining of minesweeper for the modern web.",
        "about": "PROXX is what minesweeper becomes when a modern web team takes it seriously. The core loop is familiar: reveal tiles, read the numbers, mark the danger, clear the rest. What sets PROXX apart is the execution. The board is a clean dark-neon grid, every reveal animates, long-presses flag mines on touch, and haptic feedback fires on supported devices so you feel a wrong guess before you see it.\n\nBeyond the surface, PROXX is also a technical showpiece — it was built by the Google Chrome team as a demonstration of how smooth a web app can feel when it is built properly. Five grid sizes from a quick 5×5 warmup to a punishing 40×40, three difficulty presets, and full offline play once it has cached. It is the rare reimagining that respects the original design while removing every papercut. Free, no account, no ads cluttering the board, works identically on phone and desktop.",
        "howToPlay": "Click or tap a tile to reveal it. A number tells you how many of its eight neighbors are mines. Long-press (or right-click) to flag a tile you believe is a mine. Clear every non-mine tile to win; hit a mine and you lose.\n\nStrategy: start from the middle of the board — corner and edge tiles have fewer neighbors and give weaker information. When a number equals its count of unrevealed neighbors, all of those neighbors are mines: flag them. When a number equals its count of flagged neighbors, every other neighbor is safe: chord-click the number to clear them all at once. Use the largest grid size only when you have time to think.",
        "keyFeatures": [
            "Five grid sizes (5×5 up to 40×40) and three difficulty presets",
            "Offline-capable — play without a connection after first load",
            "Haptic feedback and animations on supported devices",
            "Built by the Chrome team as a web performance showcase"
        ],
        "screenshots": [],
        "sourceName": "PROXX",
        "sourceUrl": "https://proxx.app/",
        "licence": "Apache-2.0",
        "licenceStatus": "osi-approved",
        "sourceKey": "url:proxx.app/",
        "tags": [
            "minimal",
            "brain-burner",
            "classic",
            "match-3"
        ],
        "addedDate": "2026-07-01",
        "releaseDate": "2020",
        "featured": true
    },
    {
        "id": 3,
        "slug": "2048",
        "name": "2048",
        "category": "puzzle",
        "tagline": "Slide and merge numbered tiles to reach the elusive 2048 tile.",
        "about": "2048 is the sliding-tile puzzle that became an unlikely global obsession. You play on a 4×4 grid. Every move slides all tiles in one direction; two tiles of the same number merge into their sum when they collide. A new 2 or 4 spawns after each move. The goal stated in the title is to reach the 2048 tile, but the real goal is how far past it you can push.\n\nThe design is a masterclass in emergent depth from trivial rules. There is exactly one decision per turn — which direction to slide — yet the strategic space is enormous because every move shifts the entire board. The dominant strategy (keep your largest tile pinned in a corner) is easy to describe and hard to execute under pressure, which is why the game keeps pulling you back. Open-source, freely hosted by the original author, and the template for an entire genre of merging variants that followed.",
        "howToPlay": "Use the arrow keys (or swipe on touch) to slide all tiles in that direction. When two tiles of equal value collide, they merge into one tile worth their sum. After every move, a new 2 (90% chance) or 4 (10% chance) appears in a random empty cell. The game ends when no moves are possible.\n\nStrategy: pick one corner — usually bottom-right — and keep your highest tile there permanently. Build a descending chain along the bottom row so merges always feed toward your anchor. Never make a move that forces your anchor tile out of the corner. After reaching 2048, keep going; the real scoreboard is how high a tile you can build before the grid locks.",
        "keyFeatures": [
            "Emergent depth from a single slide mechanic",
            "Touch and keyboard play, identical on every device",
            "Open-source — the original that launched a genre",
            "Endless past the titular 2048 tile"
        ],
        "screenshots": [],
        "sourceName": "2048",
        "sourceUrl": "https://play2048.co/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "url:play2048.co/",
        "tags": [
            "minimal",
            "quick-fix",
            "classic",
            "open-source",
            "match-3"
        ],
        "addedDate": "2026-07-01",
        "releaseDate": "2014",
        "featured": true
    },
    {
        "id": 4,
        "slug": "hexgl",
        "name": "HexGL",
        "category": "racing-sports",
        "tagline": "A WebGL future-racer that proved the browser could do 3D.",
        "about": "HexGL is a futuristic racing game built entirely in WebGL, and at the time of its release it was a headline answer to the question \"can a browser really do 3D?\". You pilot a hover-craft through a neon canyon at absurd speed, banking through gates and scraping the walls when you misjudge a turn. It wears its WipEout inspiration on its sleeve and does not apologize for it.\n\nWhat makes HexGL worth playing today is not just nostalgia for the early-WebGL era — it still moves. The sense of speed, the bloom on the track edges, the audio that swells as you boost, all hold up. It is also a genuinely open project: the full source lives on GitHub, which makes it a favorite starting point for anyone learning real-time web graphics. Short, flashy, free, and a useful reference for what the platform can do when pushed.",
        "howToPlay": "Use the arrow keys or WASD to steer. Up accelerates, left and right steer, down brakes. Space activates your boost once charged. The track is a series of gates — pass through them to stay on course and maintain your speed bonus.\n\nStrategy: do not oversteer. The craft carries momentum, so small smooth inputs beat large corrections. Save your boost for the long straights where it has room to compound, not the corners. Brake early into tight turns rather than mid-corner — you lose less speed. Completing a clean lap is faster than a risky one.",
        "keyFeatures": [
            "Full WebGL future-racer running natively in the browser",
            "WipEout-inspired neon aesthetic at full frame rate",
            "Open-source — popular WebGL learning reference",
            "Boost mechanic rewards clean racing lines"
        ],
        "screenshots": [],
        "sourceName": "HexGL",
        "sourceUrl": "https://hexgl.bkcore.com/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "url:hexgl.bkcore.com/",
        "tags": [
            "racing",
            "retro",
            "open-source",
            "skill-based",
            "classic"
        ],
        "addedDate": "2026-07-01",
        "releaseDate": "2012",
        "featured": false
    },
    {
        "id": 6,
        "slug": "adarkroom",
        "name": "A Dark Room",
        "category": "simulation",
        "tagline": "A minimalist text adventure that hides an entire incremental empire.",
        "about": "A Dark Room opens with nothing: a cold room, a dying fire, and the single word \"stoke\". From that seed grows one of the most admired incremental games ever made. What starts as survival — keeping a fire lit, gathering wood — unfolds layer by layer into resource management, village building, exploration, and eventually a phase that few players see coming and fewer will spoil. The joy is in the unfolding.\n\nThe writing is restrained on purpose. Every line is short, every action a single verb. That minimalism is the trick: it lets your imagination fill the world, and it makes each new system feel like a genuine discovery rather than a tutorialized feature. The game is short enough to finish in a weekend but sticky enough to eat the whole weekend. Open-source and freely hosted by the original author, A Dark Room is the canonical example of how much depth a browser tab can hide behind a few words.",
        "howToPlay": "Click the actions that appear on screen — early on, just \"stoke fire\" and \"gather wood\". New actions unlock as your situation changes; you do not need to plan, only respond. The interface will introduce new resources, buildings and eventually maps as they become relevant.\n\nStrategy: avoid guides on a first playthrough — the unfolding is the game. Keep the fire lit. When you can gather wood, do it constantly. Let idle mechanics work: close the tab and come back to find resources accumulated. The mid-game shift is intentional; lean into whatever the game offers next rather than resisting it.",
        "keyFeatures": [
            "Minimalist text interface that unfolds into a deep incremental game",
            "Multiple phases — survival evolves into something unexpected",
            "Idle mechanics that reward returning",
            "Open-source, freely hosted by the original author"
        ],
        "screenshots": [],
        "sourceName": "A Dark Room",
        "sourceUrl": "https://adarkroom.doublespeakgames.com/",
        "licence": "proprietary",
        "licenceStatus": "proprietary",
        "sourceKey": "url:adarkroom.doublespeakgames.com/",
        "tags": [
            "idle",
            "text-based",
            "minimal",
            "story-rich",
            "brain-burner"
        ],
        "addedDate": "2026-07-01",
        "releaseDate": "2013",
        "featured": false
    },
    {
        "id": 8,
        "slug": "ashes-of-ulthar",
        "name": "Ashes of Ulthar",
        "category": "arcade",
        "tagline": "A 2025 js13kGames entry by Elliot Nelson — under 13KB of pure craft.",
        "about": "Play with your keyboard and race against the clock in this eerie pixel-art resource simulation game. js13k-2025-ashes-of-ulthar (See changelog below for more information on changes, bug fixes, etc.) Unguided and seeking, you find yourself drawn to the village of Ulthar. Your sudden presence is a reminder of the incident with their cats decades ago, but your influence soon drowns out the villagers' alarm. \n\nAshes of Ulthar was submitted to the js13kGames 2025 competition by Elliot Nelson. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. As otherworldly ashes fall from the sky, you begin preparations.",
        "howToPlay": "Play with your keyboard and race against the clock in this eerie pixel-art resource simulation game.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2025",
            "Author: Elliot Nelson",
            "Competition-recognised entry"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2025/games/ashes-of-ulthar",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2025:ashes-of-ulthar",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2025",
        "featured": false
    },
    {
        "id": 14,
        "slug": "nyx-felis-and-lampyris",
        "name": "Nyx Felis and Lampyris",
        "category": "arcade",
        "tagline": "A 2025 js13kGames entry by Afton Gauntlett — under 13KB of pure craft.",
        "about": "✨ Nyx Felis and Lampyris ✨ You are Lampyris, guide of fireflies in the eternal night. Move through the darkness to collect fireflies and deliver them to Nyx Felis in the Sky to sustain the night. Technical Details MIT License - see LICENSE for details. \n\nNyx Felis and Lampyris was submitted to the js13kGames 2025 competition by Afton Gauntlett. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk.",
        "howToPlay": "Move through the darkness to collect fireflies and deliver them to Nyx Felis in the Sky to sustain the night.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2025",
            "Author: Afton Gauntlett",
            "Competition-recognised entry"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2025/games/nyx-felis-and-lampyris",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2025:nyx-felis-and-lampyris",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2025",
        "featured": false
    },
    {
        "id": 17,
        "slug": "cry-in-the-13th",
        "name": "Cry in The 13th",
        "category": "arcade",
        "tagline": "Pick a hiding spot before a killer finds your campsite.",
        "about": "A camping trip on the thirteenth turns into a game of hide-and-seek in Diego Soria Rios’s Cry in The 13th. You can see where you want to hide, but your camper still has to walk there. A distant spot costs precious time.",
        "howToPlay": "Click to start, then click a destination on the map. Wait for your camper to finish moving before choosing another spot. Try a short route first.",
        "keyFeatures": [
            "Point-and-click movement",
            "A campsite on the thirteenth",
            "A limited window to hide"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/cry-in-the-13th",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2024:cry-in-the-13th",
        "tags": [
            "13kb",
            "survival",
            "timing",
            "quick-fix"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 18,
        "slug": "the-13th-door",
        "name": "The 13th Door",
        "category": "arcade",
        "tagline": "A 2024 js13kGames entry by Lance Ewing — under 13KB of pure craft.",
        "about": "\"The 13th Door\" is a point and click animated adventure game written for the 2024 js13kGames contest. You can also use the items in your inventory by clicking on them and then clicking on the thing you want to use it on. You control Pip, who has Triskaidekaphobia, the fear of the number 13. \n\nThe 13th Door was submitted to the js13kGames 2024 competition by Lance Ewing. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. His doctor has recommended a session within the \"Exposure Therapy\" escape room as a way to cure his fear.",
        "howToPlay": "\"The 13th Door\" is a point and click animated adventure game written for the 2024 js13kGames contest. You control Pip, who has Triskaidekaphobia, the fear of the number 13. Control Pip by using the Walk to, Look at, Pick up, Use and Push icons at the bottom of the screen.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2024",
            "Author: Lance Ewing",
            "Competition-recognised entry"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/the-13th-door",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2024:the-13th-door",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 22,
        "slug": "age-of-the-demigods",
        "name": "Age of The Demigods",
        "category": "arcade",
        "tagline": "Play Hercules in the 13th century — an RPG that fits stats, combat and story into 13KB.",
        "about": "Age of the Demigods is a role-playing game submitted to js13kGames 2023 (theme: \"13th Century\"). You play as Hercules facing a challenge, with the game set in the 13th century — a deliberate fusion of classical mythology and medieval history that gives the entry a distinctive flavor compared to the historically-grounded or pure-fantasy entries typical of the theme.\n\nAs an RPG in 13 kilobytes, the game faces the steepest compression challenge of any genre: RPGs rely on text, stats, multiple systems, and progression depth, all of which consume bytes aggressively. The developer notes that the source main.js is \"HUGE\" before heavy compression, optimization, and maximum-level ZIP — a candid look at the gap between development source and shipped product in the jam format.\n\nAge of the Demigods earned top recognition in the 2023 competition. For players interested in how much RPG depth can survive the 13KB constraint, it is a compelling case study — and the Hercules-in-the-13th-century premise gives it narrative hooks that pure-mechanics jam entries lack.",
        "howToPlay": "Move Hercules with WASD or the arrow keys. On a touchscreen, enable touch controls when the game prompts you.",
        "keyFeatures": [
            "RPG starring Hercules, set in the 13th century (mythology meets history)",
            "Fits RPG systems — stats, combat, progression — into 13 kilobytes",
            "Heavy compression pipeline (source is \"HUGE\" pre-optimization)",
            "Top recognition in js13k 2023"
        ],
        "screenshots": [
            "/screenshots/age-of-the-demigods.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/age-of-the-demigods",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2023:age-of-the-demigods",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": true
    },
    {
        "id": 23,
        "slug": "13c-defense",
        "name": "13C Defense",
        "category": "strategy",
        "tagline": "A 13KB tower defense against the Mongol army — defend the gate, pick your upgrades.",
        "about": "13C Defense is a tower-defense game built for the js13kGames 2023 competition, whose theme was the 13th Century. The developer drew on real medieval history for the setting: you defend a gate against waves of Mongol army units advancing along a fixed path, inspired by battles like the historical Battle of Cheoin.\n\nAs a defense game, the loop is familiar — enemies march toward your gate and you must eliminate them before they breach it. What makes 13C Defense notable is how much it fits inside the brutal 13-kilobyte constraint: sprite art created in Aseprite, procedural sound effects generated with jsfxr, and a leveling system that lets you pick from abilities using the number keys. The pixel-art Mongol units and the period-appropriate setting give it more personality than the typical jam defense entry.\n\nIt earned top-tier recognition in the 2023 competition. For fans of the tower-defense genre, it is a compact, honest take on the format — no filler, no bloat, just a tight defense loop with a historical skin that actually means something.",
        "howToPlay": "Move your defender with the arrow keys. Enemies (Mongol units) advance along a set path toward your gate — eliminate them before they reach it.\n\nWhen you level up, you can choose from abilities offered on screen by pressing the number keys 1, 2, or 3. Pick abilities that counter the incoming wave type: area damage for clustered enemies, single-target burst for tough units, or economy boosts if you are falling behind.\n\nStrategy: do not chase enemies along the full path. Position near the gate where all converging lanes meet, so every shot has a target. Save your strongest ability charges for the later waves when the unit density spikes.",
        "keyFeatures": [
            "Tower defense set in the 13th-century Mongol invasions",
            "Historical inspiration from the Battle of Cheoin",
            "Level-up ability system (pick from 3 upgrades per level)",
            "Pixel art in Aseprite + procedural jsfxr sound — all under 13KB"
        ],
        "screenshots": [
            "/screenshots/13c-defense.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/13c-defense",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2023:13c-defense",
        "tags": [
            "13kb",
            "classic",
            "turn-based",
            "experimental"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": true
    },
    {
        "id": 30,
        "slug": "escape-from-death-hole",
        "name": "Escape from Death Hole",
        "category": "arcade",
        "tagline": "Fall into a medieval catacomb, find the keys, escape — and don't let the un-DEATH catch you.",
        "about": "Escape from Death Hole is a dungeon-crawler submitted to js13kGames 2022, themed \"Death.\" The setup gives the death theme a narrative spine: the player falls down a sewer into the dark catacombs beneath a rich medieval city, where an underground accident has trapped tourists. To make matters worse, the catacombs are infested with the un-DEATH — and if they catch you, you transform into one of them.\n\nThe game spans ten levels, each requiring you to find a key to unlock the mechanism that lets you progress deeper toward the exit. This key-hunt structure gives every level a clear objective and turns exploration into purposeful navigation rather than wandering. The transformation mechanic — getting caught by the un-DEATH turns you into an enemy — adds genuine tension to movement; you are not just avoiding damage, you are avoiding conversion.\n\nIt earned top recognition in the 2022 competition among 167 entries. For players who enjoy atmospheric dungeon escape games with a stealth-survival edge, Escape from Death Hole is a compact, focused take on the format.",
        "howToPlay": "Press Enter to begin or retry. Move with WASD or the arrow keys, find the key on each floor and click to interact. Avoid the undead on the way to the exit.",
        "keyFeatures": [
            "Ten-level dungeon escape with key-hunt progression",
            "Transformation mechanic — caught by un-DEATH = you become one",
            "Atmospheric medieval catacomb setting (js13k 2022 \"Death\" theme)",
            "Top recognition among 167 entries"
        ],
        "screenshots": [
            "/screenshots/escape-from-death-hole.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/escape-from-death-hole",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2022:escape-from-death-hole",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": true
    },
    {
        "id": 31,
        "slug": "van-helsing",
        "name": "Van Helsing",
        "category": "arcade",
        "tagline": "Hunt creatures of the night as Van Helsing — a 13KB action game themed around Death.",
        "about": "Van Helsing is an action game built for js13kGames 2022, whose theme was \"Death.\" You play the legendary monster hunter facing down creatures of the night, and the death theme is woven into both the narrative and the mechanics rather than slapped on as a label.\n\nAs a compact action title, Van Helsing distills the monster-hunting fantasy into a tight browser experience. The 13-kilobyte constraint means every mechanic has to earn its bytes — there is no room for filler tutorials or decorative systems. What you get is pure combat: the core loop of identifying threats, positioning, and striking at the right moment.\n\nThe game earned top recognition in the 2022 competition, a year with 167 entries. For players who enjoy action games with a gothic horror flavor, Van Helsing offers a focused, no-fat experience that respects both your time and the genre's roots.",
        "howToPlay": "Walk with W and S and turn with A and D. Hold Shift while turning to sidestep. Aim with the mouse and click to fire. Collect arrows and food as you explore the castle.",
        "keyFeatures": [
            "Monster-hunting action game themed around Death (js13k 2022)",
            "Compact combat loop — every mechanic earns its bytes",
            "Gothic horror aesthetic in under 13 kilobytes",
            "Top-tier competition recognition among 167 entries"
        ],
        "screenshots": [
            "/screenshots/van-helsing.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/van-helsing",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2022:van-helsing",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": true
    },
    {
        "id": 32,
        "slug": "capturing-souls-on-the-river-of-the-dead",
        "name": "Capturing Souls on the River of The Dead",
        "category": "arcade",
        "tagline": "Row the River of the Dead, capture souls with paddle or grabber — manage your soul power.",
        "about": "Capturing Souls on the River of The Dead is a game built for js13kGames 2022 (theme: \"Death\") with a premise as specific as its title: your job is to capture souls floating on the River of the Dead, and you are rewarded for each one. The developer describes it as \"not completely finished but good enough\" — a candid admission that speaks to the jam's time pressure, yet it still earned top recognition in the competition.\n\nThe game offers two tools for soul-capturing: a paddle (click and drag to row the boat) and a grabber (click to take a ghost). You switch tools with right-click or spacebar. This tool-switching adds a layer of tactical choice — some souls are easier to reach by rowing into position, others by grabbing directly. The soul-power economy (white ghosts give energy, colored ghosts behave differently) means you are managing a resource, not just collecting.\n\nFor players who enjoy atmospheric games with a unique mechanic, the River of the Dead setting and the paddle/grabber tool system make this a distinctive jam entry worth trying.",
        "howToPlay": "Capturing Souls on the River of the Dead offers two capture tools:\n\n• Paddle: click and drag to row the boat across the river\n• Grabber: click to take a ghost directly\n• Right-click or Spacebar: switch between tools\n\nWhite ghosts give you \"soul power\" energy; colored ghosts behave differently (consult in-game for specifics). Manage your soul power as a resource — you need it to sustain your capture operations.\n\nStrategy: choose your tool based on the soul's position. Souls near the boat are faster to grab; souls across the river require rowing, which costs time. Prioritize white ghosts for energy sustain, and switch tools fluidly rather than committing to one approach.",
        "keyFeatures": [
            "Two-tool soul-capture system (paddle + grabber)",
            "Soul-power resource economy (white vs colored ghosts)",
            "Atmospheric River of the Dead setting (js13k 2022 Death theme)",
            "Top recognition despite developer calling it \"not completely finished\""
        ],
        "screenshots": [
            "/screenshots/capturing-souls-on-the-river-of-the-dead.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/capturing-souls-on-the-river-of-the-dead",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2022:capturing-souls-on-the-river-of-the-dead",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": false
    },
    {
        "id": 35,
        "slug": "wasteworld",
        "name": "WasteWorld",
        "category": "arcade",
        "tagline": "Gather supplies with friends to restore a wasteland.",
        "about": "Olivér Sepsik gives your group a shared goal in WasteWorld. To get the World Filtration System running, you’ll need to explore the landscape, gather resources and decide which supplies to spend on crafting along the way.",
        "howToPlay": "Collect materials as you explore. Press E to open your inventory and compare your supplies with the crafting recipes. Press F to toggle your mask.",
        "keyFeatures": [
            "A shared filtration project",
            "Crafting with scavenged materials",
            "A mask you can put on or take off"
        ],
        "screenshots": [
            "/screenshots/wasteworld.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/wasteworld",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2022:wasteworld",
        "tags": [
            "13kb",
            "sandbox",
            "multiplayer"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": false
    },
    {
        "id": 38,
        "slug": "galaxy-raid",
        "name": "Galaxy Raid",
        "category": "action",
        "tagline": "A 13KB space shooter with mouse, touch, gamepad AND keyboard support — dodge, bomb, survive.",
        "about": "Galaxy Raid is a space shooter submitted to js13kGames 2021. You pilot a ship through enemy-filled space, dodging fire and launching bombs — a classic vertical-scrolling shooter distilled into 13 kilobytes of pure arcade tension.\n\nWhat sets Galaxy Raid apart is its input flexibility. Most browser games commit to either keyboard or mouse; Galaxy Raid supports four control schemes — mouse, touch, gamepad, and keyboard — making it equally playable on a phone, a laptop, or with a controller. The gamepad support with analog sticks is a rare touch in a jam entry and shows real craft.\n\nThe bomb mechanic adds a layer of resource management on top of the dodging: you have a limited supply of screen-clearing bombs, and deciding when to spend them versus when to trust your dodging is the core strategic tension. It earned top recognition in the 2021 competition, a year with 227 entries — a strong showing for a crowded field.",
        "howToPlay": "Galaxy Raid supports four control schemes — pick whichever feels natural:\n\n• Mouse: the ship follows your cursor; click to launch a bomb.\n• Touch: drag your finger to move; tap with a second finger to bomb.\n• Gamepad: use either analog stick or the D-pad to move; press A, B, X, or Y to launch a bomb.\n• Keyboard: arrow keys or WASD/QZSD to move; Space or Enter to bomb.\n\nStrategy: bombs are limited, so save them for moments when the screen is too dense to dodge through — bullet patterns that box you in, or clustered enemy formations. Trust your dodging for everything else. Keep moving; a stationary ship in a shooter is a dead ship.",
        "keyFeatures": [
            "Space shooter with four input methods (mouse, touch, gamepad, keyboard)",
            "Rare analog-stick gamepad support for a browser jam entry",
            "Bomb resource management adds strategic depth",
            "Top recognition in js13k 2021 (227 entries)"
        ],
        "screenshots": [
            "/screenshots/galaxy-raid.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/galaxy-raid",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:galaxy-raid",
        "tags": [
            "13kb",
            "classic",
            "skill-based",
            "experimental",
            "shooter"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 39,
        "slug": "shadow-of-the-keening-star",
        "name": "Shadow of the Keening Star",
        "category": "arcade",
        "tagline": "A text adventure mystery — find your missing uncle, pull the threads of space and time.",
        "about": "Shadow of the Keening Star is a retro text-based puzzle adventure game, submitted to js13kGames 2021 (theme: \"Space\"). The premise is atmospheric and specific: you have been led to an abandoned New England house by a mysterious letter, searching for your missing uncle — and the mystery expands until you are pulling on \"the very threads of space and time itself.\" It is a text-adventure structure with cosmic horror undertones, a genre combination that stands out sharply among the action-heavy jam field.\n\nThe text-based format is a deliberate design choice that lets the 13-kilobyte budget go toward narrative depth and puzzle complexity rather than graphics. Arrow-key exploration and interaction keeps the interface minimal, and pressing H in-game surfaces help — a small but important usability touch in a genre notorious for opaque inputs.\n\nFor players who enjoy narrative puzzle adventures in the tradition of classic text games, Shadow of the Keening Star offers a complete mystery in a compact package. It earned top recognition in the 2021 competition, a strong showing for a text entry in a field dominated by arcade action.",
        "howToPlay": "Shadow of the Keening Star is controlled entirely with the keyboard:\n\n• Arrow keys to explore and interact\n• Press H in-game for help and additional commands\n\nAs a text-based puzzle adventure, progress comes from examining your surroundings, collecting clues, and piecing together the mystery of your missing uncle. Read descriptions carefully — text adventures hide critical details in prose that action games would show visually.\n\nStrategy: explore every room thoroughly before moving on. Take notes on what you find; the mystery unfolds across the whole game, and early clues connect to late-game puzzles. If stuck, press H for help rather than guessing randomly.",
        "keyFeatures": [
            "Retro text-based puzzle adventure with cosmic horror undertones",
            "Narrative mystery: find your missing uncle, unravel space-time threads",
            "Atmospheric New England house setting",
            "Top recognition in js13k 2021 — a text entry among action games"
        ],
        "screenshots": [
            "/screenshots/shadow-of-the-keening-star.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/shadow-of-the-keening-star",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:shadow-of-the-keening-star",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 40,
        "slug": "space-janitor",
        "name": "Space Janitor",
        "category": "arcade",
        "tagline": "Not a space marine — the person who cleans up the mess. A 13KB game with real personality.",
        "about": "Space Janitor is a game built for the js13kGames competition — and the title tells you exactly what tone to expect. Rather than casting you as a space marine or a heroic pilot, it puts you in the boots of the person who has to clean up the mess. It is a refreshing subversion of the space-game formula, and that comedic premise gives the game a personality that pure-action jam entries often lack.\n\nThe 13-kilobyte constraint forces the same discipline every js13k entry faces: no room for bloated systems, decorative assets, or hand-holding tutorials. What survives the compression budget is the core mechanic and the charm. The source code is fully open on GitHub, which makes it a useful reference for anyone studying how to build a complete game experience inside the size limit.\n\nIt earned top-tier recognition in its competition year. If you enjoy games that lead with character and concept over raw spectacle, Space Janitor is the kind of jam entry worth your fifteen minutes — small, self-aware, and built around a single good idea executed honestly.",
        "howToPlay": "Steer with Left and Right, accelerate with Up and hold A while accelerating for a boost. Collect debris while avoiding asteroids and black holes. Press P to pause.",
        "keyFeatures": [
            "Comedic space-janitor premise subverts the usual space-game hero fantasy",
            "Complete game experience in under 13 kilobytes",
            "Open-source — full code available on GitHub as a learning reference",
            "Top-tier js13k competition recognition"
        ],
        "screenshots": [
            "/screenshots/space-janitor.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/space-janitor",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "js13k:2021:space-janitor",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 41,
        "slug": "invasion-from-jupiter-in-space",
        "name": "Invasion from Jupiter in Space",
        "category": "arcade",
        "tagline": "Defend Earth, then counter-attack Jupiter — a 6-level side-scroller with big bosses.",
        "about": "Invasion from Jupiter is a side-scrolling shooter submitted to js13kGames 2021. The premise is pure arcade pulp: unusual sightings in the sky above Earth turn out to be invaders from Jupiter, and you assemble as a top pilot to defend the planet and launch a counter-attack on Jupiter itself.\n\nThe game spans six levels — Earth, space, a first boss, Jupiter, space again, and a final boss — giving it a structured campaign arc that many jam entries lack. The developer openly notes the difficulty is set quite high, which is both a honesty signal and a warning: this is a shooter that respects the genre's roots and expects you to earn your progress. The side-scrolling format with enormous end-of-level bosses is a deliberate homage to classic arcade shooters, and fitting that vision into 13 kilobytes is the real feat.\n\nIt earned top recognition in the 2021 competition. For fans of hard side-scrollers with boss rhythms, Invasion from Jupiter delivers a complete, no-hand-holding experience.",
        "howToPlay": "Invasion from Jupiter uses keyboard controls:\n\n• WASD or Arrow keys to move\n• K to fire your weapon\n• L to use the tractor beam\n\nThe tractor beam is your secondary tool — use it to grab pickups or manipulate objects that pure firepower cannot reach. The six levels follow a pattern of survival stages punctuated by boss encounters; learn each boss's attack pattern before pushing for damage.\n\nStrategy: the difficulty is intentionally high. Do not rush — clear screens methodically and conserve your tractor beam for moments when you are overwhelmed. Boss fights reward patience: observe the pattern, find the safe zones, and strike during recovery windows.",
        "keyFeatures": [
            "Six-level side-scrolling shooter campaign with two boss fights",
            "Tractor beam mechanic adds depth beyond pure shooting",
            "Classic arcade homage with intentionally high difficulty",
            "Top recognition in js13k 2021"
        ],
        "screenshots": [
            "/screenshots/invasion-from-jupiter-in-space.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/invasion-from-jupiter-in-space",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:invasion-from-jupiter-in-space",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 45,
        "slug": "floating",
        "name": "Floating",
        "category": "arcade",
        "tagline": "Keep a satellite afloat with a single key or a touch.",
        "about": "In Ayoade David’s Floating, the same input takes care of every rise. The tricky part is knowing when to let go. Watch the satellite’s power as you fly and compare your score with your best run.",
        "howToPlay": "Hold a letter key on a keyboard or touch and hold the screen on mobile to float. Release to stop lifting, then try shorter presses for smaller adjustments.",
        "keyFeatures": [
            "Single-key flight",
            "Touch controls on mobile",
            "Satellite power and high score displays"
        ],
        "screenshots": [
            "/screenshots/floating.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/floating",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:floating",
        "tags": [
            "13kb",
            "timing",
            "minimal",
            "skill-based"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 46,
        "slug": "the-last-space-bender",
        "name": "The Last Space Bender",
        "category": "arcade",
        "tagline": "Bend space itself — a first-time jam entry inspired by force-wielding RPG classes.",
        "about": "The Last Space Bender is the developer's first entry into js13kGames, submitted for the 2021 competition whose theme was \"Space.\" Rather than reading the theme literally — a space shooter, outer space — the creator drew inspiration from the character class \"Force User\" in Dragon Nest, who manipulates forces, explosions, and space itself. The result is a game that plays with the theme conceptually rather than decoratively.\n\nWhat makes this entry worth noting is the ambition: a first-time jam participant attempting a force-manipulation mechanic inside 13 kilobytes. The constraint forces every effect to be earned through code craft rather than asset budget. For players interested in how a novice interprets the jam format — and how much personality a first entry can carry when the developer has a clear creative reference point — The Last Space Bender is a candid look at learning in public.\n\nIt earned top-tier recognition in the 2021 competition alongside 227 other entries.",
        "howToPlay": "Move with WASD, point the mouse toward your target and press Space to shoot.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: R3nceee",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/the-last-space-bender.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/the-last-space-bender",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:the-last-space-bender",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 48,
        "slug": "rocket-cargo",
        "name": "Rocket Cargo",
        "category": "action",
        "tagline": "Deliver orders by rocket — refuel, thrust, dodge air traffic. Inspired by SpaceX Starhopper.",
        "about": "Rocket Cargo is an order-delivery game where you pilot a rocket — explicitly inspired by SpaceX's Starhopper prototype for Mars. The premise ties the gameplay to real-world space engineering: you are not dogfighting or exploring, you are running a delivery operation, managing fuel and air traffic to complete missions.\n\nThe mechanics are physics-driven: you refuel at a fuel pump, thrust upward, steer with lateral controls mid-flight, and can activate a Flight Termination System (FTS) if you run out of fuel — a real aerospace safety concept repurposed as a game mechanic. Each completed mission increases the air traffic difficulty, turning what starts as a gentle delivery loop into an increasingly crowded airspace management challenge.\n\nThe SpaceX inspiration gives Rocket Cargo a distinct identity among jam entries. Rather than generic sci-fi, it leans into the specifics of real rocket operations. It earned top recognition in its js13k competition year, and for players who enjoy physics-flight games with a logistics layer, it is a focused, themed experience.",
        "howToPlay": "Rocket Cargo controls:\n\n• F — refuel the rocket at the fuel pump\n• W or Up — thrust the rocket upward\n• A/D or Left/Right — steer while flying\n• Q — activate Flight Termination System (FTS) if you run out of fuel\n\nStrategy: always refuel before takeoff — running out mid-flight forces an FTS abort. Wait for gaps in air traffic before launching; the skies get busier with each mission. Plan your delivery route before thrusting, because steering a rocket under momentum is harder than it looks. Treat FTS as a last resort, not a regular tool.",
        "keyFeatures": [
            "Physics-based rocket delivery game inspired by SpaceX Starhopper",
            "Fuel management + increasing air traffic difficulty",
            "Flight Termination System (FTS) as a real aerospace mechanic",
            "Top recognition in its js13k competition year"
        ],
        "screenshots": [
            "/screenshots/rocket-cargo.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/rocket-cargo",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:rocket-cargo",
        "tags": [
            "13kb",
            "classic",
            "skill-based",
            "experimental",
            "shooter"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 51,
        "slug": "death-game",
        "name": "Death Game",
        "category": "arcade",
        "tagline": "Clear procedurally-generated stages in a roguelike platform shooter — keyboard, gamepad or touch.",
        "about": "Death Game is a platform shooter built for js13kGames 2022 (theme: \"Death\"). You clear randomly generated stages of increasing length and difficulty — the procedural generation means no two runs are identical, and the escalating parameters ensure the challenge never plateaus. This combination of platforming, shooting, and roguelike stage structure packs remarkable variety into 13 kilobytes.\n\nThe game is notable for its input flexibility: it supports keyboard, gamepad, and touchscreen, with dedicated control mappings for each. A platform shooter that works equally well on a phone, with a controller, or on a keyboard is rare in the jam format and shows real engineering care. The reload mechanic (dedicated keys for keyboard, specific buttons for gamepad) adds a resource-management layer to combat — you cannot spray indefinitely, you must manage your ammo reloads tactically.\n\nDeath Game earned top recognition in the 2022 competition among 167 entries. For fans of roguelike platform shooters, it is a tight, replayable entry that uses procedural generation to earn its longevity honestly.",
        "howToPlay": "Death Game supports three control schemes:\n\nKeyboard: Arrow keys or A/D to move, Up/W to jump, X or J to shoot, Z/K/R to reload.\nGamepad: D-pad or left stick to move, Up or A to jump, triggers or B to shoot, X or Y to reload.\nTouchscreen: on-screen controls (consult the title screen).\n\nStages are randomly generated and increase in length and difficulty. Clear each stage of enemies to progress.\n\nStrategy: the reload mechanic is the core tension — you cannot fire while reloading, so time your reloads during movement gaps, not mid-firefight. In procedurally generated stages, scout the layout before committing to a route; the random generation means familiar tactics do not always apply. Conserve ammo for tougher late-stage enemies.",
        "keyFeatures": [
            "Roguelike platform shooter with randomly generated stages",
            "Escalating length and difficulty across runs",
            "Three input methods: keyboard, gamepad, touchscreen",
            "Reload mechanic adds tactical resource management"
        ],
        "screenshots": [
            "/screenshots/death-game.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/death-game",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2022:death-game",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": false
    },
    {
        "id": 52,
        "slug": "death-scythe",
        "name": "Death Scythe",
        "category": "arcade",
        "tagline": "A one-click runner where souls fuel your rope — gather them or you cannot move at all.",
        "about": "Death Scythe is a cross-scroll running game submitted to js13kGames 2022 (theme: \"Death\"). The core mechanic is distinctive: you move forward while hanging from a rope, and you need to collect souls to be able to hang the rope in the first place. This creates a risk-reward loop — souls are the resource that enables your movement, so you cannot simply sprint to the end, you must gather fuel to progress.\n\nThe game is controlled entirely with mouse clicks, making it accessible and immediately playable on any device. The art is created in Aseprite (pixel-art tool) and the sound effects use ZzFX (Frank Force's tiny sound generator), both standard tools in the js13k community for fitting complete audiovisual experiences into the size limit.\n\nDeath Scythe earned top recognition in the 2022 competition. For players who enjoy one-button runner games with a resource-gathering twist, the soul-rope mechanic gives this entry a mechanical identity that pure runners lack — you are not just dodging, you are managing the resource that lets you move at all.",
        "howToPlay": "Death Scythe uses a single input: the mouse click. Click to control your movement as you cross-scroll through the level.\n\nThe core mechanic: you hang from a rope to move forward, and you need souls to hang the rope. Collect souls as you progress — without them, you cannot maintain your movement.\n\nStrategy: treat souls as fuel. Do not rush past soul pickups to go faster, because running out means you cannot hang the rope and you stall. Balance forward progress with soul collection, and time your clicks to the rope-swing rhythm rather than mashing.",
        "keyFeatures": [
            "Cross-scroll runner with a soul-rope movement mechanic",
            "Souls as a movement resource — collect them to progress",
            "Single-input mouse control — playable on any device",
            "Pixel art (Aseprite) + ZzFX sound, top recognition js13k 2022"
        ],
        "screenshots": [
            "/screenshots/death-scythe.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/death-scythe",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2022:death-scythe",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": false
    },
    {
        "id": 56,
        "slug": "spatial-poker",
        "name": "Spatial Poker",
        "category": "arcade",
        "tagline": "A poker game rendered in unicode cards — retro-computing minimalism at 13 kilobytes.",
        "about": "Spatial Poker is a card game built for js13kGames, and its inspirations tell you exactly what to expect: ASCII text Star Trek games from the early computing era, played with unicode playing cards rendered by modern browsers. It is a deliberate exercise in minimalism — using the browser's built-in unicode card characters instead of drawing card art, which is a clever way to fit a full card game into 13 kilobytes.\n\nThe game was built by David Sides under the MIT licence, using ZzFX (Frank Force's tiny sound generator) for audio. The developer's own notes reveal the design philosophy: with only 13K to work with, leverage the browser environment rather than fighting it. Unicode cards, CSS grid layouts, and procedural sound are all native capabilities that cost zero asset bytes.\n\nFor players who enjoy card games with a retro-computing aesthetic, Spatial Poker is a thoughtful entry that treats the size constraint as a design constraint rather than a limitation. It earned top recognition in its competition year.",
        "howToPlay": "Move with the arrow keys to collect cards. Use 1 through 5 to replace a card with the one in your tray, or press T to discard it. Build your best five-card hand before meeting the computer opponent.",
        "keyFeatures": [
            "Card game using unicode playing cards (zero image assets)",
            "Inspired by ASCII Star Trek text games",
            "MIT licensed with ZzFX procedural sound",
            "Design philosophy: leverage the browser environment within 13K"
        ],
        "screenshots": [
            "/screenshots/spatial-poker.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/spatial-poker",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2021:spatial-poker",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 58,
        "slug": "that-time-i-tried-running-away-from-space",
        "name": "That time I tried running away from space",
        "category": "arcade",
        "tagline": "A 2021 js13kGames entry by Daivan Trinh — under 13KB of pure craft.",
        "about": "That time I tried running from space This game is created to be a part of the https://js13kgames.com/ 2021 Competition. The folder called dist is the full game. It was created Daivan Trinh and Håkan Einarsson. \n\nThat time I tried running away from space was submitted to the js13kGames 2021 competition by Daivan Trinh. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk.",
        "howToPlay": "Steer with the arrow keys. Dodge burning asteroids and break grey ones for a chance at minerals or oxygen. Stay on screen and keep both health and oxygen above zero.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: Daivan Trinh",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/that-time-i-tried-running-away-from-space.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/that-time-i-tried-running-away-from-space",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:that-time-i-tried-running-away-from-space",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 62,
        "slug": "catnfish",
        "name": "CatNFish",
        "category": "arcade",
        "tagline": "Find the fish, then look for a yellow wall to escape.",
        "about": "In CatNFish by smhaaker, finding your meal is only half the trip. You still need to lead the cat out through a yellow section of the outer wall. The exit room changes, so a familiar route can take you the wrong way.",
        "howToPlay": "Use the arrow keys to move between rooms. Pick up the fish, then check the outside edges of rooms for a yellow wall. Cross it without getting caught.",
        "keyFeatures": [
            "A fish to collect before escaping",
            "A randomly chosen exit room",
            "Pixel-art characters"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2025/games/catnfish",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2025:catnfish",
        "tags": [
            "13kb",
            "survival",
            "retro",
            "quick-fix"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2025",
        "featured": false
    },
    {
        "id": 64,
        "slug": "bounty-islands",
        "name": "Bounty Islands",
        "category": "strategy",
        "tagline": "Select bases and direct them across the map to capture the island.",
        "about": "Bounty Islands pits rival adventurers against each other for control of an island. The camera moves independently of your bases. Bind a base to a number key so you can return to it quickly while you check the minimap and direct your next move.",
        "howToPlay": "Pan with WASD or the arrow keys and rotate with Q or E. Hold Shift and press a number to bind a base. Press that number to select it, then right-click to set its destination. Page Up and Page Down change the minimap zoom.",
        "keyFeatures": [
            "Island capture",
            "Number shortcuts for bases",
            "Rotating camera and adjustable minimap"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/bounty-islands",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2024:bounty-islands",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 66,
        "slug": "m13e",
        "name": "M13E",
        "category": "arcade",
        "tagline": "Find the maze exit in thirteen seconds, with coins along the way.",
        "about": "AndreiO gives you thirteen seconds for every maze in M13E. Later levels pack in more coins and obstacles without adding time. A portal can take you through a wall, turning what looks like a dead end into a shortcut.",
        "howToPlay": "Use the arrow keys to steer around lava. Look for the exit first, then take coin detours if the timer allows. Press Space to restart after a loss.",
        "keyFeatures": [
            "A fresh thirteen-second clock per level",
            "Portals through maze walls",
            "Coin routes around lava traps"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/m13e",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2024:m13e",
        "tags": [
            "13kb",
            "timing",
            "quick-fix",
            "skill-based"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 71,
        "slug": "the-sixth-prime",
        "name": "The Sixth Prime",
        "category": "arcade",
        "tagline": "Command three warriors and fight through skeletons to free a demon king.",
        "about": "The demon king is counting on you to break him out. In The Sixth Prime, Zachary Rankin, David Fagan, Joshua Keyes and Andrew Dang put you in charge of three warriors. Switch between them to fight through the skeletons on the way to level thirteen.",
        "howToPlay": "Press 1, 2 or 3 to select a warrior. Click the map to direct the selected fighter and press Q to use the 13k ability. Fight your way to level thirteen.",
        "keyFeatures": [
            "Three warriors with individual selection keys",
            "A special ability on Q",
            "A thirteen-level rescue mission"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/the-sixth-prime",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2024:the-sixth-prime",
        "tags": [
            "13kb",
            "rts",
            "skill-based"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 72,
        "slug": "the-city-without-that-number",
        "name": "The City Without That Number",
        "category": "puzzle",
        "tagline": "Solve city layouts by placing and rotating buildings on a grid.",
        "about": "The City Without That Number is a city-building puzzle where you choose a building and decide which tile it should occupy. Double buildings can face different directions, so check their footprint before you confirm a placement. A separate demo mode fills the map automatically.",
        "howToPlay": "Pan with WASD, the arrow keys or a mouse drag. Select a tool with a number key, click a tile, rotate double buildings with Q and press E to place. Press Escape to choose a level.",
        "keyFeatures": [
            "Rotatable double buildings",
            "Level selection",
            "Automatic placement demo"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/the-city-without-that-number",
        "licence": "GPL-3.0",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2024:the-city-without-that-number",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 73,
        "slug": "dont-step-on-thirteen",
        "name": "Dont step on thirteen",
        "category": "arcade",
        "tagline": "Steer a ship past two laser lines to collect stars.",
        "about": "Daivan Trinh and Håkan Einarsson turn a pair of coordinates into a flight hazard. Lasers threaten your ship wherever either axis reads thirteen. On the way to each star, check the row and column you’ll enter next.",
        "howToPlay": "Press Enter to start. Steer with the arrow keys and use Space to boost. Line up a clear run toward a star before accelerating.",
        "keyFeatures": [
            "Star collecting on a grid",
            "Laser danger on both axes",
            "A keyboard booster"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/dont-step-on-thirteen",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2024:dont-step-on-thirteen",
        "tags": [
            "13kb",
            "timing",
            "skill-based",
            "quick-fix"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 77,
        "slug": "one-guard",
        "name": "One Guard",
        "category": "arcade",
        "tagline": "Defend a tower with a bow and a limited supply of arrows.",
        "about": "The guard in Alpine Games’ One Guard took the job for the peace and quiet. Now a rival kingdom is attacking. When a fast red enemy overtakes a slower target, you have to decide which one gets your next arrow.",
        "howToPlay": "Click to start and click to shoot. Watch for the faster green and red enemies. When offered an upgrade, choose faster arrows for shorter flight times or a quicker bow for less waiting between shots.",
        "keyFeatures": [
            "Three enemy speeds",
            "Separate upgrades for arrow speed and firing rate",
            "An ammunition upgrade that adds five arrows to each later round"
        ],
        "screenshots": [
            "/screenshots/one-guard.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/one-guard",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2023:one-guard",
        "tags": [
            "13kb",
            "tower-defense",
            "shooter",
            "skill-based"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": false
    },
    {
        "id": 79,
        "slug": "the-knighting-of-sr-isaac",
        "name": "The Knighting of Sr Isaac",
        "category": "arcade",
        "tagline": "A 2023 js13kGames entry by Igor Estêvão — under 13KB of pure craft.",
        "about": "Pick your starting weapon with `v`/`b` in the keyboard or press the buttons in mobile. The Knighting of Sr Isaac Is a simple random room generated roguelike game where you combine different weapons with unique attack patterns against enemies. Game instructions Gamepad and atk buttons `a`/`b` for mobile. \n\nThe Knighting of Sr Isaac was submitted to the js13kGames 2023 competition by Igor Estêvão. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Clicking in the top right speaker or pressing `m` can mute the game sounds.",
        "howToPlay": "Game instructions Gamepad and atk buttons `a`/`b` for mobile. Pick your starting weapon with `v`/`b` in the keyboard or press the buttons in mobile. Treasure room can only be opened if you have the key.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2023",
            "Author: Igor Estêvão",
            "Competition-recognised entry",
            "The Knighting of Sr Isaac Is a simple random room generated roguelike game where"
        ],
        "screenshots": [
            "/screenshots/the-knighting-of-sr-isaac.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/the-knighting-of-sr-isaac",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2023:the-knighting-of-sr-isaac",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": false
    },
    {
        "id": 81,
        "slug": "when-your-neighbors-are-mongols",
        "name": "When Your Neighbors Are Mongols",
        "category": "arcade",
        "tagline": "A 2023 js13kGames entry by Cliff Earl — under 13KB of pure craft.",
        "about": "Collect powerup cubes by clicking on them with the primary mouse button. The samurai will fire his BFG automatically, leaving you to the important tasks of avoiding swords and spears thrown by mongols, as well as collecting powerup cubes to empower him and lay waste to many mongols at once. Move the samurai up with \"UPARROW\" or \"Q\" keys, and down with \"DOWNARROW\" or \"A\" keys. \n\nWhen Your Neighbors Are Mongols was submitted to the js13kGames 2023 competition by Cliff Earl. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. When Mongols Are Your Neighbors This game is my entry for the 2023 JS13K competition, a month long event where you attempt to shoe-horn an entire game (code and assets) into a 13K zip file.",
        "howToPlay": "Walkspeed (S) - Increases the samurai's movement speed. Speed (P) - BFG projectiles move faster. Move the samurai up with \"UPARROW\" or \"Q\" keys, and down with \"DOWNARROW\" or \"A\" keys.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2023",
            "Author: Cliff Earl",
            "Competition-recognised entry",
            "When you neighbors are mongols is a random as game I made for js13k 2023"
        ],
        "screenshots": [
            "/screenshots/when-your-neighbors-are-mongols.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/when-your-neighbors-are-mongols",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2023:when-your-neighbors-are-mongols",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": false
    },
    {
        "id": 84,
        "slug": "sails",
        "name": "Sails!",
        "category": "arcade",
        "tagline": "Trade cargo between ports to pay off your debt.",
        "about": "In Sails! by Feenposhleen, a low price is only half a good deal. You need to find a buyer willing to pay more for the cargo. Out at sea, a passing trader might even offer to swap goods with you.",
        "howToPlay": "Steer with WASD. Press E at the trade prompt, use WASD to choose goods and quantities, then confirm with E. Close the menu with Q and sail to another port to compare prices.",
        "keyFeatures": [
            "Port markets with different prices",
            "Cargo swaps with traders at sea",
            "A debt to clear through trading profits"
        ],
        "screenshots": [
            "/screenshots/sails.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/sails",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2023:sails",
        "tags": [
            "13kb",
            "sandbox",
            "brain-burner"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": false
    },
    {
        "id": 85,
        "slug": "castle-wars",
        "name": "Castle wars",
        "category": "strategy",
        "tagline": "A 2023 js13kGames entry by Mefistofel — under 13KB of pure craft.",
        "about": "Command the blue castles and capture every rival stronghold. Each transfer moves troops away from one of your own castles, so decide which positions can spare reinforcements and which need an upgrade before you attack.",
        "howToPlay": "Left-click one of your castles to select it, then right-click another castle to send troops there. Capture every opposing castle to win.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2023",
            "Author: Mefistofel",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/castle-wars.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/castle-wars",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2023:castle-wars",
        "tags": [
            "13kb",
            "classic",
            "turn-based",
            "experimental"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": false
    },
    {
        "id": 86,
        "slug": "snakes-and-ladders",
        "name": "Snakes and Ladders",
        "category": "arcade",
        "tagline": "A 2023 js13kGames entry by Nick Watton — under 13KB of pure craft.",
        "about": "Snakes & Ladders Classic board game for JS13K 2023 Originally invented in 13th Century India as a game to teach children about the virtues and vices of life. The Human goes first, clicking the dice to play. Two player game - Human vs Bot. \n\nSnakes and Ladders was submitted to the js13kGames 2023 competition by Nick Watton. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Entirely a game of chance (although apparently player 1 has a just better than 50% chance of winning on average) Technical Approach All graphics, including the HTML background used for the dice, drawn with code Graphic shapes (eg snakes) as well as movement controlled with easing calculations Added simple sound with the HTML Audio API Vanilla JavaScript",
        "howToPlay": "Click the die to take the first turn. Climb ladders and slide down snakes as you race to the last square.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2023",
            "Author: Nick Watton",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/snakes-and-ladders.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/snakes-and-ladders",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2023:snakes-and-ladders",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": false
    },
    {
        "id": 88,
        "slug": "seating-space-planner",
        "name": "Seating Space Planner",
        "category": "arcade",
        "tagline": "A 2021 js13kGames entry by Tiago Correia — under 13KB of pure craft.",
        "about": "Seating Space Planner This is a game developed for js13kgames 2021 competition where the theme is \"**Space**\". You can play a live version here: https://seating-space-planner.dosaki.net/ You've planned your wedding reception seating but unpredicted guests keep arriving! You must now plan their seating space on the fly. \n\nSeating Space Planner was submitted to the js13kGames 2021 competition by Tiago Correia. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Drag guest cards to the available tables, but pay attention to their traits and don't let them get too angry with each other.",
        "howToPlay": "Drag incoming guests to tables. Read their traits before seating them together and watch the conversations for signs of conflict.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: Tiago Correia",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/seating-space-planner.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/seating-space-planner",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:seating-space-planner",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 94,
        "slug": "cube-13",
        "name": "cube 13",
        "category": "arcade",
        "tagline": "A 2024 js13kGames entry by Clark Kent — under 13KB of pure craft.",
        "about": "Find the exit on thirteen levels filled with traps and puzzles. The clock gives you 130 seconds, so a route that looks safe can still cost precious time if it leads away from the exit.",
        "howToPlay": "Move with WASD, the arrow keys or the touch joystick. Avoid traps and find the exit on each of the thirteen levels.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2024",
            "Author: Clark Kent",
            "Competition-recognised entry",
            "Each level is unique and made with love!"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/cube-13",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2024:cube-13",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 96,
        "slug": "dragon-simulator",
        "name": "Dragon Simulator",
        "category": "arcade",
        "tagline": "A 2023 js13kGames entry by Chris Glover — under 13KB of pure craft.",
        "about": "Gliding is much easier to control than flying by flapping alone. Best achieved by swooping down on something on a ridgeline before it's aware you're there. Use of a mouse (not a track pad and definitely not touch/mobile) is recommended. \n\nDragon Simulator was submitted to the js13kGames 2023 competition by Chris Glover. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. You can catch live prey by flying low overhead.",
        "howToPlay": "Gliding is much easier to control than flying by flapping alone. Use of a mouse (not a track pad and definitely not touch/mobile) is recommended.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2023",
            "Author: Chris Glover",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/dragon-simulator.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/dragon-simulator",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2023:dragon-simulator",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": false
    },
    {
        "id": 102,
        "slug": "qress-sqace",
        "name": "qress sqace",
        "category": "arcade",
        "tagline": "A 2021 js13kGames entry by Tomáš Nesrovnal — under 13KB of pure craft.",
        "about": "js13k-2021-press-space I wanted to combine three games I like: Tyrian, a classic 2D rolling shooter ZType, a game that is played by typing words Taiko no Tatsujin, a rhythm game My goal was to made a simple, short, but challenging game. When the note hits the white bar, your left hand should press the key that matches to the \"note letter\". Your right hand holds mouse or uses trackpad to control a spaceship. \n\nqress sqace was submitted to the js13kGames 2021 competition by Tomáš Nesrovnal. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Levels and score: You can choose the level of difficulty at the start.",
        "howToPlay": "js13k-2021-press-space I wanted to combine three games I like: Tyrian, a classic 2D rolling shooter ZType, a game that is played by typing words Taiko no Tatsujin, a rhythm game My goal was to made a simple, short, but challenging game. Notes comes in a group of 4 or 5 and they form a word that can be written on the left side of the keyboard. When the note hits the white bar, your left hand should press the key that matches to the \"note letter\".",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: Tomáš Nesrovnal",
            "Competition-recognised entry",
            "If the words make an inappropriate sentence"
        ],
        "screenshots": [
            "/screenshots/qress-sqace.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/qress-sqace",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:qress-sqace",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 104,
        "slug": "celestial-lighthouse",
        "name": "Celestial Lighthouse",
        "category": "arcade",
        "tagline": "A 2021 js13kGames entry by Tom Hermans — under 13KB of pure craft.",
        "about": "Stack blocks on tiny planets where gravity pulls everything toward the centre. Each level sets a target number of blocks. In endless mode, see how many pieces you can fit inside the atmosphere.",
        "howToPlay": "Move a block with the mouse, rotate it with the wheel or arrow keys and left-click to place it. Press Escape to select another level.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: Tom Hermans",
            "Competition-recognised entry",
            "In Celestial Lighthouse"
        ],
        "screenshots": [
            "/screenshots/celestial-lighthouse.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/celestial-lighthouse",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:celestial-lighthouse",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 105,
        "slug": "i-need-my-space",
        "name": "I Need My Space!",
        "category": "arcade",
        "tagline": "A 2021 js13kGames entry by Polly — under 13KB of pure craft.",
        "about": "Entry for JS13K 2021 Placing positive numbers in boxes Hitting the round target total exactly Getting a row or column to total 13 (as a tribute to JS13k) Getting the total of a row and column to match (if they weren't already matching) Placing negative numbers in boxes You'll see squares with Spacey turning a pale red, then darker red, as their level of claustrophobia grows. After the third level of anxiety, they freak out because they NEED their SPACE. Time passing (a point subtracted from round score every few seconds) Sound effects from ZzFX Thanks to Mica for some styling assistance! \n\nI Need My Space! was submitted to the js13kGames 2021 competition by Polly. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Love to hear your thoughts for improving gameplay...",
        "howToPlay": "Click or tap a box to place a number. Build row and column totals for bonuses, but leave room around Spacey to limit the points you lose.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: Polly",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/i-need-my-space.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/i-need-my-space",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:i-need-my-space",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 107,
        "slug": "friend-of-the-fallen",
        "name": "Friend of the Fallen",
        "category": "arcade",
        "tagline": "A 2020 js13kGames entry by Bihenaso Games — under 13KB of pure craft.",
        "about": "When you are free from gravity, you can jump a alittle by clicking or touching on the screen. If you want to stop, just click or touch the screen. Friend of the Fallen is jumping game but not endless, just 404 frames. \n\nFriend of the Fallen was submitted to the js13kGames 2020 competition by Bihenaso Games. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Made for Js13kGames competition, competition theme is \"404\".",
        "howToPlay": "Touch on mobile or click on desktop to falling square and line to other squares to go up. If you want to stop, just click or touch the screen. When you are free from gravity, you can jump a alittle by clicking or touching on the screen.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2020",
            "Author: Bihenaso Games",
            "Competition-recognised entry",
            "When you are free from gravity"
        ],
        "screenshots": [
            "/screenshots/friend-of-the-fallen.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2020/games/friend-of-the-fallen",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2020:friend-of-the-fallen",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2020",
        "featured": false
    },
    {
        "id": 109,
        "slug": "backshooter",
        "name": "Backshooter",
        "category": "arcade",
        "tagline": "Time a jump boost and flip gravity to get past spikes.",
        "about": "The down arrow does two jobs in Emre Guneyler’s Backshooter. Hold it to keep a jump low, then let go for extra lift. Highlighted areas give you another way around the spikes by letting you change which way you fall.",
        "howToPlay": "Move with Left and Right. Hold Down to limit your jump and release it when you need the boost. Press Up in a highlighted area to change gravity and head for the goal.",
        "keyFeatures": [
            "Jump height controlled by holding and releasing Down",
            "Marked zones for gravity changes",
            "Spike-lined platform routes"
        ],
        "screenshots": [
            "/screenshots/backshooter.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/backshooter",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2019:backshooter",
        "tags": [
            "13kb",
            "platformer",
            "physics",
            "timing"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 111,
        "slug": "bring-the-number-back",
        "name": "Bring The Number Back",
        "category": "arcade",
        "tagline": "Crack a robot’s four-digit code before it solves yours.",
        "about": "Sergey Chernykh’s Bring The Number Back makes you both a codebreaker and a scorekeeper. You and the robot each choose four distinct digits in secret. On your turn, every guess tests two ideas at once. Which digits belong in the code, and which are already in place?",
        "howToPlay": "Press Space to start. Type four different digits and press Enter to submit. Score the robot’s guesses by counting all matching digits first, then exact positions. If your code is 1234 and the robot guesses 1325, enter 31. Three digits match, but only the 1 is in the right place.",
        "keyFeatures": [
            "Alternating guesses against a robot",
            "Two clues per guess",
            "Left and Right move between input positions"
        ],
        "screenshots": [
            "/screenshots/bring-the-number-back.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/bring-the-number-back",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2019:bring-the-number-back",
        "tags": [
            "13kb",
            "turn-based",
            "brain-burner"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 112,
        "slug": "backflipped",
        "name": "BackFlipped",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by Tom Hermans — under 13KB of pure craft.",
        "about": "The Left or Right arrow keys propel you into that direction, and if you hit a block, you score points. When you touch a block but then move away, it moves backwards. The better you play, the more blocks will move to the other side, increasing score potential. \n\nBackFlipped was submitted to the js13kGames 2019 competition by Tom Hermans. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. While this game has levels, each level is actually just a randomness seed set to a certain value.",
        "howToPlay": "The Left or Right arrow keys propel you into that direction, and if you hit a block, you score points. When you touch a block but then move away, it moves backwards. Once you reach the bottom of the well, gravity flips and you move to the background yourself.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: Tom Hermans",
            "Competition-recognised entry",
            "Minimized it's around 29k"
        ],
        "screenshots": [
            "/screenshots/backflipped.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/backflipped",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "js13k:2019:backflipped",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 114,
        "slug": "gravepassing",
        "name": "Gravepassing",
        "category": "arcade",
        "tagline": "A 2022 js13kGames entry by Kacper Kula — under 13KB of pure craft.",
        "about": "Move = [Arrow Keys] Move = left joystick Menu = (Options) / (Menu) The game should work on any operating system in Chrome / Firefox but it was primarily designed for MacOS emojis and looks the best in there. This is repository for Gravepassing - retro-style browser-based video game written in TypeScript for js13kgames 2022 competition. You can play the game with a keyboard or controller. \n\nGravepassing was submitted to the js13kGames 2022 competition by Kacper Kula. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. 11628 / 13312 B = 87.35% You’re alone in a graveyard, hounded by armies of the undead.",
        "howToPlay": "You can play the game with a keyboard or controller. Move = [Arrow Keys] Move = left joystick Menu = (Options) / (Menu) The game should work on any operating system in Chrome / Firefox but it was primarily designed for MacOS emojis and looks the best in there.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2022",
            "Author: Kacper Kula",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/gravepassing.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/gravepassing",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2022:gravepassing",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": false
    },
    {
        "id": 121,
        "slug": "10-years-of-game-golfing",
        "name": "10 years of game golfing",
        "category": "arcade",
        "tagline": "A 2022 js13kGames entry by xem — under 13KB of pure craft.",
        "about": "This collection brings together small browser games by a range of programmers who compete to write games in as few characters as possible. Try a five-letter word puzzle and compare its compact source code with the other entries.",
        "howToPlay": "Select a game from the collection. In MiniWordle, type a five-letter guess into the field and press Enter.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2022",
            "Author: xem",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/10-years-of-game-golfing.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/10-years-of-game-golfing",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2022:10-years-of-game-golfing",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": false
    },
    {
        "id": 129,
        "slug": "starlink-13kb-game",
        "name": "Starlink 13kb Game",
        "category": "arcade",
        "tagline": "A 2021 js13kGames entry by Will Gittens — under 13KB of pure craft.",
        "about": "In 2021 the theme for the game was **SPACE**. Click to launch satellites and be careful not to collide with the satellites you have already placed in space. This little game was created for js13kGames, the JavaScript coding competition for HTML5 Game Developers. \n\nStarlink 13kb Game was submitted to the js13kGames 2021 competition by Will Gittens. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Starlink 13kb Game Help Elon Musk launch the Starlink satellite network!",
        "howToPlay": "In 2021 the theme for the game was **SPACE**. Objectives and controls The operation is very simple, place as many satellites in orbit as possible. Click to launch satellites and be careful not to collide with the satellites you have already placed in space.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: Will Gittens",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/starlink-13kb-game.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/starlink-13kb-game",
        "licence": "GPL-3.0",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2021:starlink-13kb-game",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 130,
        "slug": "lost-in-the-distance",
        "name": "Lost in the Distance",
        "category": "arcade",
        "tagline": "A 2021 js13kGames entry by Ethan Chung — under 13KB of pure craft.",
        "about": "Lost-in-the-Distance My first game created for the 2021 js13k space themed competition. You are lost in the distant space within an asteroid field with only enough fuel to travel a limited distance. (Game can be a bit challenging.) W/Up-Arrow: Accelerate A,D/Left,Right-Arrows: Turning Enter: Starting or Restarting game when prompt \n\nLost in the Distance was submitted to the js13kGames 2021 competition by Ethan Chung. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Collect more fuel in order to travel farther.",
        "howToPlay": "Lost-in-the-Distance My first game created for the 2021 js13k space themed competition. You are lost in the distant space within an asteroid field with only enough fuel to travel a limited distance. (Game can be a bit challenging.) W/Up-Arrow: Accelerate A,D/Left,Right-Arrows: Turning Enter: Starting or Restarting game when prompt",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: Ethan Chung",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/lost-in-the-distance.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/lost-in-the-distance",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:lost-in-the-distance",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 134,
        "slug": "space-playful-adventures-of-cat-emojis",
        "name": "SPACE: Playful Adventures of Cat Emojis",
        "category": "arcade",
        "tagline": "A 2021 js13kGames entry by Almut Kieffer-Jones — under 13KB of pure craft.",
        "about": "🐱🚀🎹 SPACE: Playful Adventures of Cat Emojis 🎹🚀🐱 Play locally with up to 9 astronauts at one keyboard Switch between keyboard mode and mouse/touch mode Fight through 9 levels of chaos Create your own adventure once you mastered the basics \n\nSPACE: Playful Adventures of Cat Emojis was submitted to the js13kGames 2021 competition by Almut Kieffer-Jones. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk.",
        "howToPlay": "🐱🚀🎹 SPACE: Playful Adventures of Cat Emojis 🎹🚀🐱 Play locally with up to 9 astronauts at one keyboard Switch between keyboard mode and mouse/touch mode Fight through 9 levels of chaos Create your own adventure once you mastered the basics",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: Almut Kieffer-Jones",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/space-playful-adventures-of-cat-emojis.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/space-playful-adventures-of-cat-emojis",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:space-playful-adventures-of-cat-emojis",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 142,
        "slug": "2021-a-space-opera",
        "name": "2021: a Space Opera",
        "category": "arcade",
        "tagline": "A 2021 js13kGames entry by Jerome Lecomte — under 13KB of pure craft.",
        "about": "Each planet has a melody, but the notes have been scrambled. Swap rings to put the tune back together. Listen to the rhythm and compare the widths of the rings to find the longer notes.",
        "howToPlay": "Swap pairs of rings to put the melody of each planet back in order. Wider rings represent notes that last longer.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: Jerome Lecomte",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/2021-a-space-opera.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/2021-a-space-opera",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2021:2021-a-space-opera",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 149,
        "slug": "connection",
        "name": "Connection",
        "category": "arcade",
        "tagline": "A 2020 js13kGames entry by Federico Tibaldo — under 13KB of pure craft.",
        "about": "Connect the tiles on the board with your finger/mouse to replicate the given combination or press the \"not found\" button. Play through the levels to unlock the arcade mode and ultimately achieve the final trophy. Connection is a pattern-based puzzle game. \n\nConnection was submitted to the js13kGames 2020 competition by Federico Tibaldo. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk.",
        "howToPlay": "Connect the tiles on the board with your finger/mouse to replicate the given combination or press the \"not found\" button.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2020",
            "Author: Federico Tibaldo",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/connection.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2020/games/connection",
        "licence": "GPL-3.0",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2020:connection",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2020",
        "featured": false
    },
    {
        "id": 151,
        "slug": "find-all-pages",
        "name": "Find All Pages",
        "category": "arcade",
        "tagline": "A 2020 js13kGames entry by Stacks Hub — under 13KB of pure craft.",
        "about": "Simple maze game Mouse, Touch, Key | Key | Control | | -------------------- | ------------- | | R | Readme | | M | Mute On / Off | | Space, Enter | Start / Next | | Q | Quit | | S | Shuffle | | w, a, s, d, Arrow | Move | | r, Escape | Retry | | z, Backspace, Delete | Undo | \n\nFind All Pages was submitted to the js13kGames 2020 competition by Stacks Hub. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk.",
        "howToPlay": "Simple maze game Mouse, Touch, Key | Key | Control | | -------------------- | ------------- | | R | Readme | | M | Mute On / Off | | Space, Enter | Start / Next | | Q | Quit | | S | Shuffle | | w, a, s, d, Arrow | Move | | r, Escape | Retry | | z, Backspace, Delete | Undo |",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2020",
            "Author: Stacks Hub",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/find-all-pages.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2020/games/find-all-pages",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2020:find-all-pages",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2020",
        "featured": false
    },
    {
        "id": 154,
        "slug": "the-last-spartan",
        "name": "The Last Spartan",
        "category": "arcade",
        "tagline": "A 2020 js13kGames entry by Michael Ferron — under 13KB of pure craft.",
        "about": "Move - W, A, S, D Attack - J or Left Mouse Button (LMB) Block - K or Right Mouse Button (RMB) Spartan Charge - K + J / RMB + LMB Ground Pound - Space + J / Space + LMB Otherwise, follow the onscreen prompts. An entry for the 2020 js13kgames competition -- themed \"404.\" Cut your enemies to pieces and defend your homeland! The Last Spartan Arcade hack n' slash survival game set in ancient Sparta, 404 B.C. \n\nThe Last Spartan was submitted to the js13kGames 2020 competition by Michael Ferron. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Can you, the last Spartan Hoplite of your battalion, earn an honorable death across thousands of procedurally generated battlefields?",
        "howToPlay": "Move - W, A, S, D Attack - J or Left Mouse Button (LMB) Block - K or Right Mouse Button (RMB) Spartan Charge - K + J / RMB + LMB Ground Pound - Space + J / Space + LMB Otherwise, follow the onscreen prompts.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2020",
            "Author: Michael Ferron",
            "Competition-recognised entry",
            "Can you"
        ],
        "screenshots": [
            "/screenshots/the-last-spartan.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2020/games/the-last-spartan",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2020:the-last-spartan",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2020",
        "featured": false
    },
    {
        "id": 155,
        "slug": "wizard-with-a-shotgun",
        "name": "WIZARD WITH A SHOTGUN",
        "category": "arcade",
        "tagline": "A 2020 js13kGames entry by Elliot Nelson — under 13KB of pure craft.",
        "about": "The biggest influence on gameplay is Hotline Miami - I was going for the same kind of hectic top-down shooter feel, although bite-size since I had limited space for enemies, level design, etc. (Lots of the js13k folks have made amazing games with just vector/native lines and shapes, and I haven't tried it yet - doing so could save me a lot of code space.) A game that doesn't require any real collision detection. If I'd had a little more space, I was going to play the opening notes to E1M8 _Sign of Evil_ to make the reference even stronger... \n\nWIZARD WITH A SHOTGUN was submitted to the js13kGames 2020 competition by Elliot Nelson. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Of course this number shows up lots of places but I had in mind the red 666 from the second-most-famous id game Quake, where your health would read 666 after picking up an Invulnerability glyph.",
        "howToPlay": "Use the keyboard to move and the mouse to shoot your way through the dungeon. Search for the missing pages of the Shotgun Arcana.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2020",
            "Author: Elliot Nelson",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/wizard-with-a-shotgun.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2020/games/wizard-with-a-shotgun",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2020:wizard-with-a-shotgun",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2020",
        "featured": false
    },
    {
        "id": 159,
        "slug": "404-remain-not-found",
        "name": "404 - (remain) not found",
        "category": "arcade",
        "tagline": "A 2020 js13kGames entry by Luke Cann — under 13KB of pure craft.",
        "about": "JS13K 2020 404 (Not Found) A turn-based stealth puzzle game. Tap or click within the highlighted area to move there. You must maneuver your two sneaky characters to the end of each room without being seen. \n\n404 - (remain) not found was submitted to the js13kGames 2020 competition by Luke Cann. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. The further you move each turn, the louder your footsteps will be.",
        "howToPlay": "Tap or click within the highlighted area to move there. The further you move each turn, the louder your footsteps will be. Distract guards by clicking the clap button (bottom right).",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2020",
            "Author: Luke Cann",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/404-remain-not-found.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2020/games/404-remain-not-found",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2020:404-remain-not-found",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2020",
        "featured": false
    },
    {
        "id": 160,
        "slug": "village-not-found-404-to-200",
        "name": "Village Not Found - 404 to 200",
        "category": "arcade",
        "tagline": "A 2020 js13kGames entry by Satyam Lachhwani — under 13KB of pure craft.",
        "about": "Use spacebar to shoot a bullet in forward direction horizontally. Village Not Found - 404 to 200 Submission for JS13k games 2020. Use arrow keys or WASD to move the player. \n\nVillage Not Found - 404 to 200 was submitted to the js13kGames 2020 competition by Satyam Lachhwani. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Directory Structure: /build contains minified files.",
        "howToPlay": "Use arrow keys or WASD to move the player. Use spacebar to shoot a bullet in forward direction horizontally.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2020",
            "Author: Satyam Lachhwani",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/village-not-found-404-to-200.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2020/games/village-not-found-404-to-200",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2020:village-not-found-404-to-200",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2020",
        "featured": false
    },
    {
        "id": 161,
        "slug": "dewdrop-farm",
        "name": "Dewdrop Farm",
        "category": "arcade",
        "tagline": "A 2020 js13kGames entry by Frank Mitchell — under 13KB of pure craft.",
        "about": "If you're playing on desktop, keys 1 through 6 change the active inventory slot. Dewdrop Farm was built for [js13kGames 2020][js13k]. Graphics were created in [Aseprite][] and compressed with [ImageOptim][]. \n\nDewdrop Farm was submitted to the js13kGames 2020 competition by Frank Mitchell. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. The originals are in the public the game itself.",
        "howToPlay": "Buy seeds, till the ground and water your crops daily. Press 1 through 6 to choose an inventory slot. Use F for the farm, B to buy, S to sell and I for information.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2020",
            "Author: Frank Mitchell",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/dewdrop-farm.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2020/games/dewdrop-farm",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2020:dewdrop-farm",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2020",
        "featured": false
    },
    {
        "id": 163,
        "slug": "404-orbiting-asteroids",
        "name": "404 Orbiting Asteroids",
        "category": "arcade",
        "tagline": "A 2020 js13kGames entry by Luke Nickerson — under 13KB of pure craft.",
        "about": "To make the game playable entirely by mouse I made the right-click fire the engines. Later on I also added some keyboard controls: \"w\" to fire engines and space bar to fire. 404 Orbiting Asteroids for JS13k 2020 Play the latest version: https://deathraygames.github.io/404-js13k-2020/dist/ JS13k Rules: Make a game with a package size less than 13k (13,312 bytes) in one month Entry for this game: ...(TBD)... \n\n404 Orbiting Asteroids was submitted to the js13kGames 2020 competition by Luke Nickerson. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. See all the entries for the competition at http://2020.js13kgames.com/ I didn't have a lot of inspiration with the theme of \"404\", so I decided to use this challenge as an excuse to learn WebGL and to improve my physics library.",
        "howToPlay": "I enjoyed working with basic spaceship flying as part of Return to the Moon in 2019, so settled on making a simple Asteroids) \"clone\". When it game time to work on the **controls** I decided to copy Reassembly, a game I really enjoy. Rotation of the ship follows the mouse, clicking fires the weapons.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2020",
            "Author: Luke Nickerson",
            "Competition-recognised entry",
            "I knew I wanted some gravity to make flying more interesting"
        ],
        "screenshots": [
            "/screenshots/404-orbiting-asteroids.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2020/games/404-orbiting-asteroids",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2020:404-orbiting-asteroids",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2020",
        "featured": false
    },
    {
        "id": 166,
        "slug": "every-alien-loves-404",
        "name": "Every Alien Loves 404",
        "category": "action",
        "tagline": "A 2020 js13kGames entry by Wenli Zhang and Yumao — under 13KB of pure craft.",
        "about": "They may tweet about what they see and the public pressure will terminate your agreement with some governments that secretly allow you to collect these DNA samples. Hold SPACE then release to collect DNA samples or make tweets 404. EVERY ALIEN LOVES 404 This is @devyumao and @Ovilia's entry for Js13kGames 2020. \n\nEvery Alien Loves 404 was submitted to the js13kGames 2020 competition by Wenli Zhang and Yumao. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. But on the way to do that, humans may witness your flying saucer.",
        "howToPlay": "They may tweet about what they see and the public pressure will terminate your agreement with some governments that secretly allow you to collect these DNA samples. A/S/D/W to move around. Hold SPACE then release to collect DNA samples or make tweets 404.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2020",
            "Author: Wenli Zhang and Yumao",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/every-alien-loves-404.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2020/games/every-alien-loves-404",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2020:every-alien-loves-404",
        "tags": [
            "13kb",
            "classic",
            "skill-based",
            "experimental",
            "shooter"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2020",
        "featured": false
    },
    {
        "id": 175,
        "slug": "circle-back",
        "name": "Circle Back",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by John Edvard — under 13KB of pure craft.",
        "about": "Watch where the circles appear and remember their order. Once the sequence ends, start with the last circle and work backwards until you reach the first. Remembering the positions alone will only get you halfway there.",
        "howToPlay": "Circles will appear, and you need to click the circles in the opposite order as they appear.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: John Edvard",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/circle-back.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/circle-back",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2019:circle-back",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 178,
        "slug": "back-in-dino",
        "name": "Back in Dino",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by Nicolantonio Vignola — under 13KB of pure craft.",
        "about": "Arrow right '>' to move right Arrow left '<' to move left Arrow up '^' to jump js13K 2019 entry - Desktop Dino is stucked in time. The only thing left for him is to enjoy the present also if is not that easy, specially when some weird circles try to catch him. \n\nBack in Dino was submitted to the js13kGames 2019 competition by Nicolantonio Vignola. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. He can't walk back in the past...",
        "howToPlay": "Arrow right '>' to move right Arrow left '<' to move left Arrow up '^' to jump",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: Nicolantonio Vignola",
            "Competition-recognised entry",
            "The only thing left for him is to enjoy the present also if is not that easy"
        ],
        "screenshots": [
            "/screenshots/back-in-dino.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/back-in-dino",
        "licence": "GPL-3.0",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2019:back-in-dino",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 189,
        "slug": "send-the-asteroids-back",
        "name": "send the asteroids back",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by Andy McGrath — under 13KB of pure craft.",
        "about": "space to use plasma wall hammer - but they doesn't last for long and your hammer needs time to recharge. arrow keys to move about, remember you are in space. send the asteroids back by 'Not So Iron Fists Game Corp' You need to stop the asteroids getting passed you and hitting eartch. \n\nsend the asteroids back was submitted to the js13kGames 2019 competition by Andy McGrath. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Prevent all eight waves of asteroids and you will have saved the earth!",
        "howToPlay": "arrow keys to move about, remember you are in space. space to use plasma wall hammer - but they doesn't last for long and your hammer needs time to recharge.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: Andy McGrath",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/send-the-asteroids-back.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/send-the-asteroids-back",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2019:send-the-asteroids-back",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 192,
        "slug": "bee-kind",
        "name": "Bee Kind",
        "category": "arcade",
        "tagline": "A 2022 js13kGames entry by Jasper Renow-Clarke — under 13KB of pure craft.",
        "about": "To progress to the next level you need to defeat all the enemies and help the bees grow their colony. JS13KGames entry for 2022, theme is \"**DEATH**\". You can collect a gun which shoots super-strength 2000 MGO honey and neutralises the enemies. \n\nBee Kind was submitted to the js13kGames 2022 competition by Jasper Renow-Clarke. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. There is also a JS13K logo which gives temporary invulnerability.",
        "howToPlay": "The further you progress, the more bees you'll need to safeguard to move onwards. Clear away toadstools to prevent grubs turning into ZomBees and make space for flowers to grow. When monetization detected, player can still jump when hurt and bees move faster.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2022",
            "Author: Jasper Renow-Clarke",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/bee-kind.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/bee-kind",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2022:bee-kind",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": false
    },
    {
        "id": 196,
        "slug": "space-war",
        "name": "Space War",
        "category": "arcade",
        "tagline": "A 2021 js13kGames entry by Jorge Rubiano — under 13KB of pure craft.",
        "about": "Space4 es un juego realizado para la edición 2021 de la JS13k, cuyo tema es SPACE. En Space War se tendrá que memorizar una serie de patrones de colores y sonidos para atacar a la nave enemiga, si se falla en ese patrón la nave será destruída. \n\nSpace War was submitted to the js13kGames 2021 competition by Jorge Rubiano. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk.",
        "howToPlay": "Watch the pattern on the opposing ship and press the matching button to attack before your own ship is destroyed.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: Jorge Rubiano",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/space-war.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/space-war",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:space-war",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 207,
        "slug": "xycore",
        "name": "Xycore",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by Daniel Lawrence — under 13KB of pure craft.",
        "about": "Four bosses stand between you and the reactor core. Steer with the arrow keys while firing at the enemies in your path. If you need to return to the checkpoint, refresh the page.",
        "howToPlay": "Move with the arrow keys and shoot with Space. Defeat the four bosses and destroy the reactor core.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: Daniel Lawrence",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/xycore.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/xycore",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2019:xycore",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 208,
        "slug": "dottie-back-to-sun",
        "name": "Dottie Back to Sun",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by Jesse McNulty — under 13KB of pure craft.",
        "about": "Dottie Back to Sun JS13k19 Game - created by NerdNult Dottie, a solar flare, blasted off to the other side of the galaxy during an event. Game Created With: HTML, CSS, and JS created with Web Maker (https://webmaker.app) and Atom (https://atom.io/) Game Art developed using conditional formatting in Google Sheets Don't hit the red solar flares (they absorb you). \n\nDottie Back to Sun was submitted to the js13kGames 2019 competition by Jesse McNulty. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. You can safely manuever along the galactic rocks.",
        "howToPlay": "Use Left, Up, and Right buttons to move. Press \"R\" to restart.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: Jesse McNulty",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/dottie-back-to-sun.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/dottie-back-to-sun",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2019:dottie-back-to-sun",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 216,
        "slug": "dawn-breaker",
        "name": "Dawn Breaker",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by Rustin Chi — under 13KB of pure craft.",
        "about": "Controls: press [Z] to throw back flash bangs, press [X] to deploy flash mines. dawn-breaker-js13k-2019 You are a wanderer in the dark, persued by unnamable hordes, use your arsenal of light to eliminate enemies and dawn the world. Each blast will draw the dawn nearer and when the dawn breaks you beat the game.Good luck ! \n\nDawn Breaker was submitted to the js13kGames 2019 competition by Rustin Chi. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk.",
        "howToPlay": "Controls: press [Z] to throw back flash bangs, press [X] to deploy flash mines.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: Rustin Chi",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/dawn-breaker.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/dawn-breaker",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2019:dawn-breaker",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 219,
        "slug": "labyrinth-vr-experience",
        "name": "Labyrinth Vr Experience",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by Dawid Szadurski — under 13KB of pure craft.",
        "about": "Load your created Labyrinths Just click on map to select already created map. On the bottom of the preview, you can see the best scored player with his/her best time. The game has no storyline or levels. \n\nLabyrinth Vr Experience was submitted to the js13kGames 2019 competition by Dawid Szadurski. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. **You don't need any special controllers!** The main thought is to train your memory while you always have that little taste of competition.",
        "howToPlay": "**You don't need any special controllers!** The main thought is to train your memory while you always have that little taste of competition. To move forward just look at the next `step`/`block` or use your controller. Load your created Labyrinths Just click on map to select already created map.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: Dawid Szadurski",
            "Competition-recognised entry",
            "**You don't need any special controllers!** The main thought is to train your me"
        ],
        "screenshots": [
            "/screenshots/labyrinth-vr-experience.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/labyrinth-vr-experience",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2019:labyrinth-vr-experience",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 221,
        "slug": "yet-another-doom-clone",
        "name": "Yet Another Doom Clone",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by Nicholas Carlini — under 13KB of pure craft.",
        "about": "The additional files it outputs are also in build/, and consists of javascript files compressed with varying sophistication of techniques. I JUST WANT TO PLAY If you just want to play the game (and don't want to play it online) then you can get started by cloning this repository: and then just directly view the file doom.html from your browser. I want to see developer mode From the main repository view the file src/webgl.html from your browser. \n\nYet Another Doom Clone was submitted to the js13kGames 2019 competition by Nicholas Carlini. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. This file additionally displays the frame rate, some statistics on how many frames took longer than 16ms to render, and shows the map editor.",
        "howToPlay": "Move with WASD and aim with the mouse. Click to shoot enemies and remember your route so you can get back.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: Nicholas Carlini",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/yet-another-doom-clone.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/yet-another-doom-clone",
        "licence": "GPL-3.0",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2019:yet-another-doom-clone",
        "tags": [
            "13kb",
            "classic",
            "quick-fix",
            "minimal",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 232,
        "slug": "blacky-returns-home",
        "name": "Blacky Returns Home",
        "category": "arcade",
        "tagline": "A 2025 js13kGames entry by sdeseille — under 13KB of pure craft.",
        "about": "Use the keyboard arrows to move the little cat and space bar or up to jump. Track your progress and compete for the top spot on the highscore board ! Blacky returns home In Blacky Returns Home, you must help the little black cat get back home and retrieve his lunch. \n\nBlacky Returns Home was submitted to the js13kGames 2025 competition by sdeseille. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. But first, you must help Blacky retrieve his little toy: a fish bone.",
        "howToPlay": "Use the keyboard arrows to move the little cat and space bar or up to jump.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2025",
            "Author: sdeseille",
            "Competition-recognised entry"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2025/games/blacky-returns-home",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2025:blacky-returns-home",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2025",
        "featured": false
    },
    {
        "id": 233,
        "slug": "black-cat-potions",
        "name": "Black Cat Potions",
        "category": "arcade",
        "tagline": "A 2025 js13kGames entry by Sebastian Dorn — under 13KB of pure craft.",
        "about": "Do well and you unlock new ingredients resulting in new kinds of orders. But don't make too many mistakes or you can close your store. Mouse to point & click \"Kitten meow\" audio by AlexMurphy53 ZzFX – Zuper Zmall Zound Zynth \n\nBlack Cat Potions was submitted to the js13kGames 2025 competition by Sebastian Dorn. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. js13k 2025: Black Cat Potions Entry for the js13k competition of 2025.",
        "howToPlay": "Click ingredients to brew the potion each customer orders. Successful orders unlock more ingredients. Press Escape to pause.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2025",
            "Author: Sebastian Dorn",
            "Competition-recognised entry"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2025/games/black-cat-potions",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2025:black-cat-potions",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2025",
        "featured": false
    },
    {
        "id": 237,
        "slug": "wild-catch",
        "name": "Wild Catch",
        "category": "arcade",
        "tagline": "A 2025 js13kGames entry by Justinas Gibas — under 13KB of pure craft.",
        "about": "Move with **WASD** Rotate with **Q / E** Look around with your **mouse** Use the **left joystick** to move Use the **right joystick** to rotate Close with **X**, **H**, or **Esc** Touch-drag to freely look around Legends say a mysterious black cat roams these lands. 🐾 Welcome to **Wild Catch** 🐈‍⬛ The black cat is loose in the wilds — can you catch it before it disappears into the night? This is a **fast, skill-based exploration game** where sharp eyes and quick reflexes will determine your fate. \n\nWild Catch was submitted to the js13kGames 2025 competition by Justinas Gibas. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Your task: **find it, follow it, and catch it** — but beware...",
        "howToPlay": "Use WASD to move, Q and E to turn and the mouse to look around. Track the black cat and try to catch it.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2025",
            "Author: Justinas Gibas",
            "Competition-recognised entry",
            "The main goals were to **learn Vanilla JS for WebXR** and to practice **Git bran"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2025/games/wild-catch",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2025:wild-catch",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2025",
        "featured": false
    },
    {
        "id": 238,
        "slug": "clawstruck",
        "name": "Clawstruck",
        "category": "arcade",
        "tagline": "A 2025 js13kGames entry by Noumisyifa Nabila — under 13KB of pure craft.",
        "about": "Use the `Arrow Keys` or `W, A, S, D` to move your character around the grid and avoid the incoming paw strikes. Clawstruck - JS13KGAMES 2025 Submission vote and try playing it on: https://js13kgames.com/2025/games/clawstruck Clawstruck is a fast-paced arcade game where your goal is to survive as long as possible by dodging the relentless attacks of a mischievous cat's paw. Test your reflexes as the attacks get faster and more unpredictable over time. \n\nClawstruck was submitted to the js13kGames 2025 competition by Noumisyifa Nabila. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. The main game logic is contained within the `index.html` file.",
        "howToPlay": "Use the `Arrow Keys` or `W, A, S, D` to move your character around the grid and avoid the incoming paw strikes.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2025",
            "Author: Noumisyifa Nabila",
            "Competition-recognised entry"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2025/games/clawstruck",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2025:clawstruck",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2025",
        "featured": false
    },
    {
        "id": 239,
        "slug": "black-cat-nine-lives-no-mercy",
        "name": "Black Cat - Nine Lives, No Mercy",
        "category": "arcade",
        "tagline": "A 2025 js13kGames entry by Cliff Earl — under 13KB of pure craft.",
        "about": "Liberate the Pyra's special operator Black-Cat, and destroy your enemies, although they may just be innocent space explorers. All keyboard controls can be reconfigured in the options menu and will be persisted between games. The main goals of the game are to fly about procedurally generated landscapes, rescuing Pyra, destroying enemy units, and collecting cargo. \n\nBlack Cat - Nine Lives, No Mercy was submitted to the js13kGames 2025 competition by Cliff Earl. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. There are multiple enemy units, each with their own behaviors: Stationary turrets that target and shoot at the player.",
        "howToPlay": "Liberate the Pyra's special operator Black-Cat, and destroy your enemies, although they may just be innocent space explorers. Move the mouse to look around and aim. Forward thrust using the `W` key.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2025",
            "Author: Cliff Earl",
            "Competition-recognised entry",
            "BLACK CAT - NINE LIVES NO MERCY You are special operator"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2025/games/black-cat-nine-lives-no-mercy",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2025:black-cat-nine-lives-no-mercy",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2025",
        "featured": false
    },
    {
        "id": 241,
        "slug": "exilium-the-fall-of-dominus",
        "name": "Exilium: The Fall of Dominus",
        "category": "arcade",
        "tagline": "A 2024 js13kGames entry by Harvey Seager — under 13KB of pure craft.",
        "about": "Exilium: The Fall of Dominus The game is set in a dystopian future where an oppressive AI has taken control of the world, maintaining its dominance through 13 massive pylons that distribute power and control across the globe. It monitors all communications, controls all resources, and enforces its will through the power of the pylons, which keep humanity subdued. The world is bleak, with humanity struggling under the iron grip of the AI, which calls itself \"Dominus.\" The AI's regime is known as the \"Dominus Network,\" a name that signifies its total control over all aspects of life. \n\nExilium: The Fall of Dominus was submitted to the js13kGames 2024 competition by Harvey Seager. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. The rebels, known as \"The Vanguard,\" are a determined group of freedom fighters who have united with the sole purpose of destroying the 13 pylons and bringing down the Dominus Network.",
        "howToPlay": "Exilium: The Fall of Dominus The game is set in a dystopian future where an oppressive AI has taken control of the world, maintaining its dominance through 13 massive pylons that distribute power and control across the globe. The world is bleak, with humanity struggling under the iron grip of the AI, which calls itself \"Dominus.\" The AI's regime is known as the \"Dominus Network,\" a name that signifies its total control over all aspects of life. It monitors all communications, controls all resources, and enforces its will through the power of the pylons, which keep humanity subdued.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2024",
            "Author: Harvey Seager",
            "Competition-recognised entry",
            "Each tower is heavily guarded by automated drones"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/exilium-the-fall-of-dominus",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2024:exilium-the-fall-of-dominus",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 242,
        "slug": "shoot-13-nomsters",
        "name": "Shoot 13 Nomsters",
        "category": "arcade",
        "tagline": "A 2024 js13kGames entry by Mark Vasilkov — under 13KB of pure craft.",
        "about": "Shoot 13 Nomsters I came in to the office early and switched as many M and N keys on keyboards as I could. Some might say I'm a monster, but others will say nomster. \n\nShoot 13 Nomsters was submitted to the js13kGames 2024 competition by Mark Vasilkov. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk.",
        "howToPlay": "Shoot 13 Nomsters I came in to the office early and switched as many M and N keys on keyboards as I could.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2024",
            "Author: Mark Vasilkov",
            "Competition-recognised entry"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/shoot-13-nomsters",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2024:shoot-13-nomsters",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 243,
        "slug": "wands-of-triskaidekai",
        "name": "Wands of Triskaidekai",
        "category": "arcade",
        "tagline": "A 2024 js13kGames entry by Richard Chung — under 13KB of pure craft.",
        "about": "Press :arrow_left: to move left, :arrow_right: to move right Press :arrow_up: to jump Press `C` to shoot fireballs Spikeballs can hurt you now Post-mortem (just after the deadline of js13k-2024) Triskaidekaphobia... I tried to remove bitECS from my build and well, a big chunk of space (~3kB) just appeared. So I decided to redo all of my game logic while also removing unnecessary mechanics. \n\nWands of Triskaidekai was submitted to the js13kGames 2024 competition by Richard Chung. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. But I realised that this game has to be movement-heavy because the mechanics are driven based on movements, or else nothing happens.",
        "howToPlay": "Move left and right with the arrow keys and jump with Up. Press C to fire at spikeballs and push them out of your path.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2024",
            "Author: Richard Chung",
            "Competition-recognised entry",
            "So I decided to redo all of my game logic while also removing unnecessary mechan"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/wands-of-triskaidekai",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2024:wands-of-triskaidekai",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 244,
        "slug": "salvadoran-reclamation-ms-13",
        "name": "Salvadoran Reclamation: MS-13",
        "category": "arcade",
        "tagline": "A 2024 js13kGames entry by IroncladDev — under 13KB of pure craft.",
        "about": "WASD or Arrow Keys to Move Mouse to aim, hold Left mouse button to attack E to pick up ammo and/or weapons from defeated enemies 1, 2, 3 to switch between weapons Right-click to quickly switch to and strike with your meelee weapon Ensure you have nix installed Run `nix develop` to open a devshell. At that moment, I had the impression that people who thought of game jam ideas were more evil than serial killers. Level design was also a challenge, but I managed to make it work in the end after playing them through many times and making sure they worked. \n\nSalvadoran Reclamation: MS-13 was submitted to the js13kGames 2024 competition by IroncladDev. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Salvadoran Reclamation is a 2D shooter/platformer game where you play as a soldier in El Salvador to take out the MS-13 gangs scattered across the country.",
        "howToPlay": "WASD or Arrow Keys to Move Mouse to aim, hold Left mouse button to attack E to pick up ammo and/or weapons from defeated enemies 1, 2, 3 to switch between weapons Right-click to quickly switch to and strike with your meelee weapon Ensure you have nix installed Run `nix develop` to open a devshell. At that moment, I had the impression that people who thought of game jam ideas were more evil than serial killers.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2024",
            "Author: IroncladDev",
            "Competition-recognised entry"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/salvadoran-reclamation-ms-13",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2024:salvadoran-reclamation-ms-13",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 245,
        "slug": "phantomicus",
        "name": "Phantomicus",
        "category": "arcade",
        "tagline": "A 2024 js13kGames entry by Cody Ebberson — under 13KB of pure craft.",
        "about": "Hunt ghosts through thirteen floors with a device called the Spook Siphon. Collect gold cubes to recharge it and search for keys to open locked doors. Your health resets when you reach the next floor.",
        "howToPlay": "Collect gold cubes to power the Spook Siphon. Press Space to activate it, capture ghosts and find keys to open doors. Press R to restart a floor.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2024",
            "Author: Cody Ebberson",
            "Competition-recognised entry",
            "In the past"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/phantomicus",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2024:phantomicus",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 248,
        "slug": "national-accident-day",
        "name": "National Accident Day",
        "category": "arcade",
        "tagline": "A 2024 js13kGames entry by Sayem Shafayet — under 13KB of pure craft.",
        "about": "On desktop, use the [Left/Right Arrow] keys move and [Up/Down Arrow] to accelerate or decelerate. National Accident Day An endless runner game for js13k 2024. You were supposed to give a speech at the National Accident Day, but you are very very late. \n\nNational Accident Day was submitted to the js13kGames 2024 competition by Sayem Shafayet. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. You need to make it there on time, but the traffic is horrible.",
        "howToPlay": "On desktop, use the [Left/Right Arrow] keys move and [Up/Down Arrow] to accelerate or decelerate. On mobile or desktop, use [DPad ← / → ] to move and [DPad Up / Down ] to accelerate or decelerate. Press F11 to toggle fullscreen.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2024",
            "Author: Sayem Shafayet",
            "Competition-recognised entry"
        ],
        "screenshots": [],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2024/games/national-accident-day",
        "licence": "GPL-3.0",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2024:national-accident-day",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2024",
        "featured": false
    },
    {
        "id": 252,
        "slug": "knight-dreams",
        "name": "Knight Dreams",
        "category": "arcade",
        "tagline": "Run across floating islands with a lance in hand.",
        "about": "Jani Nykänen built Knight Dreams for the 2023 js13kGames competition. The entire endless runner fits in 13 kilobytes, from the clouds above the floating platforms to the oversized lance the knight carries.",
        "howToPlay": "Keep the knight moving across the platforms for as long as you can. Check the title screen for controls before your first run.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2023",
            "Author: Jani Nykänen",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/knight-dreams.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/knight-dreams",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2023:knight-dreams",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": false
    },
    {
        "id": 254,
        "slug": "the-treasure-of-the-nibelungs",
        "name": "The Treasure of the Nibelungs",
        "category": "arcade",
        "tagline": "A 2023 js13kGames entry by Sebastian Dorn — under 13KB of pure craft.",
        "about": "Controls keyboard [W][A][S][D] or arrows keys to move [Enter] or [Space] to attack [E] to pick up items [Shift] to dodge roll [Escape] to pause/unpause GAMEPAD is also supported. js13k 2023: The Treasure of the Nibelungs Entry for the js13k competition of 2023. Theme: **13th Century** Spurred on by The Songs of the Nibelungs, many set off searching for the legendary treasure said to still lay hidden in the Rhine river. \n\nThe Treasure of the Nibelungs was submitted to the js13kGames 2023 competition by Sebastian Dorn. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk.",
        "howToPlay": "Controls keyboard [W][A][S][D] or arrows keys to move [Enter] or [Space] to attack [E] to pick up items [Shift] to dodge roll [Escape] to pause/unpause GAMEPAD is also supported.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2023",
            "Author: Sebastian Dorn",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/the-treasure-of-the-nibelungs.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/the-treasure-of-the-nibelungs",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2023:the-treasure-of-the-nibelungs",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": false
    },
    {
        "id": 257,
        "slug": "exit-the-castle",
        "name": "Exit the Castle",
        "category": "strategy",
        "tagline": "A 2023 js13kGames entry by Oliver Smith — under 13KB of pure craft.",
        "about": "Complete each level to choose an upgrade and improve your odds. WASD or arrow keys to move, mouse to aim and click to shoot MoDsama for the character sprites Frank Force for the ZzFX sound generator Timur Manyanov for tinyfont.js Exit the Castle is a game written in JavaScript and made for the 2023 edition of the js13kGames Competition entered into the Desktop category. \n\nExit the Castle was submitted to the js13kGames 2023 competition by Oliver Smith. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. You are trapped in the Sheriff of Nottingham's castle and must survive against his knights to make your way out.",
        "howToPlay": "Move with WASD or the arrow keys, aim with your mouse and click to shoot. Choose an upgrade after each level.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2023",
            "Author: Oliver Smith",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/exit-the-castle.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2023/games/exit-the-castle",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2023:exit-the-castle",
        "tags": [
            "13kb",
            "skill-based",
            "turn-based",
            "experimental"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2023",
        "featured": false
    },
    {
        "id": 264,
        "slug": "deathwish",
        "name": "Deathwish",
        "category": "arcade",
        "tagline": "A 2022 js13kGames entry by Miguel Ángel — under 13KB of pure craft.",
        "about": "Move around using the cursor keys and press R when you are stuck and want to retry the current level. well you can't be for sure if you don't complete the 13 amazing levels of this puzzle adventure! JS13K 2022 - DEATHWISH A game by Miguel Ángel Pérez Martínez. \n\nDeathwish was submitted to the js13kGames 2022 competition by Miguel Ángel. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Script to generate your own progress bar with unicode characters!",
        "howToPlay": "Move around using the cursor keys and press R when you are stuck and want to retry the current level.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2022",
            "Author: Miguel Ángel",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/deathwish.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/deathwish",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2022:deathwish",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": false
    },
    {
        "id": 265,
        "slug": "heart-of-the-gods",
        "name": "Heart of the Gods",
        "category": "arcade",
        "tagline": "A 2022 js13kGames entry by Benjamin Brown — under 13KB of pure craft.",
        "about": "js13k2022 Competition Entry Game: Heart of the Gods In this game you embark on the river Styx to defend the Heart of the Gods from the endless, hungry navy of the Underworld. Controls: Arrows/WAD to pilot vessel. \n\nHeart of the Gods was submitted to the js13kGames 2022 competition by Benjamin Brown. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk.",
        "howToPlay": "Turn with Left and Right, adjust speed with Up and Down and press Shift to boost. Use 1, 2 or 3 to spend supplies.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2022",
            "Author: Benjamin Brown",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/heart-of-the-gods.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/heart-of-the-gods",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2022:heart-of-the-gods",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": false
    },
    {
        "id": 266,
        "slug": "death-or-gloria",
        "name": "Death or Gloria",
        "category": "arcade",
        "tagline": "A 2022 js13kGames entry by Brian Hambley — under 13KB of pure craft.",
        "about": "A game for js13k 2022 Tony (you) is working late, again and due to his hard worked efforts is tired and falls asleep. Move Tony (You) using WASD or Arrows K to throw rock. Developed using Visual studio code Minified with Xem's JS13K-pack (https://xem.github.io/js13k-pack/) Game assets created with my own polygon editor \n\nDeath or Gloria was submitted to the js13kGames 2022 competition by Brian Hambley. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. The ground beneath you is unstable and the next step could be your last.",
        "howToPlay": "Move Tony (You) using WASD or Arrows K to throw rock. L and Move to drop breadcrumb.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2022",
            "Author: Brian Hambley",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/death-or-gloria.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/death-or-gloria",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2022:death-or-gloria",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": false
    },
    {
        "id": 267,
        "slug": "skeleathon",
        "name": "Skeleathon",
        "category": "arcade",
        "tagline": "A 2022 js13kGames entry by Eric Ros — under 13KB of pure craft.",
        "about": "A survival game where you kill enemies and build your skeleton army. Created for the js13kgames 2022 competition. Use F to fire your deadly magic. \n\nSkeleathon was submitted to the js13kGames 2022 competition by Eric Ros. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. how many waves are you able to survive?",
        "howToPlay": "Move and jump with the arrow keys. Press F to fire magic at enemies and build up your skeleton army.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2022",
            "Author: Eric Ros",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/skeleathon.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2022/games/skeleathon",
        "licence": "GPL-3.0",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2022:skeleathon",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2022",
        "featured": false
    },
    {
        "id": 270,
        "slug": "orbital-golfing",
        "name": "Orbital Golfing",
        "category": "arcade",
        "tagline": "Bend a golf shot around planets and let gravity do the work.",
        "about": "In Benjamin Brown’s Orbital Golfing, you launch your character toward the hole. Each planet pulls the shot off its initial line. Up to four players can share a lobby, and some holes offer a tempting detour through a coin.",
        "howToPlay": "Aim to one side of a planet and watch how far gravity bends your path. Collect a coin to stop moving and cut your stroke count before aiming again.",
        "keyFeatures": [
            "Planetary gravity shapes each shot",
            "Coins act as brakes and save strokes",
            "Lobbies for up to four players",
            "Desktop and mobile play"
        ],
        "screenshots": [
            "/screenshots/orbital-golfing.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/orbital-golfing",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:orbital-golfing",
        "tags": [
            "13kb",
            "physics",
            "sports",
            "multiplayer"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 274,
        "slug": "mars-short-adventure",
        "name": "Mars: Short Adventure",
        "category": "arcade",
        "tagline": "A 2021 js13kGames entry by Viktor Uhryn — under 13KB of pure craft.",
        "about": "Use WASD or Arrows for controlling; Use Space for making a shot; MARS: Short Adventure Small game created for `js13k` It's going to be really challenging to find all stars... \n\nMars: Short Adventure was submitted to the js13kGames 2021 competition by Viktor Uhryn. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk.",
        "howToPlay": "Use WASD or Arrows for controlling; Use Space for making a shot;",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2021",
            "Author: Viktor Uhryn",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/mars-short-adventure.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2021/games/mars-short-adventure",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2021:mars-short-adventure",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2021",
        "featured": false
    },
    {
        "id": 293,
        "slug": "regresso",
        "name": "Regresso",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by João Lopes — under 13KB of pure craft.",
        "about": "Regresso is a clicker game where you have a series of actions and tasks. My entry for the 2019 edition os JS13k game jam. Keep your crew well fed while you strugle your way through finding the resources to rebuild the caravel and get back to the sea. \n\nRegresso was submitted to the js13kGames 2019 competition by João Lopes. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. As the game progresses, you will find different actions are available to you.",
        "howToPlay": "Click available actions to gather supplies and feed the crew. Check for new actions as you collect materials to rebuild the ship.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: João Lopes",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/regresso.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/regresso",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2019:regresso",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 298,
        "slug": "saptcha",
        "name": "Saptcha",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by Konrad Linkowski — under 13KB of pure craft.",
        "about": "A game made for Js13kGames competition. The programmers didn't have time to code a real artificial intelligence so now you have to match the pictures with the given name to help websites test if the user is a Human or a malicious Robot. For each correct answer you earn points and you lose points for each mistake. \n\nSaptcha was submitted to the js13kGames 2019 competition by Konrad Linkowski. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Imagine that you are at the back of the Captcha system.",
        "howToPlay": "Select all images that look like the animal given by the name and than click verify.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: Konrad Linkowski",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/saptcha.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/saptcha",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "js13k:2019:saptcha",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 302,
        "slug": "back-down-the-tower",
        "name": "Back Down The Tower",
        "category": "arcade",
        "tagline": "A 2019 js13kGames entry by Quang-Thuy Hoang and Kevin Leong — under 13KB of pure craft.",
        "about": "Back Down The Tower In this game, you've most definitely defeated the boss, and you just need to go back down the tower to go home and buy groceries and walk your dog (groceries and dog not part of the game). Unfortunately, you've used a cheat code to get to the boss and all of the enemies and traps are still there. This was submitted to the JS13KGames 2019 contest Install kontra (https://straker.github.io/kontra/) Arrow keys to move [z] to grab and move gray boxes [esc] to restart Quang-Thuy Hoang (https://github.com/quangthuyhoang) Kevin Leong (https://github.com/kjleong) \n\nBack Down The Tower was submitted to the js13kGames 2019 competition by Quang-Thuy Hoang and Kevin Leong. It earned competition recognition. Like every js13k entry, the entire game — code, art, and audio — fits in 13 kilobytes, a constraint that rewards focused, clever design over bulk. Too bad the cheat code was a one-way ticket since it was bought from a shady cube.",
        "howToPlay": "Move with the arrow keys, attack with A and hold Z to move grey boxes. Descend seven floors, or press Escape to restart.",
        "keyFeatures": [
            "Built in under 13 kilobytes (code, art, audio)",
            "Submitted to js13kGames 2019",
            "Author: Quang-Thuy Hoang and Kevin Leong",
            "Competition-recognised entry"
        ],
        "screenshots": [
            "/screenshots/back-down-the-tower.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/back-down-the-tower",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2019:back-down-the-tower",
        "tags": [
            "13kb",
            "skill-based",
            "quick-fix",
            "experimental",
            "physics"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 303,
        "slug": "beat-bricks",
        "name": "Beat Bricks",
        "category": "arcade",
        "tagline": "Keep the ball in play and tap to the beat for stronger shots.",
        "about": "Beat Bricks pairs a brick breaker with a rhythm game. In Keith Karnage’s entry, following the ball is only half the challenge. While you steer the paddle under each rebound, listen for the beat to power up your next shot.",
        "howToPlay": "Move the paddle with your mouse or finger to catch the ball. Tap in time with the music to give your shots more power.",
        "keyFeatures": [
            "Mouse and touch controls",
            "Rhythm timing boosts shot power",
            "Three tapping patterns"
        ],
        "screenshots": [
            "/screenshots/beat-bricks.jpg"
        ],
        "sourceName": "js13kGames",
        "sourceUrl": "https://js13kgames.com/2019/games/beat-bricks",
        "licence": "source-available",
        "licenceStatus": "source-available",
        "sourceKey": "js13k:2019:beat-bricks",
        "tags": [
            "13kb",
            "rhythm",
            "timing",
            "skill-based"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "2019",
        "featured": false
    },
    {
        "id": 349,
        "slug": "ancient-beast",
        "name": "Ancient Beast",
        "category": "strategy",
        "tagline": "Summon strange creatures for tactical battles on a compact hex arena.",
        "about": "Ancient Beast is a turn-based strategy game created by Freezing Moon and an international open-source community. Players assemble creatures with distinct movement and ability kits, then fight across hexagonal arenas in local, online or bot-supported matches. The official browser client is the project's primary way to play.",
        "howToPlay": "Start a match, select creatures and take turns moving across the hex grid. Spend each unit's available actions on positioning and abilities, coordinate attacks, and eliminate the opposing player's forces.",
        "keyFeatures": [
            "Hex-grid tactical combat",
            "Distinct summonable creatures",
            "Bot and multiplayer modes",
            "Community-developed art and audio"
        ],
        "screenshots": [],
        "sourceName": "Freezing Moon",
        "sourceUrl": "https://play.ancientbeast.com/",
        "licence": "AGPL-3.0",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:FreezingMoon/AncientBeast",
        "tags": [
            "turn-based",
            "open-source",
            "classic"
        ],
        "addedDate": "2026-07-08",
        "releaseDate": "unknown",
        "featured": false
    },
    {
        "id": 1657,
        "slug": "openpanzer",
        "name": "OpenPanzer",
        "category": "strategy",
        "tagline": "Command historical units through turn-based campaigns on a hex battlefield.",
        "about": "OpenPanzer is Nicu Pavel's HTML5 turn-based strategy game inspired by classic Panzer General campaigns. It runs in desktop and mobile browsers, combining hex-grid movement, varied unit classes, objectives and persistent campaign progression. The official site hosts both the game and its project documentation.",
        "howToPlay": "Choose a campaign and deploy your available units. Move and attack on the hex map while watching terrain, range, strength and remaining turns. Capture the required objectives before the scenario deadline to continue the campaign.",
        "keyFeatures": [
            "Historical turn-based campaigns",
            "Hex-grid movement and combat",
            "Many unit classes and scenarios",
            "Desktop and mobile browser support"
        ],
        "screenshots": [],
        "sourceName": "Nicu Pavel",
        "sourceUrl": "https://www.linuxconsulting.ro/openpanzer/",
        "licence": "GPL-2.0",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:nicupavel/openpanzer",
        "tags": [
            "open-source",
            "quick-fix",
            "classic",
            "physics"
        ],
        "addedDate": "2026-07-16",
        "releaseDate": "unknown",
        "featured": false,
        "_source": "github",
        "_repo": "nicupavel/openpanzer"
    },
    {
        "id": 3001,
        "slug": "zombie-survival-fps",
        "name": "Zombie Survival FPS",
        "category": "action",
        "tagline": "Fight escalating zombie waves with two weapons in a browser-based 3D FPS.",
        "about": "Zombie Survival FPS is a compact first-person wave survival game by Apoorv Darshan, built for modern browsers with Three.js. Its central loop is direct: enter the arena, keep moving, and survive increasingly difficult groups of zombies. The opposition is split into four types—normal zombies, runners, tanks, and brutes—so later waves demand more than simply holding the trigger. Faster enemies pressure your movement while tougher variants absorb attention and ammunition.\n\nThe weapon system creates the main resource decision. The rifle has unlimited ammunition and remains dependable throughout a run, while the machine gun is faster but begins with a limited reserve of 150 rounds. Additional machine-gun ammunition appears as collectible packs, encouraging calculated movement through dangerous parts of the arena. A radar, health display, weapon sounds, and pause control keep the action readable without adding a complicated setup. It is an open-source MIT project and runs directly from the developer's published web build.",
        "howToPlay": "Use WASD or the arrow keys to move and the mouse to look around the arena. Fire the current weapon with the left mouse button. The right mouse button switches between the unlimited-ammo rifle and the machine gun, which has a limited ammunition supply. Press Escape when you need to pause.\n\nKeep moving rather than backing into a fixed corner, because runners can close distance quickly while tanks and brutes take longer to defeat. Use the rifle during manageable parts of a wave so the machine gun remains available when several dangerous targets arrive together. Watch the radar and health display, and plan a safe route toward ammunition packs before the machine gun runs dry. The game requires a modern browser with WebGL, Web Audio, and mouse input.",
        "keyFeatures": [
            "Endless waves with rising difficulty",
            "Four zombie types: normal, runner, tank, and brute",
            "Unlimited rifle plus limited-ammo machine gun",
            "Radar, health display, ammo pickups, and pause control",
            "Open-source Three.js project under the MIT licence"
        ],
        "screenshots": [],
        "sourceName": "Apoorv Darshan",
        "sourceUrl": "https://zombie-game.apoorvdarshan.com/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:apoorvdarshan/zombie-game",
        "tags": [
            "shooter",
            "survival",
            "skill-based",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "unknown",
        "featured": false
    },
    {
        "id": 3002,
        "slug": "nyan-bomber",
        "name": "Nyan Bomber",
        "category": "puzzle",
        "tagline": "Plant seed bombs, trap garden pests, and restore a colorful 3D garden.",
        "about": "Nyan Bomber is a 3D action-puzzle game by Yamawaki Shota and NekoDev Studio. You control a cat defending Grandpa Nyan's secret garden from a mole army, but defeating enemies is only part of the objective. Every seed bomb also grows flowers across its blast path, turning territorial recovery into a visible scoring system. A successful run therefore balances enemy control with the garden's regeneration percentage rather than treating every bomb as a simple attack.\n\nChain explosions multiply the score, while collectible green items supply vine traps that hold enemies in place for three seconds. The game includes a tutorial, multiple stages, character selection, and a final fight with Commander Drill Mole. Players can also switch between an angled isometric camera and a direct top-down view, which is useful when planning blast lines around obstacles. The browser release uses Three.js for its 3D presentation and is published from the developer's MIT-licensed GitHub project.",
        "howToPlay": "Move with WASD or the arrow keys. Press Space to place a seed bomb; it explodes after three seconds and shows its blast range beforehand. Shift performs a short dash with a three-second cooldown. When you have collected a green item, press X to place a vine trap that binds an enemy for three seconds. Press C to switch between isometric and top-down cameras, and use Escape or P to pause.\n\nBegin with the tutorial and learn how walls shape each explosion before attempting long chains. Place bombs where their flower trails reclaim several empty tiles, then move outside the previewed blast area. Vine traps can hold a mole inside an explosion or create time to escape. Saving the dash until a route is blocked is safer than spending it immediately.",
        "keyFeatures": [
            "Seed bombs both defeat enemies and grow flowers",
            "Chain explosions multiply the score",
            "Vine traps temporarily bind garden pests",
            "Tutorial, multiple stages, and a boss battle",
            "Switchable isometric and top-down cameras"
        ],
        "screenshots": [],
        "sourceName": "NekoDev Studio / Yamawaki Shota",
        "sourceUrl": "https://nyan-bomber-game-app.web.app/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:imshota1009/nyan-bomber",
        "tags": [
            "physics",
            "skill-based",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "unknown",
        "featured": false
    },
    {
        "id": 3003,
        "slug": "neon-velocity",
        "name": "Neon Velocity",
        "category": "racing-sports",
        "tagline": "Dodge traffic and build near-miss multipliers on a neon 3D highway.",
        "about": "Neon Velocity is a cyberpunk endless racing game by Bhanu Pratap Saini, rendered in Three.js and designed for both desktop and mobile browsers. The car moves through a neon highway filled with traffic, leaving the player to steer, protect a three-point shield, and keep a score multiplier alive for as long as possible. Passing vehicles at close range awards near-miss bonuses, so the safest line is not always the most valuable one.\n\nA rechargeable nitro meter adds a second layer to each decision. Boosting grants temporary invincibility and a magnet effect, allowing the car to smash through hazards and attract useful pickups. Green repair cubes restore one shield point, while successful near misses and boosted collisions feed a multiplier that can climb to ten times the base score. Dynamic lighting and a day-night cycle give the otherwise focused survival loop some visual variation. The project is an open-source MIT release built with vanilla JavaScript, HTML5 Canvas, CSS, and Three.js.",
        "howToPlay": "On desktop, use the left and right arrow keys to steer through traffic. Hold Space to activate nitro while the boost meter has charge. On mobile, tap the left or right side of the screen to steer. Your vehicle begins with three shield points; green cubes repair one point, and collisions consume protection unless nitro is active.\n\nUse ordinary steering to collect repair cubes and preserve nitro for dense traffic. Passing close to another vehicle earns a near-miss bonus and helps maintain the score multiplier, but clipping it can end the run, so approach from a lane with room to escape. During nitro, the car becomes temporarily invincible and gains a magnet effect. That is the best time to cross a crowded section or collect several pickups in succession.",
        "keyFeatures": [
            "Endless 3D highway with neon cyberpunk visuals",
            "Rechargeable nitro with invincibility and magnet effects",
            "Near-miss scoring and a multiplier up to 10x",
            "Three-point shield with collectible repair cubes",
            "Desktop keyboard and mobile touch controls"
        ],
        "screenshots": [
            "/screenshots/neon-velocity-1.png",
            "/screenshots/neon-velocity-2.png"
        ],
        "sourceName": "Bhanu Pratap Saini",
        "sourceUrl": "https://bhanu2006-24.github.io/neon-velocity/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:bhanu2006-24/neon-velocity",
        "tags": [
            "racing",
            "skill-based",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "unknown",
        "featured": false
    },
    {
        "id": 3004,
        "slug": "fractured-flicks",
        "name": "Fractured Flicks",
        "category": "puzzle",
        "tagline": "Reassemble a moving video by rotating and dragging its scattered pieces.",
        "about": "Fractured Flicks is a browser jigsaw game by M.S.T.O.P. that replaces the usual still photograph with a moving video. The image continues to play across every fragment while the board is scrambled, so motion becomes both a distraction and a clue. Matching colors alone is rarely enough: players can follow an object across neighboring pieces, compare the direction of movement, and use repeating edges to reconstruct the original frame.\n\nEach piece can be rotated as well as repositioned, creating a more demanding spatial problem than a standard drag-and-drop jigsaw. The interface stays deliberately small, with tapping used for rotation and a held drag used for movement. That makes the game approachable on pointer and touch devices without filling the screen with control buttons. Pixi.js handles the visual composition, pixi-sound provides audio support, and the video content is delivered through AWS S3. The source is available from the author's GitHub repository under the BSD 2-Clause licence.",
        "howToPlay": "Tap a puzzle piece to rotate it. To move a piece, press or tap and hold, then drag it to a new position before releasing. Your objective is to rebuild the original rectangular video while the footage continues playing across the separated fragments.\n\nStart by looking for pieces with clear outer borders, corners, or distinctive moving subjects. Rotate those into a plausible orientation before arranging the interior. Motion can reveal relationships that a single frame hides: if an object exits one fragment on the right, look for another fragment where it enters from the left at the same height. Move likely neighbors together temporarily, then revise the group if their edges or motion do not align. Solving the border first reduces the number of possible positions for the remaining pieces.",
        "keyFeatures": [
            "Jigsaw puzzle built from continuously playing video",
            "Pieces can be both rotated and repositioned",
            "Simple tap and hold-drag controls",
            "Motion provides additional visual matching clues",
            "Open-source Pixi.js project under BSD-2-Clause"
        ],
        "screenshots": [
            "/screenshots/fractured-flicks.gif"
        ],
        "sourceName": "M.S.T.O.P.",
        "sourceUrl": "https://mstop4.github.io/fractured-flicks/",
        "licence": "BSD-2-Clause",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:mstop4/fractured-flicks",
        "tags": [
            "physics",
            "brain-burner",
            "relaxing",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "unknown",
        "featured": false
    },
    {
        "id": 3005,
        "slug": "wallbrawl",
        "name": "WallBrawl",
        "category": "action",
        "tagline": "Build a platform arena around your room, then fight a friend on the same screen.",
        "about": "WallBrawl is a two-player stick-figure fighting game by Giorgos N., designed to turn an ordinary wall into a playable arena with a projector. A built-in editor lets players draw boxes, circles, walls, and freeform polygons over real shelves, sofas, frames, or other surfaces. Those shapes become platforms, hazards, or trampolines, while four-corner calibration adjusts the projected picture to fit the physical space. A projector is optional, so the same editor and battles work on a normal browser screen.\n\nEach fighter can punch, collect falling weapon crates, and use pistols, uzis, or shotguns. Players may also upload and crop a photo for each character's head. Matches award a point to the last fighter standing, and the first player to five points wins. Keyboard and Gamepad API controls support local play from one machine, while arenas save in localStorage and can be exported as JSON. The dependency-free HTML5 Canvas project is published under the MIT licence.",
        "howToPlay": "Create or edit an arena before starting the fight. Use the toolbar to place solid platforms, deadly shapes, bouncy surfaces, and both player spawn points. Press C to calibrate the four projected corners, then choose Fight or press Enter. Player one moves with A and D, jumps with W or Space, attacks with F, and aims down with S. Player two uses the left and right arrows, jumps with Up, attacks with L or period, and aims down with Down. A gamepad can use the left stick, A to jump, and X or the right trigger to attack.\n\nPunch while unarmed or collect a falling weapon crate. Falling off or taking a fatal hit gives the surviving player a point; the first to five wins. Use Esc to return to the editor and G to hide editor geometry during projection.",
        "keyFeatures": [
            "Two-player local fighting with keyboard and gamepad controls",
            "Freeform arena editor with platforms, hazards, and trampolines",
            "Four-corner projection calibration for real rooms",
            "Photo head customization and multiple weapon types",
            "Saved arenas with JSON import and export"
        ],
        "screenshots": [
            "/screenshots/wallbrawl.png"
        ],
        "sourceName": "Giorgos N.",
        "sourceUrl": "https://giorgosn.github.io/wallbrawl/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:giorgosn/wallbrawl",
        "tags": [
            "couch-co-op",
            "multiplayer",
            "physics",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-07-06",
        "featured": false
    },
    {
        "id": 3006,
        "slug": "sokoban-projekti",
        "name": "Sokoban",
        "category": "puzzle",
        "tagline": "Push every warehouse crate onto a target across 50 increasingly difficult levels.",
        "about": "Sokoban is Gregor's browser implementation of the classic warehouse puzzle, presented with custom pixel art and an HTML5 Canvas interface. The objective is familiar but demanding: walk around a compact maze and push every crate onto a marked target. Crates can only be pushed, never pulled, so a single careless move can leave one trapped against a wall or in a corner. Fifty levels progress from introductory layouts to boards that require longer sequences and deliberate planning.\n\nThe game records time, total moves, and crate pushes for each level, giving players several ways to improve a completed solution. A level selector permits revisiting any stage, while automatic saving preserves progress between sessions. Undo and restart controls make experimentation less punishing when a route fails. The interface supports keyboard arrows and virtual touch buttons, adapts to desktop and mobile screens, and includes multiple interface languages, sound effects, and music controls. The developer publishes the complete JavaScript and SCSS source on GitHub under the MIT licence.",
        "howToPlay": "Move the warehouse keeper with the arrow keys on a keyboard or the on-screen direction buttons on a touch device. Walk into a crate to push it one square, provided the square beyond it is empty. Complete the level by placing every crate on a marked goal tile. The game tracks your elapsed time, moves, and pushes, and saves completed stages automatically.\n\nBefore moving a crate, inspect the squares behind and beside it. A crate pushed into a non-goal corner usually cannot be recovered because the player cannot pull it back. Work backward from the targets and preserve walking routes that let you reach the correct side of each box. Use Undo after a mistaken push instead of repeating an entire solution, or Restart when the board is no longer recoverable. The level selector lets you practice any unlocked layout independently.",
        "keyFeatures": [
            "Fifty warehouse puzzles from beginner to expert",
            "Move, push, time, and completion tracking",
            "Keyboard and mobile touch controls",
            "Undo, restart, level selection, and automatic saving",
            "Custom pixel art with multilingual interface support"
        ],
        "screenshots": [
            "/screenshots/sokoban-projekti.webp"
        ],
        "sourceName": "Gregor",
        "sourceUrl": "https://sokoban.projekti.info/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:klevze/sokoban",
        "tags": [
            "turn-based",
            "brain-burner",
            "classic",
            "skill-based",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2025-04-19",
        "featured": false
    },
    {
        "id": 3007,
        "slug": "hooping",
        "name": "Hooping",
        "category": "racing-sports",
        "tagline": "Solve six deterministic basketball shots with one attempt allowed per level.",
        "about": "Hooping is a compact basketball challenge by douvy built around repeatable physics rather than random bounces. A run contains six levels, and each level gives the player one ball. Making the basket advances to the next setup, while a miss sends the run back to the beginning. That harsh reset makes every successful shot part of a sequence that must eventually be reproduced under pressure.\n\nShots are created by dragging away from the ball and releasing, with a longer pull producing more power. Because the simulation is deterministic, the same drag direction and distance always create the same trajectory and bounce. The player can therefore study each failure, adjust the next attempt, and develop a reliable answer instead of waiting for luck. A repeat control can replay the exact previous shot, which is useful when a known solution appears again during practice. The game's source, physics tests, and level-solvability checks are available in the author's MIT-licensed GitHub repository.",
        "howToPlay": "Press or touch anywhere in the play area, drag backward to set the shot, and release to launch the ball. Pulling farther increases power, while the angle of the drag controls the launch direction. You receive one shot on each of the six levels. Score to advance; miss and the run restarts from level one. Press Space when you want to repeat the exact parameters of your previous shot.\n\nTreat every attempt as information. Watch whether the ball falls short, travels too far, or reaches the rim at the wrong angle, then change only a small part of the next drag. Since the physics contain no random variation, a successful motion remains a valid solution. Learn the early levels consistently before concentrating on later shots, because completing the game requires executing all six solutions in one uninterrupted run.",
        "keyFeatures": [
            "Six one-shot basketball levels in a single run",
            "Deterministic physics with repeatable trajectories",
            "Drag distance and angle control every shot",
            "Space key repeats the exact previous attempt",
            "Open-source level and physics verification tests"
        ],
        "screenshots": [
            "/screenshots/hooping.png"
        ],
        "sourceName": "douvy",
        "sourceUrl": "https://hooping.io/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:douvy/hooping",
        "tags": [
            "sports",
            "physics",
            "skill-based",
            "quick-fix",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-07-08",
        "featured": false
    },
    {
        "id": 3009,
        "slug": "slashsaber",
        "name": "SlashSaber",
        "category": "action",
        "tagline": "Sweep a sword through incoming targets and respect their required slash directions.",
        "about": "SlashSaber is an endless first-person sword game by honzaap, built with Three.js and Vue. Targets travel toward the player through a dark three-dimensional space, and the mouse becomes the blade. The basic action is easy to understand—move the pointer through an obstacle to cut it—but directional markings complicate the rhythm. Some targets accept a slash from any angle, while others must be cut along a specified direction, turning each approach into a brief recognition and execution test.\n\nMissing a target is not immediately fatal. The run ends after three obstacles reach the player, providing a small margin for error while the pace and score continue to build. Visual sparks, sword motion, and a focused interface keep attention on the next incoming shape rather than menus or upgrades. The endless structure makes it suitable for short score attempts as well as repeated practice, with improvement coming from cleaner mouse paths and quicker reading. The complete browser implementation is available from the developer under the Creative Commons Attribution 4.0 licence.",
        "howToPlay": "Move the mouse to guide the sword and sweep the pointer through each approaching obstacle. Read the symbol or orientation on directional targets before cutting: those objects only count when the slash travels along the required direction. Ordinary obstacles can be cut with any clear stroke. If an object passes the sword and reaches you, it consumes one of three allowed misses. The run ends when all three are gone.\n\nKeep the pointer near the center after each cut so the next target can be reached with a short movement. Use deliberate straight strokes instead of circling across the screen, especially when several directional targets arrive close together. Read the next obstacle while completing the current slash, but do not begin too early and cross it from the wrong side. The objective is to survive and extend the score for as long as possible.",
        "keyFeatures": [
            "Mouse-controlled 3D sword movement",
            "Directional targets that require correctly angled slashes",
            "Endless scoring loop with three allowed misses",
            "Focused Three.js visuals and impact effects",
            "Open source under Creative Commons Attribution 4.0"
        ],
        "screenshots": [
            "/screenshots/slashsaber.webp"
        ],
        "sourceName": "honzaap",
        "sourceUrl": "https://honzaap.github.io/SlashSaber/",
        "licence": "CC-BY-4.0",
        "licenceStatus": "osi-approved",
        "tags": [
            "survival",
            "skill-based",
            "quick-fix",
            "minimal",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2023-06-04",
        "featured": false,
        "sourceKey": "github:honzaap/slashsaber"
    },
    {
        "id": 3010,
        "slug": "black-trigram",
        "name": "Black Trigram",
        "category": "simulation",
        "tagline": "Practice Korean martial arts through stances, anatomical targeting, and reactive combat.",
        "about": "Black Trigram is Hack23 AB's browser-based Korean martial arts combat simulator. Its fighting system organizes techniques around the eight I Ching trigrams, each associated with a different tactical emphasis such as force, joint manipulation, precision, defense, or countering. Players can select among five fighter archetypes and target a detailed set of anatomical vital points rather than relying on a small list of generic attacks.\n\nThe simulation tracks damage across body regions and connects injuries to pain, consciousness, breathing, balance, mobility, and combat readiness. Stance choice therefore changes more than animation: it affects available techniques, targeting bonuses, defensive posture, and exposure to counterattacks. Training modules document Korean terminology and let players explore the system through desktop controls or a mobile interface with a virtual pad, action buttons, stance wheel, gestures, and haptic feedback. The React and Three.js project publishes its implementation, test plans, controls reference, and asset documentation under the Apache 2.0 licence.",
        "howToPlay": "Move with WASD or the arrow keys. Press number keys 1 through 8 to select one of the eight trigram stances, then press Space to execute the current technique. B raises the guard, V toggles the anatomical vital-point targeting overlay, and Escape or M opens the pause or intro controls. Choose a stance whose strengths match the target area and watch the combat-readiness display for accumulated injuries.\n\nOn mobile, use the virtual directional pad at the lower left, the Attack and Block buttons at the lower right, and the central stance wheel. Swipe right to advance, left to retreat, up for a high attack, or down for a low attack; a two-finger tap toggles vital-point mode. Avoid repeating exposed attacks, because the opponent can recognize limb openings and counter. Change stance when damage restricts movement or makes the current approach unsafe.",
        "keyFeatures": [
            "Eight trigram stances with distinct tactical roles",
            "Five fighter archetypes and 70 anatomical target points",
            "Body-region injury, pain, balance, and consciousness simulation",
            "Keyboard, touch, gesture, and haptic control schemes",
            "Extensive open-source controls and combat documentation"
        ],
        "screenshots": [
            "/screenshots/black-trigram.png"
        ],
        "sourceName": "Hack23 AB",
        "sourceUrl": "https://blacktrigram.com/",
        "licence": "Apache-2.0",
        "licenceStatus": "osi-approved",
        "tags": [
            "sandbox",
            "skill-based",
            "hardcore",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2025-05-26",
        "featured": false,
        "sourceKey": "github:hack23/blacktrigram"
    },
    {
        "id": 3011,
        "slug": "ugh-guys",
        "name": "Shadow of the Watchers",
        "category": "strategy",
        "tagline": "Command one of three asymmetric factions in a procedural browser RTS.",
        "about": "Shadow of the Watchers is a real-time strategy game by ATXGreene set in a mythic pre-flood world. Three asymmetric factions approach each match differently: the Covenant Cities balance economy and defense, the Watcher Remnant fields elite units and forbidden technologies, and the Nephilim Clans emphasize powerful melee forces and base destruction. Each side has its own units, buildings, costs, upgrades, and route toward victory rather than sharing a recolored roster.\n\nMatches combine resource gathering, construction queues, technology upgrades, army supply, scouting, and combat against an AI opponent. Procedural terrain changes the map between games, while fog of war separates explored ground from currently visible areas. Units navigate with A-star pathfinding and physical separation, and neutral guards protect valuable resource nodes before returning to their posts. A minimap, control groups, attack-move command, rally points, and camera rotation give the browser interface the familiar tools expected from a desktop RTS. All visual assets are generated procedurally, and the complete Three.js project is released under CC0.",
        "howToPlay": "Left-click a unit or building to select it, or left-drag a box around several units. Right-click the terrain to move, a resource to gather, an enemy to attack, a construction site to resume work, or a destination to set a rally point. Pan with WASD, the arrow keys, or the screen edge. Rotate with Q and E or middle-mouse dragging, zoom with the wheel, and press H to center the camera on your base.\n\nSelect a worker and press B to open construction choices; Escape cancels placement. F issues attack-move and X orders selected units to stop. Hold Ctrl with a number to assign a control group, then press that number to recall it. Build workers and secure nearby resources before committing to expensive technology. Scout through fog of war, identify the enemy faction, and choose units that exploit its weaknesses rather than producing one army composition every match.",
        "keyFeatures": [
            "Three asymmetric factions with unique units and technology trees",
            "Resource economy, construction, upgrades, supply, and AI opponent",
            "Procedural terrain with fog of war and minimap",
            "A-star unit pathfinding and neutral resource guards",
            "RTS control groups, rally points, camera rotation, and attack-move"
        ],
        "screenshots": [
            "/screenshots/ugh-guys.jpg"
        ],
        "sourceName": "ATXGreene",
        "sourceUrl": "https://atxgreene.github.io/Ugh-Guys-/",
        "licence": "CC0-1.0",
        "licenceStatus": "osi-approved",
        "tags": [
            "rts",
            "procedurally-generated",
            "hardcore",
            "skill-based",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-06-12",
        "featured": false,
        "sourceKey": "github:atxgreene/ugh-guys-"
    },
    {
        "id": 3012,
        "slug": "swiishh",
        "name": "SWIISHH",
        "category": "racing-sports",
        "tagline": "Shoot physics-driven free throws with a webcam gesture, mouse, or touchscreen.",
        "about": "SWIISHH is Rayhan Taufik Ridha's browser basketball game built around hand-tracked free throws. In camera mode, MediaPipe recognizes a pinch or closed fist as grabbing the ball, follows the player's hand while aiming, and releases the shot when the hand flicks upward and opens. Camera processing stays on the device, and the game also provides an equivalent mouse and touch mode for players who do not want to grant webcam access.\n\nThe ball simulation models aerodynamic drag, lift from backspin, spin-sensitive rim and floor bounces, a physical backboard, and a responsive net. A clean swish awards three points while a shot that touches the rim or glass before dropping scores two. The scoreboard tracks streaks, accuracy, and a locally saved high score. Optional aim assistance compensates for noisy hand tracking without replacing the player's chosen arc or sideways motion. The zero-runtime-dependency TypeScript project includes headless physics tests and is published under the MIT licence.",
        "howToPlay": "Choose camera mode and allow webcam access, or select mouse and touch mode. With the camera, pinch your thumb and index finger together—or close your fist—to grab the ball. Move your hand to aim, then flick upward and open it to shoot. Faster flicks create more power, while sideways motion adds aim and spin. In pointer mode, press the ball, drag to aim, then flick upward and release.\n\nA swish scores three points; a made basket off the rim or backboard scores two. Build a streak and improve the accuracy shown on the LED scoreboard. Press P or Escape to pause, M to mute, R to request a new ball, and H for help. If tracking is unreliable, improve the lighting, keep the whole hand in frame, or switch to pointer mode. Aim assist can be disabled for fully raw physics.",
        "keyFeatures": [
            "Webcam hand tracking plus mouse and touch shooting",
            "Drag, Magnus lift, spin, rim, backboard, and net physics",
            "Swish bonuses, streaks, accuracy, and locally saved high score",
            "Optional aim assistance and front or rear camera selection",
            "On-device camera processing with an MIT-licensed TypeScript source"
        ],
        "screenshots": [
            "/screenshots/swiishh.png"
        ],
        "sourceName": "Rayhan Taufik Ridha",
        "sourceUrl": "https://swiishh.sindbug.com/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "sports",
            "physics",
            "skill-based",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-06-12",
        "featured": false,
        "sourceKey": "github:rayhantr/swiishh"
    },
    {
        "id": 3013,
        "slug": "hexkingdom",
        "name": "Hexkingdom",
        "category": "strategy",
        "tagline": "Match hexagonal landscapes, grow an economy, research technology, and defend a living realm.",
        "about": "Hexkingdom is an independent tile-building strategy game by Leks2000. Each turn begins with a hexagonal landscape tile containing edges such as forest, field, river, mountain, village, or hills. Placing it beside compatible terrain scores points, while larger matching clusters, complete alignments, and placement chains increase the reward. The board is more than a static score puzzle: placed tiles evolve over time as crops grow, trees thicken, roads gain bridges, construction advances, and settlements expand into towns, cities, and castles.\n\nBuildings produce wood, stone, food, gold, and influence, with trade structures automatically selling surplus and caravans paying for completed journeys. Research spans agriculture, mining, trade, engineering, military development, warfare, and production tools. Population needs and stability affect the economy, while barracks and garrisons recruit swordsmen, archers, and knights for border conflicts. Rival factions can expand, raid, capture territory, and lose land in return. The game auto-saves its grid, economy, research, armies, score, and random sequence locally. Its source is published under the MIT licence.",
        "howToPlay": "Left-click to place the tile in hand or select a tile already on the board. Press R or right-click to rotate the current tile, and V to shuffle its edge arrangement. Match terrain edges whenever possible to build clusters and scoring chains, then use the resulting land and buildings to generate resources, research upgrades, and support an army.\n\nDrag with the left mouse button to pan the camera. Right-drag, middle-drag, or Shift-drag rotates the view; the mouse wheel or pinch gesture zooms toward the pointer. WASD and the arrow keys also pan, while Q and E rotate the camera in sixty-degree steps. Watch food and stability as the population grows, maintain roads for trade, and reinforce border tiles before hostile factions raid them. Recruit suitable units before attacking an enemy border, because a failed battle costs troops while a victory adds the captured tile to your kingdom.",
        "keyFeatures": [
            "Hex-tile placement with edge matching, clusters, and score chains",
            "Evolving terrain, construction, settlements, roads, and bridges",
            "Resource production, automatic trade, research, and kingdom tiers",
            "Recruitable armies and territory conflict against expanding factions",
            "Local auto-save for the complete deterministic game state"
        ],
        "screenshots": [
            "/screenshots/hexkingdom.gif"
        ],
        "sourceName": "Leks2000",
        "sourceUrl": "https://leks2000.github.io/Hexkingdom/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "turn-based",
            "procedurally-generated",
            "sandbox",
            "relaxing",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-07-03",
        "featured": false,
        "sourceKey": "github:leks2000/hexkingdom"
    },
    {
        "id": 3014,
        "slug": "litomysl-race",
        "name": "Litomyšl Race",
        "category": "racing-sports",
        "tagline": "Race through a Czech town, clear ten checkpoints, collect upgrades, and survive hazards.",
        "about": "Litomyšl Race is a two-player browser racing game by tjhavranek, created around the streets and landmarks of Litomyšl in the Czech Republic. Blue and orange cars compete from start to finish through ten ordered checkpoints, while bombs, crashes, projectiles, roaming Smetana characters, and other hazards threaten each driver's two lives. Nine recognizable local buildings can take visible damage as the race unfolds, giving the compact course an unusually specific setting.\n\nThe first input selects the play format. Keyboard input starts a shared-keyboard race for two people, while beginning with mouse or touch pits player one against a computer-controlled second car. Cow pickups grant five seconds of invulnerability and permanently upgrade ordinary bullets into area-damage rockets, though collecting one briefly slows the car. A five-second opening grace period prevents immediate firing, and a global top-ten leaderboard records qualifying finishes. The project uses synthesized audio rather than bundled samples, supports mobile landscape and fullscreen play, and publishes its source under the MIT licence.",
        "howToPlay": "Wait for the countdown, then drive through all ten checkpoints in order before crossing the finish line. Player one accelerates with W, brakes or reverses with S, steers with A and D, and fires with E after the five-second safe start. Player two uses the arrow keys, with Enter or Right Control to fire. Space starts or restarts a race and Escape returns to the menu.\n\nFor a one-player game, begin with the mouse or touchscreen before pressing any key. Hold to accelerate, steer toward the pointer, and double-click or double-tap to fire while the computer drives the other car. Avoid bombs, bullets, crashes, and roaming hazards because each hit costs a life. Chase a cow when the route is safe: it briefly slows you, but provides temporary invulnerability and upgrades the weapon to rockets for the rest of the race.",
        "keyFeatures": [
            "Shared-keyboard two-player racing or single-player against a bot",
            "Ten ordered checkpoints through a Litomyšl-inspired course",
            "Two-life damage system with bombs, hazards, bullets, and rockets",
            "Temporary invulnerability and permanent weapon upgrade pickups",
            "Destructible landmarks and a global top-ten leaderboard"
        ],
        "screenshots": [
            "/screenshots/litomysl-race.png"
        ],
        "sourceName": "tjhavranek",
        "sourceUrl": "https://tjhavranek.github.io/race/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "racing",
            "couch-co-op",
            "multiplayer",
            "skill-based",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-01-31",
        "featured": false,
        "sourceKey": "github:tjhavranek/race"
    },
    {
        "id": 3015,
        "slug": "isekai-gemcraft",
        "name": "Isekai Gemcraft",
        "category": "simulation",
        "tagline": "Cut and polish virtual gemstones with angles, index gears, depth stops, and real planar geometry.",
        "about": "Isekai Gemcraft is Penny Yu's browser faceting simulator, presenting a magical workshop around mechanics drawn from a physical gemstone-cutting machine. Players choose a crystal, mount the rough stone, set a tilt angle between zero and ninety degrees, rotate it through a 96-tooth index gear, and press it against a grinding lap. Cutting uses real-time convex polytope clipping, so every resulting facet remains planar rather than being approximated with voxels or decorative textures.\n\nFive guided designs range from a seventeen-facet tutorial stone to round brilliant, Asscher, Portuguese, and trillion cuts. Diagram steps specify the required angle, index, and depth, with compass rings and optional symmetric-array actions assisting repetitive facets. Free-cutting mode removes the guide for open experimentation. Players can change coarse, fine, and polishing laps, tint stones with solid or two-tone colors, adjust lighting, submit finished work for appraisal, and preserve stones in a daily collection with favorites and JSON import or export. The bilingual, touch-capable single-file Three.js project is released under GPL-3.0.",
        "howToPlay": "Choose a rough stone and start with the Simple Sun tutorial if you are unfamiliar with faceting. Use the protractor control to set the tilt angle and the 96-position index gear to rotate the stone. Set the target depth, then press and hold the grinding control; the view is intentionally masked while material is removed. Release to inspect the new facet. A longer press cuts deeper until the depth stop reaches its target.\n\nFollow each diagram's angle, index, and lap instructions, using the compass rings or symmetric-array action when several equivalent facets are required. Begin with a coarse lap, refine the surfaces with a fine lap, and finish with polish before submitting the gem for appraisal. Three rewind charges can undo early mistakes; after they are spent, later cuts remain permanent. Free-cutting mode removes diagram safeguards for custom shapes.",
        "keyFeatures": [
            "Real-time convex geometry produces genuinely planar gemstone facets",
            "Tilt, 96-tooth index gear, grinding time, and depth-stop controls",
            "Five guided cuts ranging from 16 to 97 designed facets",
            "Free-cutting mode, rewinds, multiple laps, tinting, and appraisal",
            "Bilingual desktop and mobile interface in a single HTML file"
        ],
        "screenshots": [
            "/screenshots/isekai-gemcraft.jpg"
        ],
        "sourceName": "Penny Yu",
        "sourceUrl": "https://penny-yu10013.github.io/isekai_gemcraft/",
        "licence": "GPL-3.0",
        "licenceStatus": "osi-approved",
        "tags": [
            "sandbox",
            "physics",
            "skill-based",
            "relaxing",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-07-05",
        "featured": false,
        "sourceKey": "github:penny-yu10013/isekai_gemcraft"
    },
    {
        "id": 3016,
        "slug": "ultimate-tic-tac-toe-cyberpunk",
        "name": "Ultimate Tic-Tac-Toe: Cyberpunk Edition",
        "category": "strategy",
        "tagline": "Win a three-by-three grid of boards while every move determines your opponent’s next board.",
        "about": "Ultimate Tic-Tac-Toe: Cyberpunk Edition is dneese's neon browser presentation of the expanded pencil-and-paper strategy game. The playing field contains nine ordinary tic-tac-toe boards arranged as one larger board. Winning a small board claims its position on the outer grid, and the match ends when a player controls three small boards in a horizontal, vertical, or diagonal line.\n\nThe central constraint creates the strategy: the cell chosen inside one small board determines which small board the opponent must use next. A move in the upper-right cell sends the next player to the upper-right board, so every mark simultaneously pursues a local line and controls the rival's options. If the destination board is already won or tied, the next player may choose any board that remains available. Dynamic highlighting communicates the legal destination, while neon effects, CRT scanlines, Web Audio feedback, a responsive touch layout, and English or Ukrainian interface options provide the presentation. The source is available under the MIT licence.",
        "howToPlay": "On the first turn, click or tap any empty cell on any small board. After that, look for the highlighted legal board. The position of the previous move determines where the next mark must be placed: for example, a mark in a board's center sends the opponent to the center board, while a lower-left mark sends them to the lower-left board.\n\nComplete three cells in a row inside a small board to claim that section of the larger grid. Win the match by claiming three small boards in a horizontal, vertical, or diagonal line. When a move sends you to a board that has already been won or tied, choose any other unfinished board. Plan beyond the immediate line: avoid sending the opponent to a board where they have a forced win, and use your chosen cell to steer them away from strategically important sections.",
        "keyFeatures": [
            "Nine linked tic-tac-toe boards forming one strategic grid",
            "Every cell determines the opponent’s required next board",
            "Cyberpunk visuals with neon highlights and CRT effects",
            "Responsive mouse and touch interaction",
            "English and Ukrainian interfaces with audio feedback"
        ],
        "screenshots": [
            "/screenshots/ultimate-tic-tac-toe-cyberpunk.png"
        ],
        "sourceName": "dneese",
        "sourceUrl": "https://dneese.github.io/ULTIMATE-TIC-TAC-TOE-CYBERPUNK-EDITION/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "board-game",
            "turn-based",
            "brain-burner",
            "multiplayer",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2025-10-04",
        "featured": false,
        "sourceKey": "github:dneese/ultimate-tic-tac-toe-cyberpunk-edition"
    },
    {
        "id": 3017,
        "slug": "windsurf-simulator",
        "name": "Windsurf Simulator",
        "category": "racing-sports",
        "tagline": "Learn sail trim, mast rake, balance, planing, tacks, and gybes through browser physics.",
        "about": "Windsurf Simulator is Viacheslav M.'s three-dimensional browser game for learning how board, sail, wind, and rider position interact. Rather than steering with a single left-right input, the player sheets the sail in or out, rakes the mast, changes body lean, selects foot-strap positions, raises or lowers the daggerboard, and decides when to hook into the harness. Apparent wind and sail force respond to those choices as the board accelerates, turns, or loses power.\n\nThe simulation includes planing, stance transitions, tacking, gybing, and camera controls for observing the rig from different angles. Smart interlocks prevent physically implausible actions such as entering rear straps without enough speed or hooking into a powerless sail, and the hint bar explains why a command was refused. Every control also appears as a clickable panel action, supporting touch devices as well as keyboards. Twenty interface languages broaden access, while guided feedback makes the project useful as both a game and an introductory training model. The complete source is published under the MIT licence.",
        "howToPlay": "Use W and S to sheet the sail in or out. The left and right arrow controls rake the mast backward to head upwind or forward to bear away. Q and E reduce or increase windward lean, while 1, 2, and 3 choose the front, neutral, or rear foot-strap stance. Press D to raise or lower the daggerboard and H to hook into or leave the harness.\n\nPress T to tack, G to gybe, and R to reset. Drag the mouse to orbit the camera and scroll to zoom; the right-side panel offers clickable versions of the same sailing controls. Begin in a stable stance with the daggerboard down, sheet in gradually, and watch the hint bar. As speed increases, move into the straps and harness. If the simulator rejects a command, correct the sail power, speed, or balance condition it identifies before trying again.",
        "keyFeatures": [
            "Interactive sail trim, mast rake, rider lean, straps, harness, and daggerboard",
            "Apparent-wind and planing physics with tacks and gybes",
            "Smart interlocks explain physically impossible control combinations",
            "Keyboard, mouse-camera, clickable panel, and mobile support",
            "Interface translations for twenty languages"
        ],
        "screenshots": [
            "/screenshots/windsurf-simulator.png"
        ],
        "sourceName": "Viacheslav M.",
        "sourceUrl": "https://windsurfsimulator.com/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "sports",
            "physics",
            "skill-based",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-07-08",
        "featured": false,
        "sourceKey": "github:viachm/windsurf-simulator"
    },
    {
        "id": 3018,
        "slug": "depo-doom",
        "name": "Depo Doom",
        "category": "simulation",
        "tagline": "Control a fictional deposition record through questions, objections, exhibits, and tactical responses.",
        "about": "Depo Doom is Joel A. Kaufmann's deposition-training arcade game, using the familiar presentation of rounds, health bars, counters, and momentum without depicting physical combat. Each fictional session begins by choosing one of five litigators and a witness from a twelve-character roster. A coin flip then places the player on either side of the table: taking the deposition by asking questions, or defending a witness by responding to opposing counsel.\n\nThe two roles exercise different judgment. Examiners establish foundations, work with exhibits, address evasive answers, and identify opportunities to impeach a contradiction. Defenders decide whether to make no objection, identify a form or foundation problem, protect privilege, or create a record about harassment. A simulated seven-hour clock adds pressure, while the review screen explains strong choices, missed issues, and questions that could have been framed more effectively. The cases, testimony, lawyers, and witnesses are expressly fictional, and the author labels the project a simplified training simulation rather than legal advice. The dependency-free single-page game is released under Apache-2.0.",
        "howToPlay": "Choose a litigator, then select a witness and circuit. After the coin flip assigns your role, read each prompt and use the on-screen choices to control the record. When taking the deposition, build the necessary foundation before pursuing important facts, introduce exhibits at the appropriate time, follow up on evasive testimony, and use prior material only when there is a sound basis for impeachment.\n\nWhen defending, evaluate each incoming question instead of objecting automatically. Choose no objection when the question is proper, identify the specific form defect when it is not, protect privileged material with the appropriate instruction, and make a record when questioning becomes abusive. Watch the record and witness meters as well as the simulated time limit. At the end of the round, open the review and compare its explanation with your decisions before trying another lawyer, witness, or side of the table.",
        "keyFeatures": [
            "Two distinct examiner and defender roles",
            "Five fictional litigators and twelve witness scenarios",
            "Questions, exhibits, objections, privilege, and impeachment decisions",
            "Post-round review explaining missed and effective choices",
            "Self-contained browser game with synthesized presentation"
        ],
        "screenshots": [
            "/screenshots/depo-doom.png"
        ],
        "sourceName": "Joel A. Kaufmann",
        "sourceUrl": "https://joelakaufmann-lgtm.github.io/depo-doom/",
        "licence": "Apache-2.0",
        "licenceStatus": "osi-approved",
        "tags": [
            "text-based",
            "skill-based",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-07-10",
        "featured": false,
        "sourceKey": "github:joelakaufmann-lgtm/depo-doom"
    },
    {
        "id": 3019,
        "slug": "flipside",
        "name": "Flipside",
        "category": "strategy",
        "tagline": "Build an enchanted coin pouch and turn heads, tails, patterns, and reflips into escalating scores.",
        "about": "Flipside is Ethan Mollick's seeded coin-flipping roguelike, built around a scoring rule that makes both outcomes useful. Heads contribute Chips, tails contribute Mult, and each toss scores the product of those two totals. The complete pattern adds another layer: all heads forms Midas, all tails forms Nocturne, alternating results form Pendulum, and palindromic sequences form Mirror. A limited shared supply of reflips turns a nearly completed pattern into a decision between chasing a stronger result and preserving resources.\n\nA run spans eight antes, with four tosses available to beat each target. Between bets, earned currency buys passive Charms, enchanted coin materials, one-use Fortunes, and Omens that improve pattern levels. Every third bet introduces a boss rule that disrupts familiar plans. The broader progression includes six starting pouches, four stake tiers, five fixed challenge setups, daily shared seeds, endless play, relics, skip tags, and a persistent profile. The game, generated soundtrack, and art are original to the project, while the engine is tested through headless simulations and action fuzzing. Its single HTML source is MIT licensed.",
        "howToPlay": "Start a run and choose up to five coins for a toss. Resolve the flip, then read the Chips, Mult, and named pattern produced by the result. Spend a reflip on an individual coin when changing one face could complete a valuable pattern, or keep the current result and preserve the shared reflip pool for a later toss. You have four tosses to reach the displayed target for the bet.\n\nAfter winning, use the shop to shape a build. Charms create passive scoring engines, coin materials alter individual coins, Fortunes provide single-use effects, and Omens raise the value of recurring patterns. Plan purchases around the current pouch instead of treating every upgrade as equally useful. Watch for the special constraint on every third boss bet and adapt before tossing. Across later runs, experiment with unlocked pouches and stake levels, or use challenge and daily modes when you want a fixed setup or shared seed.",
        "keyFeatures": [
            "Chips multiplied by Mult on every coin toss",
            "Named head-and-tail patterns with limited individual reflips",
            "More than fifty Charms plus coins, Fortunes, Omens, and relics",
            "Eight-ante runs with thirteen disruptive boss rules",
            "Daily seeds, challenges, endless mode, and persistent unlocks"
        ],
        "screenshots": [
            "/screenshots/flipside.png"
        ],
        "sourceName": "Ethan Mollick",
        "sourceUrl": "https://play-flipside.netlify.app/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "roguelike",
            "turn-based",
            "procedurally-generated",
            "brain-burner",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-06-11",
        "featured": false,
        "sourceKey": "github:emollick/flipside"
    },
    {
        "id": 3020,
        "slug": "monster-tapper-pro",
        "name": "Monster Tapper PRO",
        "category": "simulation",
        "tagline": "Tap through monster stages, recruit automatic damage, collect relics, and ascend for permanent power.",
        "about": "Monster Tapper PRO is romeototo's browser idle RPG, combining direct clicking with automated damage and long-term progression. Tapping the monster core deals immediate damage and generates essence, while hired units from the barracks and arsenal continue attacking through damage-per-second effects. Rapid taps build a combo multiplier that can raise manual damage as high as five times its normal value, rewarding short bursts of active play rather than leaving every encounter to automation.\n\nEvery tenth stage is an elite boss fight with a thirty-second limit; failure sends the run back instead of allowing progress to continue unchecked. Beyond ordinary upgrades, active skills such as Berserk and Midas Touch, permanent passive bonuses, equippable pets, and boss relics create multiple ways to increase output. Biomes shift from forest and volcano settings to void and cyber themes as stages advance. Reaching stage fifty unlocks ascension, restarting the journey in exchange for a lasting global damage multiplier. Local storage preserves progress and calculates gains earned while the browser was closed. The responsive HTML, CSS, JavaScript, and synthesized Web Audio source is published under the MIT licence.",
        "howToPlay": "Click or tap the monster core repeatedly to deal damage and collect essence. Maintain a quick rhythm to fill the combo meter and multiply manual damage, especially when a boss timer is active. Spend essence on stronger tapping power and hire units that add automatic damage per second. Continue through ordinary stages until each tenth-stage boss appears, then concentrate taps and useful active skills to empty its health bar within thirty seconds.\n\nUse the side panels to manage skills, passive bonuses, pets, relics, and achievements. Compare upgrades by the damage they add rather than buying only the cheapest option, and let hired heroes accumulate resources during idle periods. If a boss defeats the run, improve the current build before attempting that stage again. After reaching stage fifty, consider ascending: current stage progress restarts, but the permanent global multiplier makes the following journey faster and supports progress into later biomes and tougher elite encounters.",
        "keyFeatures": [
            "Manual tapping with a damage combo up to five times",
            "Automatic damage from hired heroes and upgrades",
            "Timed elite boss battle every ten stages",
            "Pets, relics, active skills, passives, and achievements",
            "Offline gains and an ascension-based permanent multiplier"
        ],
        "screenshots": [
            "/screenshots/monster-tapper-pro.png"
        ],
        "sourceName": "romeototo",
        "sourceUrl": "https://romeototo.github.io/monster-tapper/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "idle",
            "skill-based",
            "retro",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-04-28",
        "featured": false,
        "sourceKey": "github:romeototo/monster-tapper"
    },
    {
        "id": 3021,
        "slug": "chemistry-sandbox",
        "name": "Chemistry Sandbox",
        "category": "simulation",
        "tagline": "Place atoms, form molecular bonds, adjust temperature, and explore reactions in an interactive laboratory.",
        "about": "Chemistry Sandbox is AlienAuthor2054's in-development molecular simulation for experimenting with high-school chemistry concepts. The browser laboratory lets players introduce hydrogen, carbon, nitrogen, and oxygen atoms into a two-dimensional world, launch them with chosen velocities, and observe how the particles move and combine. Rather than presenting reactions only as equations, it makes atoms selectable objects whose bonds, motion, and arrangement can be inspected and manipulated directly.\n\nA built-in tutorial supplies chemistry context as well as interface guidance and takes roughly ten minutes to complete. The sandbox includes pause control, camera pan and zoom, selection boxes, copy and paste, deletion, complete clearing, and temperature controls that speed or slow the atoms. These tools support both small constructed molecules and wider reaction experiments. The author notes that desktop is currently the intended platform: the page loads on mobile, but many functions depend on mouse and keyboard combinations and are not available there. The project remains under development, so its value is exploratory rather than a substitute for laboratory work or a complete course. Source code is available under GPL-3.0.",
        "howToPlay": "Use the mouse wheel or number keys 1 through 4 to select hydrogen, carbon, nitrogen, or oxygen. Left-click the gray world to create an atom; drag before releasing to launch it with velocity. Shift-left-click an atom to remove it, or use Delete or X. Press Q to pause or resume the simulation while arranging a more controlled setup.\n\nRight-click an atom to select it, or right-drag a box around several atoms. Hold Shift with those actions to remove objects from the selection. Copy and paste selected structures with Ctrl+C and Ctrl+V. Pan the camera by holding Ctrl while right-dragging, zoom with Ctrl plus the mouse wheel or the plus and minus keys, and reset the view with Ctrl+0. The bottom-right tools clear the entire world or raise and lower temperature. Begin with the in-game tutorial before attempting larger molecules or reaction experiments.",
        "keyFeatures": [
            "Interactive hydrogen, carbon, nitrogen, and oxygen atoms",
            "Launch, select, copy, paste, and remove molecular structures",
            "Pause, temperature, camera, and multi-selection tools",
            "Ten-minute guided tutorial with chemistry context",
            "Desktop-focused open-source experimental simulation"
        ],
        "screenshots": [
            "/screenshots/chemistry-sandbox.gif"
        ],
        "sourceName": "AlienAuthor2054",
        "sourceUrl": "https://alienauthor2054.github.io/Chemistry-Sandbox/",
        "licence": "GPL-3.0",
        "licenceStatus": "osi-approved",
        "tags": [
            "sandbox",
            "physics",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2025-03-05",
        "featured": false,
        "sourceKey": "github:alienauthor2054/chemistry-sandbox"
    },
    {
        "id": 3022,
        "slug": "epoch-tower-defense",
        "name": "Epoch",
        "category": "strategy",
        "tagline": "Defend three maps across ten technological ages with upgrades, merges, fusions, and doctrines.",
        "about": "Epoch is okanerturan's single-file tower-defense game, following one defensive campaign from the Stone Age through the Space Age. Each of ten ages unlocks a tower with a distinct role, beginning with a basic Rock Hurler and adding splash, armor penetration, burning, knockback, ramping fire rate, homing missiles, damage amplification, support slowing, and an infinite-range orbital beam. Ten enemy archetypes force the player to revise a layout rather than relying on one universally strong tower.\n\nEvery tower can gain three ordinary levels and then choose one of two permanent specializations. Identical adjacent towers can merge into level four and five forms without losing invested gold, while six hidden neighbor recipes fuse different tower types into units unavailable from the shop. Adjacency also shares burning, radioactive, and fire-rate effects. Boss victories offer one of three doctrines from a twelve-perk pool, and later ages unlock aimed meteor, freeze, and fire-rate powers. The standard campaign contains fifty waves; surviving it opens Endless mode and a scored performance review. Canvas graphics, music, and effects are generated at runtime, and the MIT-licensed game works offline without external dependencies.",
        "howToPlay": "Choose one of the three maps. You begin with eighty gold and twenty lives. Select an available tower and place it on an open cell beside the fixed enemy route. Defeated enemies pay for more towers and upgrades; each ordinary leak costs one life and a boss leak costs five. Inspect later waves and diversify the board as armored, regenerating, splitting, shielded, and rushing enemies appear.\n\nSelect a placed tower to upgrade or sell it. At level three, choose one permanent specialization. Move or direct an identical neighboring tower onto it to merge without losing gold, and experiment with unlike neighbors to discover six fusion recipes. Position towers near Braziers, Reactors, and Drone Hubs to inherit their ammunition or speed effects. After each boss, choose one doctrine for the rest of the run. Aim the meteor and trigger freeze or the fire-rate burst when cooldowns allow. Survive wave fifty to win, then continue in Endless mode if desired.",
        "keyFeatures": [
            "Ten ages with one mechanically distinct tower each",
            "Fifty-wave campaign across three maps plus Endless mode",
            "Tower upgrades, branching specializations, merges, and hidden fusions",
            "Twelve run-long doctrines and three cooldown powers",
            "Runtime-generated visuals and audio in one offline HTML file"
        ],
        "screenshots": [
            "/screenshots/epoch-tower-defense.png"
        ],
        "sourceName": "okanerturan",
        "sourceUrl": "https://okanerturan.github.io/epoch-td/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "tower-defense",
            "turn-based",
            "procedurally-generated",
            "brain-burner",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-07-18",
        "featured": false,
        "sourceKey": "github:okanerturan/epoch-td"
    },
    {
        "id": 3024,
        "slug": "signal-defender",
        "name": "Signal Defender",
        "category": "action",
        "tagline": "Defend a circuit board through bullet patterns, dashes, bosses, random events, and daily challenges.",
        "about": "Signal Defender is David Wang's PCB-styled bullet-hell shooter, casting the player as U1, the last arbitration core awake while an unknown signal erases a motherboard's logic gates. The dependency-free canvas game offers Endless survival, a four-chapter Story, a globally seeded Daily Challenge, Boss Rush, local two-player Versus, and achievement objectives. A boss arrives every five waves, rotating among a laser-sweeping core, a spiral-firing thermal threat, and a teleporting clock glitch.\n\nTwenty-three unlockable ships provide weapons such as homing missiles, piercing lances, heavy cannon shots, wave projectiles, and twin fire. Score converts to coins for ships and permanent upgrades, while an optional drone adds orbiting automatic support. Overvolt, Data Rain, Bus Silence, and Magnet Storm events alter conditions during a run. Grazing bullets awards extra points, making proximity a deliberate scoring risk, and a dash supplies brief invulnerability for escaping dense patterns. Progress, coins, achievements, daily rewards, and story state remain in local storage. Visuals and bilingual English-Chinese text are generated within one HTML file, as are the adaptive synthesized soundtrack and effects. The project is MIT licensed.",
        "howToPlay": "On desktop, move with WASD, the arrow keys, or by dragging with the mouse. Firing is automatic, so concentrate on positioning between bullets and lining up the ship's weapon. Press Shift to dash through danger with brief invulnerability and B to activate the EMP bomb. Space or P pauses the run. Skim close to hostile shots when the route is safe to earn graze points, but save a dash for patterns that close completely.\n\nOn touch devices, drag with one finger, touch with a second finger or use the lower-left button to dash, and use the lower-right button for EMP. In local Versus, player one moves with WASD and uses Q and E; player two uses the arrow keys, Shift, and Enter. Defeat waves, adapt to timed random events, and prepare for a boss every fifth wave. Spend earned coins in the hangar and select ships whose weapon patterns suit the chosen mode.",
        "keyFeatures": [
            "Six modes including Story, Daily, Boss Rush, and local Versus",
            "Twenty-three ships with distinct weapons and unlock conditions",
            "Dash invulnerability, EMP bombs, grazing, and random run events",
            "Three scaling bosses with different bullet patterns",
            "English and Chinese desktop and touch controls"
        ],
        "screenshots": [
            "/screenshots/signal-defender.gif"
        ],
        "sourceName": "David Wang",
        "sourceUrl": "https://davidwang1231.github.io/signal-defender/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "bullet-hell",
            "shooter",
            "multiplayer",
            "skill-based",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-07-06",
        "featured": false,
        "sourceKey": "github:davidwang1231/signal-defender"
    },
    {
        "id": 3025,
        "slug": "neon-dopamine",
        "name": "Neon Dopamine",
        "category": "action",
        "tagline": "Guide an auto-firing neon fighter through enemy waves and assemble a new upgrade build each run.",
        "about": "Neon Dopamine is thegamerbay's compact survival shooter, built in plain JavaScript around movement, automatic fire, and roguelite level choices. The player follows the mouse pointer while shots travel toward the same position, so aiming and evasion become one continuous action. Hostile waves crowd the arena and defeated enemies release experience. Filling the experience threshold pauses the pressure for an upgrade selection, allowing each run to develop through a different combination of abilities.\n\nThe presentation emphasizes immediate feedback: custom collision and movement code supports screen shake, particles, bright projectile trails, and responsive hit effects without an external game engine. The layout scales to different browser sizes, while the control scheme keeps moment-to-moment input limited to pointer movement and an occasional active ability. Giant Nova becomes a manually triggered screen effect after it is unlocked; other improvements work through the ongoing automatic attack and character statistics. Because upgrade choices arrive during the run rather than through a fixed campaign loadout, survival depends both on steering through safe gaps and on choosing effects that complement one another. The author publishes the zero-dependency HTML, CSS, and JavaScript source under the MIT licence.",
        "howToPlay": "Move the mouse and the player follows the pointer. The weapon fires automatically toward the cursor, so sweep it ahead of approaching targets while keeping enough distance to dodge incoming enemies and projectiles. Collect the experience left by defeated opponents. When a level-up choice appears, click one upgrade to resume the action with its new ability or statistical effect.\n\nSurvive successive waves by circling open areas instead of allowing enemies to surround the character. A damage option helps clear crowds, while movement, area, or defensive improvements may be more valuable when the screen becomes dense; build around the effects already chosen. If Giant Nova appears among the unlocked abilities, press Space to trigger it at a useful moment rather than wasting it on a nearly empty arena. The game scales with the browser window, but precise pointer movement remains the central skill throughout the run.",
        "keyFeatures": [
            "Pointer movement combined with automatic cursor-directed fire",
            "Experience-driven roguelite upgrade choices",
            "Unlockable Giant Nova active ability",
            "Custom particles, collision, screen shake, and hit feedback",
            "Responsive zero-dependency browser implementation"
        ],
        "screenshots": [
            "/screenshots/neon-dopamine.png"
        ],
        "sourceName": "thegamerbay",
        "sourceUrl": "https://thegamerbay.github.io/neon-dopamine/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "shooter",
            "roguelike",
            "survival",
            "skill-based",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-02-20",
        "featured": false,
        "sourceKey": "github:thegamerbay/neon-dopamine"
    },
    {
        "id": 3026,
        "slug": "bye-bye-alien",
        "name": "Bye Bye Alien",
        "category": "action",
        "tagline": "Choose a spacecraft, weave through a two-dimensional battlefield, and fire into incoming alien threats.",
        "about": "Bye Bye Alien is xnt's two-dimensional browser space shooter, developed with Phaser 3 and TypeScript. A ship-selection screen lets the player move through the available craft before launching, establishing a quick loop between choosing a vessel and entering combat. Once underway, the ship can travel freely in four directions rather than following a fixed lane, and its weapon supports both an explicit fire key and automatic shooting.\n\nThe project keeps its controls deliberately traditional, accepting either WASD or the corresponding arrow keys. This makes the central challenge one of positioning: the player must keep a clear route around incoming danger while remaining aligned with targets long enough for shots to connect. After a defeat, separate commands either restart immediately with the same ship or return to selection, reducing the friction between attempts and making it easy to compare different choices. The author includes automated tests alongside the Vite development setup, and supplies a hosted GitHub Pages build that requires no local installation. The repository's game logic and assets are published under the MIT licence, with an author-provided screenshot documenting the playable presentation.",
        "howToPlay": "At the selection screen, use Left or A to view the previous ship and Right or D to view the next one. Press Enter or Space to launch the highlighted craft. You can also click a ship to select it and begin. Once the battle starts, move upward with W or Up, left with A or Left, downward with S or Down, and right with D or Right.\n\nThe ship fires automatically, and Space also fires, so keep targets in the weapon line while using the full arena to avoid danger. Make small corrections instead of remaining trapped at an edge, and move across the path of an enemy only after creating enough distance. When the game-over screen appears, press R to restart immediately with the same ship. Press Q instead when you want to return to the selection screen and try a different spacecraft on the next attempt.",
        "keyFeatures": [
            "Keyboard and click-based spacecraft selection",
            "Free four-direction movement with WASD or arrow keys",
            "Automatic fire plus a manual Space input",
            "Immediate same-ship restart or return to selection",
            "Phaser and TypeScript source with automated tests"
        ],
        "screenshots": [
            "/screenshots/bye-bye-alien.png"
        ],
        "sourceName": "xnt",
        "sourceUrl": "https://xnt.github.io/bye-bye-alien/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "shooter",
            "skill-based",
            "retro",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-02-22",
        "featured": false,
        "sourceKey": "github:xnt/bye-bye-alien"
    },
    {
        "id": 3027,
        "slug": "gesture-bubble-shooter",
        "name": "Gesture Bubble Shooter",
        "category": "puzzle",
        "tagline": "Pinch, pull, and release with your hand to launch bubbles into color-matching clusters.",
        "about": "Gesture Bubble Shooter is Amit Das's camera-controlled variation on the color-cluster puzzle format. Instead of aiming with a mouse, the game uses MediaPipe Hands to identify the player's thumb and index finger. Pinching near the loaded bubble grabs it, moving the closed pinch pulls the virtual slingshot into position, and opening the fingers releases the shot. The unusual input makes aiming a physical coordination challenge while retaining the familiar goal of joining three or more bubbles of one color.\n\nShots follow slingshot physics and can rebound from the side walls, allowing angled routes into gaps that cannot be reached directly. Matching clusters disappear with particle feedback and increase the score, while a color-selection system supplies the next projectile. The webcam image becomes a blurred cinematic background behind a sharp canvas playfield, so the player's movement remains visible without obscuring the board. Hand landmark analysis runs locally in the browser; the author states that camera images are neither stored nor transmitted. The responsive interface supports desktop and mobile browsers with cameras, although camera permission is required. Its HTML Canvas and JavaScript source is available under the MIT licence.",
        "howToPlay": "Open the game in a browser with camera access and approve the permission prompt. Hold one hand where the camera can see it clearly. Bring the thumb and index finger together near the loaded shooter bubble to grab it. Keep the fingers pinched while moving the hand backward or sideways; the aiming line and slingshot position respond to that motion. Separate the fingers to release and launch the bubble.\n\nAim for a group of the same color and connect at least three matching bubbles to remove them and score. Use the side walls when a cluster is hidden behind another color: a shallow rebound can enter spaces that a straight shot cannot reach. Keep the hand within the camera frame and use deliberate pinches so the tracker does not release early. Because recognition happens on the local device, good lighting and a visible contrast between the hand and background improve control without sending camera footage to a server.",
        "keyFeatures": [
            "Real-time browser hand tracking through MediaPipe",
            "Pinch-to-grab, hand-motion aiming, and release-to-shoot controls",
            "Match-three bubble removal with score and particles",
            "Wall rebounds and slingshot movement physics",
            "Local camera processing with no stored or uploaded footage"
        ],
        "screenshots": [
            "/screenshots/gesture-bubble-shooter.png"
        ],
        "sourceName": "Amit Das",
        "sourceUrl": "https://amitdas4321.github.io/Bubble-Shooter/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "match-3",
            "physics",
            "skill-based",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-01-30",
        "featured": false,
        "sourceKey": "github:amitdas4321/bubble-shooter"
    },
    {
        "id": 3028,
        "slug": "memory-heist",
        "name": "Memory Heist",
        "category": "puzzle",
        "tagline": "Steal four powers from a generated neural maze, evade guard sight zones, and reach extraction.",
        "about": "Memory Heist is Rafiul Islam's browser stealth game about infiltrating a procedurally generated neural archive. Each run builds a new maze of corridors, loops, firewalls, hidden passages, memory objectives, and guard patrol routes. A reachability pass verifies that all four memories and the extraction gate remain accessible; if generation cannot produce a valid archive, the game falls back to a known safe layout rather than presenting an impossible run.\n\nGuards patrol the maze and project visible sight zones. Entering one ends the attempt immediately, so progress depends on reading routes and moving between safe positions. Every stolen memory unlocks a different tool: Ghost Trace deploys a decoy that attracts guards, Root Access phases through one firewall tile, Regret Shard rewinds the infiltrator to a recent safe state, and Echo Burst blinds nearby guards while revealing hidden paths for three seconds. The exit becomes the final objective only after all four memories have been collected. Player and guard animations are generated on an offscreen canvas, keeping the presentation self-contained without downloaded sprites. The TypeScript and Canvas source is released under the MIT licence.",
        "howToPlay": "Move through the archive with WASD or the arrow keys. Observe each guard's projected sight area and wait for patrols to turn before crossing exposed corridors; touching a sight zone ends the run. Explore branches until all four memory objects are collected. Each one grants a power that can solve a different obstruction or recover from a dangerous route.\n\nAfter acquiring Ghost Trace, press Space to place a decoy and redirect guards. Press F after gaining Root Access to phase through a firewall tile. Regret Shard enables R to rewind to a recent safe position, while Echo Burst enables E to blind nearby guards and expose hidden paths for three seconds. Use Echo Burst early when a maze section appears closed, and reserve rewind for a mistake that would otherwise end the attempt. Once all memories are secured, navigate to the extraction gate. Press Enter after victory or detection to generate and begin another archive.",
        "keyFeatures": [
            "Procedurally generated mazes with reachability validation",
            "Guard patrol AI with visible detection zones",
            "Four collected memories that unlock distinct tactical powers",
            "Hidden paths, firewalls, decoys, rewinding, and guard blindness",
            "Runtime-generated animated sprites with no external art dependency"
        ],
        "screenshots": [
            "/screenshots/memory-heist.png"
        ],
        "sourceName": "Rafiul Islam",
        "sourceUrl": "https://rafiul254.github.io/Memory_Heist/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "puzzle-room",
            "procedurally-generated",
            "skill-based",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-05-29",
        "featured": false,
        "sourceKey": "github:rafiul254/memory_heist"
    },
    {
        "id": 3029,
        "slug": "alienix",
        "name": "Alienix",
        "category": "action",
        "tagline": "Survive alien swarms, gather experience gems, stack upgrades, and pursue an endless arena score.",
        "about": "Alienix is DanMat's ground-up reimagining of an earlier personal space-shooter project as a twin-stick arena survivor. A lone ship occupies a fixed neon field while aliens enter from every edge. The weapon fires automatically, either toward the mouse pointer or at the nearest target, leaving the player to concentrate on movement, positioning, and collecting the experience gems dropped by defeated enemies.\n\nEvery thirty seconds advances the wave and increases pressure. The roster includes slow grunts, weaving darts, ranged eyes, durable hexes, enemies that split on death, elites, and large bosses that fire projectile spreads. Level gains present build choices such as faster shots, additional projectiles, piercing, movement speed, maximum health, pickup range, regeneration, and a railgun-style velocity increase. Repeated selections can be stacked, so each attempt develops a different balance between clearing power and survival. The run ends in a score that can be submitted with three initials to an online leaderboard, with local storage available as a fallback. All visual art is drawn procedurally in the dependency-free canvas code, which the author releases under the MIT licence.",
        "howToPlay": "Move with WASD or the arrow keys. On a touch device, drag to guide the ship. Aim with the mouse when you want to focus fire in a particular direction; if no pointer aim is supplied, the ship automatically targets the nearest alien. Firing itself is automatic. Press P or Escape to pause.\n\nKeep moving along open lanes and collect the experience gems that enemies leave behind. When a level-up panel appears, choose an upgrade that supports the current build: damage, rate, spread, and piercing improve crowd clearing, while speed, health, regeneration, and pickup range create more room for mistakes. Watch for ranged enemies that prefer distance and splitters that create new threats when destroyed. Each thirty-second wave is harder than the previous one, and boss spreads require saving clear space before they arrive. Survive as long as possible, then enter initials for the leaderboard score.",
        "keyFeatures": [
            "Endless thirty-second waves with elites and bosses",
            "Six enemy behaviors including ranged and splitting aliens",
            "Experience gems and stackable level-up upgrades",
            "Mouse aiming or nearest-enemy automatic targeting",
            "Online high scores with local-storage fallback"
        ],
        "screenshots": [
            "/screenshots/alienix.png"
        ],
        "sourceName": "DanMat",
        "sourceUrl": "https://danmat.github.io/Alienix/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "shooter",
            "survival",
            "roguelike",
            "skill-based",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2015-01-17",
        "featured": false,
        "sourceKey": "github:danmat/alienix"
    },
    {
        "id": 3030,
        "slug": "space-jam-shooter",
        "name": "Space Jam",
        "category": "action",
        "tagline": "Cross ten side-scrolling sectors with automatic fire, weapon pickups, bosses, and score combos.",
        "about": "Space Jam is DanMat's dependency-free rebuild of an earlier personal Akihabara-engine shooter. The ship stays on the left side of a horizontally scrolling battlefield while enemy fleets arrive from the right in formations and distinct movement patterns. Ten themed sectors structure the campaign, each concluding with a boss and visible health bar rather than continuing as an undifferentiated endless wave.\n\nScouts, sine-weavers, diving attackers, kamikazes, gunships, and armored turrets demand different movement. Weapon pickups widen the main spread as far as five projectiles or add homing missiles, while temporary and defensive drops provide rapid fire, shields, smart bombs, and extra lives. Smart bombs clear hostile bullets and damage all active targets, giving the player a limited answer to crowded screens. Consecutive kills raise a combo multiplier, connecting aggressive target selection to the final score. After a run, three initials can be attached to the shared online leaderboard, with browser storage used when the remote board is unavailable. Ships, opponents, effects, and backgrounds are drawn procedurally by the plain Canvas JavaScript implementation. The complete source is published under the MIT licence.",
        "howToPlay": "Move the ship with WASD or the arrow keys. Mouse movement and touch dragging are also supported. The main weapon fires automatically, so use movement to align shots, avoid enemy craft, and pass between incoming projectiles. Press B or click the bomb control to activate a smart bomb. Press P or Escape to pause.\n\nCollect W pickups to widen the weapon spread and H pickups to add homing missiles. Rapid-fire, shield, smart-bomb, and extra-life drops are marked R, S, B, and L. Keep a smart bomb available when a boss or dense formation fills the screen, because it removes hostile bullets as well as damaging enemies. Chain kills without long gaps to increase the combo multiplier. Each of the ten sectors introduces a themed enemy mix and ends with a boss; read its movement and firing pattern instead of remaining in one lane. Complete as many sectors as possible and submit the resulting score to the leaderboard.",
        "keyFeatures": [
            "Ten themed sectors, each ending in a boss fight",
            "Six enemy movement roles plus coordinated formations",
            "Spread, homing, rapid-fire, shield, bomb, and life pickups",
            "Automatic fire with keyboard, mouse, and touch movement",
            "Combo scoring and shared high-score board"
        ],
        "screenshots": [
            "/screenshots/space-jam-shooter.png"
        ],
        "sourceName": "DanMat",
        "sourceUrl": "https://danmat.github.io/Space-Jam/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "shooter",
            "bullet-hell",
            "skill-based",
            "retro",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2015-01-17",
        "featured": false,
        "sourceKey": "github:danmat/space-jam"
    },
    {
        "id": 3031,
        "slug": "love-quest",
        "name": "Love Quest",
        "category": "action",
        "tagline": "Guide a tiny Cupid through three platforming stages to reveal a customizable final letter.",
        "about": "Love Quest is Juan Lara's customizable pixel-art platform game, designed as an interactive alternative to sending a conventional Valentine message. The recipient enters a name and controls a small Cupid through three themed stages, collecting the required hearts before progressing. The First Heartbeat introduces basic movement and platforms at sunset. Through the Storms adds moving surfaces and enemies, while The Grand Gesture combines earlier mechanics with disappearing platforms and a special golden heart beneath a night aurora.\n\nFinishing the third stage triggers heart rain, an envelope reveal, a typewriter-style personalized message, and a celebratory response screen. The sender can change names, nickname prompts, final message, date details, extra text, and default English or Spanish language from a single configuration file before deploying a fork through GitHub Pages. This customization lives outside the moment-to-moment game and does not change its three-stage collection challenge. Desktop keyboards and mobile on-screen controls are both supported. All pixel art is generated programmatically at runtime rather than loaded from an asset pack. The Phaser and TypeScript project, including its deployment workflow and customization guide, is available under the MIT licence.",
        "howToPlay": "On desktop, move left and right with the arrow keys or A and D. Press Up or W to jump. On mobile, use the on-screen directional pad and jump button. Enter the requested player name, then guide Cupid across platforms and collect every required heart before reaching the end of the stage.\n\nThe first level requires five hearts and teaches ordinary movement. The second requires seven and introduces moving platforms and enemies, so wait for safe timing instead of jumping immediately. The last stage requires eight ordinary hearts plus the golden heart, while disappearing platforms combine with the earlier hazards. Preserve momentum only when the landing area is visible and use shorter adjustments near narrow surfaces. Completing all three stages begins the heart-rain and envelope sequence, then reveals the personalized letter configured by the sender. The game supports both English and Spanish interface text.",
        "keyFeatures": [
            "Three platforming stages with escalating hazards",
            "Heart collection, enemies, moving and disappearing platforms",
            "Customizable names, final message, date, and extra text",
            "English and Spanish presentation",
            "Keyboard and mobile on-screen controls"
        ],
        "screenshots": [
            "/screenshots/love-quest.gif"
        ],
        "sourceName": "Juan Lara",
        "sourceUrl": "https://juanlara18.github.io/pixel-valentine/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "platformer",
            "story-rich",
            "skill-based",
            "retro",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2026-02-05",
        "featured": false,
        "sourceKey": "github:juanlara18/pixel-valentine"
    },
    {
        "id": 3033,
        "slug": "poly-city-racer-turbo",
        "name": "Poly City Racer: Turbo",
        "category": "racing-sports",
        "tagline": "Race three AI cars for three laps through a procedurally built neon city with drifting and nitro.",
        "about": "Poly City Racer: Turbo is Bhanu Pratap Saini's three-dimensional browser race through a neon cyberpunk city. A curved circuit runs between more than three hundred procedurally placed buildings, with fog, lighting, particle effects, and a camera whose field of view changes as the car accelerates. The championship consists of three laps against three computer-controlled opponents, and a position display plus minimap tracks the developing order.\n\nThe driving model includes acceleration, friction, reversing, steering, controlled drifts, a higher nitro speed limit, and collision responses. Opponents follow the course with differing speed strategies and collision avoidance, while leaving the road and striking buildings can reverse the player's momentum. Nitro produces its strongest benefit on a straight, whereas braking and measured steering preserve speed through bends. A countdown separates the menu from the start and a dedicated victory presentation marks a first-place finish. The current release focuses on one procedural city circuit and desktop keyboard input; multiple tracks, time trials, mobile controls, and multiplayer remain roadmap ideas rather than catalogue claims. The self-contained Three.js, JavaScript, HTML, and CSS project is released under the MIT licence.",
        "howToPlay": "Press W or Up to accelerate. Use S or Down to brake and reverse, and steer with A and D or the Left and Right arrows. Hold Shift for nitrous boost, use Space for additional braking, and press R to reset the car if it becomes stuck or leaves the useful course area.\n\nComplete three laps before the three AI opponents. Build speed on straights, but release acceleration or brake before a tight bend so the drift remains controllable. Save nitro for sections where the car can travel straight long enough to use its higher maximum speed; activating it while turning often carries the car into a building and costs more time than it gains. Follow the minimap and position display to judge whether an opponent is close. Avoid city structures because collisions reverse momentum. Crossing the final line ahead of all three rivals triggers the victory screen.",
        "keyFeatures": [
            "Three-lap championship against three AI drivers",
            "Procedural neon city with more than three hundred buildings",
            "Acceleration, braking, reversing, drifting, and nitro physics",
            "Real-time position tracking and minimap",
            "Dynamic camera, fog, lighting, and driving particles"
        ],
        "screenshots": [
            "/screenshots/poly-city-racer-turbo.png"
        ],
        "sourceName": "Bhanu Pratap Saini",
        "sourceUrl": "https://bhanu2006-24.github.io/racing-game/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "tags": [
            "racing",
            "skill-based",
            "physics",
            "open-source"
        ],
        "addedDate": "2026-07-21",
        "releaseDate": "2025-11-23",
        "featured": false,
        "sourceKey": "github:bhanu2006-24/racing-game"
    },
    {
        "id": 3034,
        "slug": "rock-paper-scissors-3d",
        "name": "Rock Paper Scissors 3D",
        "category": "arcade",
        "tagline": "Choose an animated rock, paper, or scissors object and challenge the computer across four match formats.",
        "about": "Rock Paper Scissors 3D is Michael Kolesidis's browser presentation of the familiar simultaneous-choice hand game. Instead of flat buttons, the three possible moves appear as animated objects in a responsive three-dimensional scene that can be viewed with orbit controls. Clicking one object commits the player's choice, the computer selects its response, and the result appears immediately according to the standard cycle: rock defeats scissors, scissors defeats paper, and paper defeats rock.\n\nFour formats change how long a session lasts. Players can require three, five, or seven wins to complete a match, or choose an endless mode without a fixed finishing threshold. The interface moves through ready, playing, and ended phases, tracks the current result, and provides menu options for selecting the preferred format. Browser storage preserves an unfinished game, accumulated total wins, and user preferences between visits; a clear-data command can remove that local record. Desktop and mobile layouts use the same object-selection interaction, while camera orbit lets the player inspect the staged models. The Three.js and TypeScript source is published under the AGPL-3.0 licence.",
        "howToPlay": "Open the menu and choose a match format: first to three wins, first to five, first to seven, or endless play. When the round is ready, click or tap the rock, paper, or scissors object. The computer makes its choice at the same time and the result is displayed immediately. Rock beats scissors, scissors beats paper, and paper beats rock; identical choices produce a tie and another round.\n\nContinue selecting one object per round until a player reaches the chosen win target. In endless mode, use the running totals as the objective and stop whenever desired. Drag the scene to orbit the camera when you want another view of the animated objects, but remember that camera movement does not select a move. Current match state, overall victories, selected mode, and preferences are retained locally in the browser. Use the clear-data option only when you want those saved totals and settings reset.",
        "keyFeatures": [
            "Animated rock, paper, and scissors objects in a 3D scene",
            "First-to-three, first-to-five, first-to-seven, and endless modes",
            "Immediate computer response and round resolution",
            "Saved match state, total wins, and preferences",
            "Responsive desktop and mobile interaction with orbit camera"
        ],
        "screenshots": [
            "/screenshots/rock-paper-scissors-3d.png"
        ],
        "sourceName": "Michael Kolesidis",
        "sourceUrl": "https://rockpaperscissors3d.michaelkolesidis.com/",
        "licence": "AGPL-3.0",
        "licenceStatus": "osi-approved",
        "tags": [
            "classic",
            "turn-based",
            "minimal",
            "relaxing",
            "open-source"
        ],
        "addedDate": "2026-07-22",
        "releaseDate": "2021-09-06",
        "featured": false,
        "sourceKey": "github:michaelkolesidis/rock-paper-scissors-3d"
    },
    {
        "id": 3035,
        "slug": "ai-dungeon",
        "name": "AI Dungeon",
        "category": "simulation",
        "tagline": "An open-ended text adventure with an AI storyteller.",
        "about": "AI Dungeon turns written choices into an ongoing adventure. Start from a fantasy setting, a survival scenario or a community creation, then guide what happens next. Latitude describes a game built around AI-generated stories rather than a fixed sequence of choices.",
        "howToPlay": "Open the official game, choose a scenario or create your own, and type what you want your character to do. Continue the story through your next action.",
        "keyFeatures": [
            "Open-ended text adventures",
            "Custom and community scenarios",
            "AI-generated story responses"
        ],
        "screenshots": [],
        "sourceName": "Latitude",
        "sourceUrl": "https://play.aidungeon.com/",
        "licence": "proprietary",
        "licenceStatus": "proprietary",
        "sourceKey": "url:play.aidungeon.com/",
        "tags": [
            "text-based",
            "sandbox",
            "story-rich"
        ],
        "addedDate": "2026-09-06",
        "releaseDate": "unknown",
        "featured": false,
        "ai": {
            "types": [
                "ai-gameplay"
            ],
            "note": "Latitude describes AI-generated adventures that respond to player choices.",
            "sourceUrl": "https://aidungeon.com/",
            "checkedDate": "2026-09-06"
        }
    },
    {
        "id": 3037,
        "slug": "newdle",
        "name": "Newdle",
        "category": "puzzle",
        "tagline": "Arrange daily letters into your own crossword.",
        "about": "Newdle gives you a daily set of letters to arrange into a crossword. Different layouts can earn different emoji achievements, so a finished grid is also an invitation to try another arrangement. Sundays introduce extra letters.",
        "howToPlay": "Open the daily puzzle and arrange its letters into connected words. Try different layouts to discover additional emoji achievements.",
        "keyFeatures": [
            "Daily letter sets",
            "Achievements for different arrangements",
            "Extra letters on Sundays"
        ],
        "screenshots": [],
        "sourceName": "minbytes",
        "sourceUrl": "https://minbytes.itch.io/newdle",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:minbytes.itch.io/newdle",
        "tags": [
            "text-based",
            "minimal",
            "brain-burner"
        ],
        "addedDate": "2026-09-07",
        "releaseDate": "unknown",
        "featured": false,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "The creator explicitly describes using generative AI to help write the code.",
            "sourceUrl": "https://minbytes.itch.io/newdle",
            "checkedDate": "2026-09-07"
        }
    },
    {
        "id": 3038,
        "slug": "whisperline",
        "name": "Whisperline",
        "category": "puzzle",
        "tagline": "Follow the gossip to find who leaked a secret.",
        "about": "Whisperline is a deduction game about how a secret spreads through a social network. Statements, chat screenshots and relationships provide clues to who knew what on each day. Reconstruct the chain of information before deciding who is lying.",
        "howToPlay": "Read the statements and chat records, then mark who knew the secret on each day. Use the relationships to trace the leak before making an accusation.",
        "keyFeatures": [
            "Chat records and witness statements",
            "A social graph to investigate",
            "Day-by-day knowledge tracking"
        ],
        "screenshots": [],
        "sourceName": "Layline",
        "sourceUrl": "https://layline.itch.io/whisperline",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:layline.itch.io/whisperline",
        "tags": [
            "text-based",
            "brain-burner",
            "story-rich"
        ],
        "addedDate": "2026-09-07",
        "releaseDate": "unknown",
        "featured": false,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "The creator discloses AI assistance with code, graphics and text.",
            "sourceUrl": "https://layline.itch.io/whisperline",
            "checkedDate": "2026-09-07"
        }
    },
    {
        "id": 3039,
        "slug": "taken-as-read",
        "name": "Taken as Read",
        "category": "puzzle",
        "tagline": "Believe the narrator and change the room.",
        "about": "Taken as Read turns a narrator's sentences into rules you can accept or refuse. Believing a statement changes the room around you, while doubts are limited. Contradictory statements can obstruct your escape, making language part of the puzzle itself.",
        "howToPlay": "Move with the arrow keys or WASD. Press E to accept a nearby sentence or Q to doubt it, watching how each decision changes your route.",
        "keyFeatures": [
            "Sentences become room rules",
            "Limited doubts in each chapter",
            "Five chapters and fifteen rooms"
        ],
        "screenshots": [],
        "sourceName": "CSAF — Core Systems Asset Factory",
        "sourceUrl": "https://csaf.itch.io/taken-as-read",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:csaf.itch.io/taken-as-read",
        "tags": [
            "puzzle-room",
            "text-based",
            "experimental"
        ],
        "addedDate": "2026-09-07",
        "releaseDate": "unknown",
        "featured": false,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "The creator discloses AI assistance with code, graphics and text; sounds use procedural synthesis rather than a generative model.",
            "sourceUrl": "https://csaf.itch.io/taken-as-read",
            "checkedDate": "2026-09-07"
        }
    },
    {
        "id": 3040,
        "slug": "semantris",
        "name": "Semantris",
        "category": "puzzle",
        "tagline": "Give an AI clues through word associations.",
        "about": "Semantris is a word association experiment from Google Research. Enter a clue and its language model chooses the words it considers most closely related. The game invites you to explore connections through synonyms, topics and phrases rather than matching exact spellings.",
        "howToPlay": "Look at the words in play and type a related clue. Submit it to see which words the AI associates with your hint.",
        "keyFeatures": [
            "Model-driven word associations",
            "Clues can include phrases",
            "Arcade word puzzles"
        ],
        "screenshots": [],
        "sourceName": "Google Research",
        "sourceUrl": "https://research.google.com/semantris/",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:research.google.com/semantris/",
        "tags": [
            "text-based",
            "experimental",
            "brain-burner"
        ],
        "addedDate": "2026-09-07",
        "releaseDate": "unknown",
        "featured": false,
        "ai": {
            "types": [
                "ai-gameplay"
            ],
            "note": "Google Research explains that its language model selects words related to the clues players enter.",
            "sourceUrl": "https://research.google.com/semanticexperiences/about.html",
            "checkedDate": "2026-09-07"
        }
    },
    {
        "id": 3041,
        "slug": "quick-draw",
        "name": "Quick, Draw!",
        "category": "arcade",
        "tagline": "Draw a prompt before the neural network guesses.",
        "about": "Quick, Draw! asks you to sketch an object in twenty seconds while a neural network tries to recognize it. The Google experiment connects a simple drawing challenge with machine learning, and explains that contributed drawings help build a public dataset.",
        "howToPlay": "Read the drawing prompt, then sketch the requested object before the twenty-second timer runs out. Watch the neural network try to recognize your drawing.",
        "keyFeatures": [
            "Twenty-second drawing prompts",
            "Neural-network guesses",
            "Contributions to a drawing dataset"
        ],
        "screenshots": [],
        "sourceName": "Google Creative Lab / Data Arts",
        "sourceUrl": "https://quickdraw.withgoogle.com/",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:quickdraw.withgoogle.com/",
        "tags": [
            "drawing",
            "quick-fix",
            "experimental"
        ],
        "addedDate": "2026-09-07",
        "releaseDate": "unknown",
        "featured": false,
        "ai": {
            "types": [
                "ai-gameplay"
            ],
            "note": "The official experiment describes a neural network recognizing drawings as players sketch.",
            "sourceUrl": "https://quickdraw.withgoogle.com/",
            "checkedDate": "2026-09-07"
        }
    },
    {
        "id": 3042,
        "slug": "sandspiel",
        "name": "Sandspiel",
        "category": "simulation",
        "tagline": "Build a changing world from sand and water.",
        "about": "Sandspiel is Max Bittker's creative falling-sand simulation. Place materials such as sand, water and plants on a canvas, then observe their interactions. The project also supports sharing and building on creations, turning small material experiments into scenes others can explore.",
        "howToPlay": "Choose a material from the toolbar and draw it onto the canvas. Add different materials nearby and observe how they interact as the simulation runs.",
        "keyFeatures": [
            "Interactive material simulation",
            "A canvas for building scenes",
            "Shared and remixed creations"
        ],
        "screenshots": [],
        "sourceName": "Max Bittker",
        "sourceUrl": "https://sandspiel.club/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:MaxBittker/sandspiel",
        "tags": [
            "sandbox",
            "physics",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-09-07",
        "releaseDate": "unknown",
        "featured": false
    },
    {
        "id": 3043,
        "slug": "orb-farm",
        "name": "Orb.Farm",
        "category": "simulation",
        "tagline": "Grow a small aquatic world inside a jar.",
        "about": "Orb.Farm is an aquatic ecosystem you can sculpt and observe. Max Bittker's browser sandbox lets you arrange a small world with water, algae, bacteria and fish. Its changing oxygen and carbon dioxide levels make the inhabitants part of an interconnected system.",
        "howToPlay": "Choose materials or organisms from the tools and place them in the jar. Observe the ecosystem and adjust your arrangement as its conditions change.",
        "keyFeatures": [
            "Aquatic ecosystem sandbox",
            "Algae, bacteria and fish",
            "Oxygen and carbon dioxide simulation"
        ],
        "screenshots": [],
        "sourceName": "Max Bittker",
        "sourceUrl": "https://orb.farm/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:MaxBittker/orb.farm",
        "tags": [
            "sandbox",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-09-07",
        "releaseDate": "unknown",
        "featured": false
    },
    {
        "id": 3044,
        "slug": "combo-pool",
        "name": "Combo Pool",
        "category": "puzzle",
        "tagline": "Merge colored balls with carefully aimed collisions.",
        "about": "Combo Pool combines billiards-style aiming with a color-merging puzzle. Collide matching balls to advance their colors while keeping the growing ball count under control. NuSan's PICO-8 game includes a colorblind mode alongside its compact, brightly colored playfield.",
        "howToPlay": "Aim with the mouse and shoot a ball toward a matching color. Keep combining balls to manage their number and protect your remaining health.",
        "keyFeatures": [
            "Color-matching ball collisions",
            "Ball-count pressure",
            "Optional colorblind mode"
        ],
        "screenshots": [],
        "sourceName": "NuSan",
        "sourceUrl": "https://nusan.itch.io/combo-pool",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:nusan.itch.io/combo-pool",
        "tags": [
            "physics",
            "retro",
            "brain-burner"
        ],
        "addedDate": "2026-09-07",
        "releaseDate": "unknown",
        "featured": false
    },
    {
        "id": 3045,
        "slug": "tiny-islands",
        "name": "Tiny Islands",
        "category": "strategy",
        "tagline": "Draw an island landscape one card at a time.",
        "about": "Tiny Islands is a digital roll-and-write game from David King Made Some Games. Cards take the place of dice as you decide how to draw and arrange an island landscape. Each placement contributes to the map you are building and its score.",
        "howToPlay": "Reveal the available cards and choose where to place their features on your map. Continue drawing your islands while considering how placements contribute to scoring.",
        "keyFeatures": [
            "Card-driven map building",
            "Roll-and-write structure",
            "Island layouts to share"
        ],
        "screenshots": [],
        "sourceName": "David King Made Some Games",
        "sourceUrl": "https://dr-d-king.itch.io/tiny-islands",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:dr-d-king.itch.io/tiny-islands",
        "tags": [
            "card-game",
            "turn-based",
            "relaxing"
        ],
        "addedDate": "2026-09-07",
        "releaseDate": "unknown",
        "featured": false
    },
    {
        "id": 3046,
        "slug": "picohot",
        "name": "PICOHOT",
        "category": "action",
        "tagline": "Move carefully in a tiny time-bending shooter.",
        "about": "PICOHOT is a PICO-8 homage to SUPERHOT made by three members of its team. Time advances as you move, turning a small three-dimensional shooter into a sequence of deliberate decisions. Story levels and an endless mode fit inside its restrained visual style.",
        "howToPlay": "Use the keyboard controls shown by the game to move and shoot. Plan each movement around incoming threats, since moving also advances the action around you.",
        "keyFeatures": [
            "Time advances with movement",
            "Story levels and endless mode",
            "PICO-8 presentation"
        ],
        "screenshots": [],
        "sourceName": "Piotr Kulla, Wojciech Dziedzic and Mariusz Tarkowski",
        "sourceUrl": "https://tarkovsky.itch.io/picohot",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:tarkovsky.itch.io/picohot",
        "tags": [
            "shooter",
            "retro",
            "experimental"
        ],
        "addedDate": "2026-09-07",
        "releaseDate": "unknown",
        "featured": false
    },
    {
        "id": 3047,
        "slug": "gogh-strike",
        "name": "Gogh Strike",
        "category": "action",
        "tagline": "Join a painterly six-versus-six firefight through Van Gogh's imagined town.",
        "about": "Gogh Strike is Peter Gostev's first-person browser shooter built around a procedural town inspired by Van Gogh's paintings. Choose one of twelve artist characters, join five computer-controlled teammates and face a rival crew in a three-minute paint fight. The first side to twenty eliminations wins, or the higher score decides the result when time expires.\n\nEach artist has a distinct character design, primary weapon, sidearm, graffiti tag and victory dance. Movement includes sprinting, jumping, crouching and sliding, while smoke, paint bursts and healing add short tactical decisions around the central shooting loop. Despite the team format, this is a single-player game against bots rather than an online multiplayer match. The current release is designed for desktop keyboard and mouse play and bundles its Three.js runtime and game assets for the browser.",
        "howToPlay": "Choose an artist and press Play. Use WASD to move and the mouse to look and fire. Shift sprints, Space jumps, C crouches, and crouching during a sprint starts a slide. Reload with R, switch weapons with 1 or 2, and hold H while standing still to heal.\n\nWork with the five bots on your crew to eliminate the opposing team. Use cover while reloading, crouch to tighten weapon spread, and avoid sprinting when you need to fire immediately. The match ends when one crew reaches twenty eliminations or the three-minute timer expires. Press Tab to inspect the scoreboard and Escape to pause.",
        "keyFeatures": [
            "Twelve artist characters across two imagined rival crews",
            "Three-minute six-versus-six matches with computer-controlled bots",
            "Distinct weapons, graffiti tags and victory animations",
            "Procedural painterly town rendered with Three.js",
            "Desktop shooter controls with sprinting, sliding and utility abilities"
        ],
        "screenshots": [],
        "sourceName": "Peter Gostev",
        "sourceUrl": "https://gogh-strike.surge.sh/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:petergpt/gogh-strike",
        "tags": [
            "shooter",
            "skill-based",
            "experimental",
            "open-source"
        ],
        "addedDate": "2026-09-13",
        "releaseDate": "2026",
        "featured": true,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "The creator identifies GPT-6 Astra as the tool used to build the Van Gogh town that this game adapts; the game repository documents the later combat, character and bot additions separately.",
            "sourceUrl": "https://www.linkedin.com/posts/peter-gostev_gpt-6-astra-max-van-gogh-town-in-threejs-activity-7501543788499091456-ZOdW",
            "checkedDate": "2026-09-13"
        }
    },
    {
        "id": 3048,
        "slug": "mosswing",
        "name": "Mosswing",
        "category": "arcade",
        "tagline": "Guide a tiny winged creature through an endless three-dimensional garden.",
        "about": "Mosswing is Ayi1337's mobile-first, one-button flying game set in a softly lit three-dimensional garden. A small winged creature continually moves forward while the player taps to resist gravity and steer it through a sequence of narrow gaps. Passing an obstacle adds one point; touching an obstacle or the ground ends the flight and invites an immediate retry.\n\nThe familiar tap-to-flap structure is presented with an original character, a moving camera and a fully rendered Three.js environment rather than flat sprites. Its restrained interface keeps the score and personal best visible without covering the flight path. The creator supplies the complete game as a single HTML document and also publishes an official browser version designed to work with touch input or a keyboard.",
        "howToPlay": "Tap anywhere on the screen or press Space to flap upward. Gravity pulls Mosswing down between taps, so use short, measured inputs to line up with each approaching gap. You earn one point every time you pass an obstacle.\n\nAvoid touching the obstacles and the ground, because either collision ends the current flight. After a crash, choose Fly Again to restart immediately. On mobile, keep a steady tapping rhythm rather than pressing repeatedly; on desktop, use brief Space presses and watch the next opening instead of the creature itself.",
        "keyFeatures": [
            "One-button touch and keyboard controls",
            "Endless obstacle sequence with a saved personal best",
            "Original creature and three-dimensional garden setting",
            "Single-file browser game with no installation"
        ],
        "screenshots": [],
        "sourceName": "Ayi1337",
        "sourceUrl": "https://mosswing-quiet-flight.jack-514.chatgpt.site/",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:mosswing-quiet-flight.jack-514.chatgpt.site/",
        "tags": [
            "physics",
            "quick-fix",
            "skill-based",
            "experimental"
        ],
        "addedDate": "2026-09-13",
        "releaseDate": "2026",
        "featured": false,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "The creator describes Mosswing as a one-shot GPT-6 Astra Xhigh experiment completed from the published game brief in about twenty-one minutes.",
            "sourceUrl": "https://github.com/Ayi1337/gpt6-astra-one-shot-games",
            "checkedDate": "2026-09-13"
        }
    },
    {
        "id": 3049,
        "slug": "melon-lab",
        "name": "Melon Lab",
        "category": "puzzle",
        "tagline": "Merge soft fruit while changing the strange physics inside a crowded tank.",
        "about": "Melon Lab is Ayi1337's experimental fruit-merging puzzle built around soft, deformable objects. Aim above a transparent container and release fruit into the pile, where matching pieces combine into larger forms. The unusual part is how the fruit bends, squeezes into gaps and shifts as the container fills, making every drop less predictable than a conventional rigid-body merging game.\n\nThree material settings change the feel of the simulation, ranging from a jelly-like response to looser semi-fluid and juice-like motion. Players can also tilt the container or spend stored energy to stir the contents, creating another way to bring matching fruit together when the pile becomes stuck. The game supports mouse, touch and keyboard input and runs from the creator's official browser page without an installation.",
        "howToPlay": "Move the aiming guide with the pointer, touch controls or the left and right arrow keys, then click, tap or press Enter to drop the next fruit. When two pieces of the same type touch, they merge into a larger fruit and increase the score.\n\nUse A and D or the on-screen controls to tilt the container. Change the material mode to alter how the fruit deforms and flows. When enough energy is available, press Space or use the stir control to disturb a blocked pile. Keep all fruit below the warning line; allowing the container to overflow ends the run.",
        "keyFeatures": [
            "Soft and semi-fluid fruit deformation",
            "Matching fruit merge into larger forms",
            "Three material modes with different physical behaviour",
            "Container tilting and an energy-powered stirring ability",
            "Mouse, keyboard and touch controls"
        ],
        "screenshots": [],
        "sourceName": "Ayi1337",
        "sourceUrl": "https://melon-game.jack-514.chatgpt.site/",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:melon-game.jack-514.chatgpt.site/",
        "tags": [
            "physics",
            "match-3",
            "quick-fix",
            "experimental"
        ],
        "addedDate": "2026-09-13",
        "releaseDate": "2026",
        "featured": false,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "The creator presents Melon Lab as a GPT-6 Astra one-shot experiment and publishes both the original Chinese prompt and the resulting HTML.",
            "sourceUrl": "https://github.com/Ayi1337/gpt6-astra-one-shot-games",
            "checkedDate": "2026-09-13"
        }
    },
    {
        "id": 3050,
        "slug": "flip-buddies",
        "name": "Flip Buddies",
        "category": "strategy",
        "tagline": "Play Othello with animated pill characters, special abilities and private friend rooms.",
        "about": "Flip Buddies is Vlad Palacio's friendly three-dimensional interpretation of Othello. The familiar eight-by-eight board is populated by animated pill characters that flip, jump and change allegiance when they are captured. Classic mode preserves the standard rules, while Enhanced mode adds earned abilities including Undo, Shield and Corner Claim, followed by an expanded celebration at the end of a match.\n\nSolo players can choose from three CPU difficulty levels, see legal-move hints and preserve an unfinished match in browser storage. Private friend rooms add invitation codes, ready checks, reconnection and rematches that swap colours. Practice rankings track several time windows, while ten character styles, original music, light and dark themes and reduced-motion support give the board more personality. An HTML fallback remains available when WebGL cannot run.",
        "howToPlay": "Choose Play Now for a CPU match or Play with Friends to create or join a private room. Select Classic or Enhanced rules and, for solo play, choose a difficulty. Black moves first. Select a glowing legal square and confirm Place Pill.\n\nA legal move traps at least one opposing piece in a straight line between the new piece and another piece of your colour; every trapped piece flips to your side. If you have no legal move, your turn passes automatically. The game ends when neither player can move, and the player controlling the most pieces wins. Enhanced mode also lets you spend abilities earned during the match.",
        "keyFeatures": [
            "Classic Othello and an Enhanced ability mode",
            "Three CPU difficulty levels with legal-move hints",
            "Private friend rooms with reconnect and rematch support",
            "Ten animated pill styles and original music",
            "Keyboard, mobile, reduced-motion and non-WebGL fallbacks"
        ],
        "screenshots": [],
        "sourceName": "Vlad Palacio",
        "sourceUrl": "https://flipbuddies.vladpalacio.com/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:deifos/Othello",
        "tags": [
            "board-game",
            "turn-based",
            "multiplayer",
            "open-source",
            "quick-fix"
        ],
        "addedDate": "2026-09-13",
        "releaseDate": "2026",
        "featured": false
    },
    {
        "id": 3051,
        "slug": "circle-club",
        "name": "Circle Club",
        "category": "arcade",
        "tagline": "Draw one circle and challenge your friends to beat it.",
        "about": "Circle Club turns a single hand-drawn circle into a quick score challenge. Draw around the center dot, release, and see how close your shape comes to a complete, even circle. Free draw lets you practise at your own pace; the daily challenge adds a target size shared by everyone on the same UTC date. Your latest thirty scores stay on your device. Copy a challenge link or save a score image to share your attempt with friends.",
        "howToPlay": "Hold your mouse button or touch the canvas and draw once around the center dot, then release to score. Choose Free draw or Daily challenge before starting. For keyboard play, focus the canvas, press Enter, draw with the arrow keys, and press Enter again to finish. Hold Shift for smaller steps and press Escape to reset.",
        "keyFeatures": [
            "Free draw and a daily target-size challenge",
            "Mouse, touch and keyboard controls",
            "Thirty recent scores stored on your device",
            "Friend challenge links and downloadable score cards",
            "Play directly on ArcadeBloom without an account"
        ],
        "screenshots": ["/media/circle-club.png"],
        "sourceName": "Circle Club",
        "sourceUrl": "https://arcadebloom.com/play/circle-club/",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "arcadebloom:circle-club",
        "tags": [
            "drawing",
            "quick-fix",
            "minimal",
            "skill-based"
        ],
        "addedDate": "2026-09-17",
        "releaseDate": "unknown",
        "featured": true
    },
    {
        "id": 3052,
        "slug": "pulse-lock",
        "name": "Pulse Lock",
        "category": "arcade",
        "tagline": "Catch a moving signal through twenty increasingly precise timing locks.",
        "about": "A moving needle. A narrowing window. Build a perfect chain before the signal slips away. Stop the orange needle inside the blue arc. Each new lock gets faster and tighter; late locks can shift the target while the needle moves. A caught lock earns 100–300 points based on how close you are to the center. Consecutive catches add a multiplier in steps of 0.2, up to ×2. A miss costs one life and resets the chain. Each lock allows 9 active seconds; a timeout counts as a miss. Play a UTC daily course or generate a fresh practice run. Share the course seed with friends and save a score card after your run.",
        "howToPlay": "Choose a daily course or a fresh practice course. Start the signal and watch the orange needle. Tap Lock now when the needle enters the blue arc. The middle third counts as a perfect lock. Complete twenty locks with three lives; late locks shift the target while it moves. Misses break your chain. Select Next lock when you are ready. Tap or click Lock now, or press Space when a form control is not focused. Enter or Space activates a focused button. Pause freezes the needle; switching tabs pauses automatically.",
        "keyFeatures": [
            "Twenty progressively faster timing locks with late target shifts",
            "Precision scoring and chain multiplier",
            "Three lives and pause control",
            "Seeded daily and friend courses",
            "Local records and score cards"
        ],
        "screenshots": [
            "/media/pulse-lock.png"
        ],
        "sourceName": "ArcadeBloom",
        "sourceUrl": "https://arcadebloom.com/play/pulse-lock/",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "arcadebloom:pulse-lock",
        "tags": [
            "timing",
            "quick-fix",
            "skill-based",
            "minimal"
        ],
        "addedDate": "2026-09-19",
        "releaseDate": "2026-09-19",
        "featured": true,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "ArcadeBloom discloses AI-assisted code generation on the game page. The game uses deterministic browser JavaScript; no AI model runs during play.",
            "sourceUrl": "https://arcadebloom.com/play/pulse-lock/#how-to-play",
            "checkedDate": "2026-09-19"
        }
    },
    {
        "id": 3053,
        "slug": "echo-vault",
        "name": "Echo Vault",
        "category": "puzzle",
        "tagline": "Remember longer glowing sequences, then unlock chambers with reverse and mirror recall.",
        "about": "Watch the pattern. Hold it in your head. Then the vault asks you to remember it backwards or across a mirrored grid. Watch the numbered tiles light up, then repeat their sequence. Later chambers switch between forward, reverse and mirror recall. Each completed chamber earns 100 points per tile. Each wrong press deducts 75 points from that chamber and costs a life; a replay deducts 100 points and restarts your input sequence. Chamber scores never go below zero. Sequences grow from three to nine tiles and playback gets faster. Play a UTC daily course or generate a fresh practice run. Share the course seed with friends and save a score card after your run.",
        "howToPlay": "Choose a daily course or fresh practice course. Watch the tiles light up one at a time. Repeat the sequence by tapping the tiles, or using keys 1–9. Read the rule: reverse chambers require the last tile first, while mirror chambers swap the left and right columns. Clear twelve chambers. You have three lives for the whole run and one optional replay in each chamber. Click or tap numbered tiles, or use the number keys 1–9. Tiles follow reading order, left to right. Sound is optional; the numbers and highlights carry all the instructions. If playback is interrupted by switching tabs, resume to watch it again.",
        "keyFeatures": [
            "Twelve escalating memory chambers with three-to-nine tile sequences",
            "Forward, reverse and mirror recall",
            "Replay with a score penalty",
            "Seeded daily and friend courses",
            "Local records and score cards"
        ],
        "screenshots": [
            "/media/echo-vault.png"
        ],
        "sourceName": "ArcadeBloom",
        "sourceUrl": "https://arcadebloom.com/play/echo-vault/",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "arcadebloom:echo-vault",
        "tags": [
            "memory",
            "quick-fix",
            "skill-based",
            "minimal"
        ],
        "addedDate": "2026-09-19",
        "releaseDate": "2026-09-19",
        "featured": true,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "ArcadeBloom discloses AI-assisted code generation on the game page. The game uses deterministic browser JavaScript; no AI model runs during play.",
            "sourceUrl": "https://arcadebloom.com/play/echo-vault/#how-to-play",
            "checkedDate": "2026-09-19"
        }
    },
    ...require('./open-source-web-games'),
    // Creator, rules and AI disclosure: https://github.com/ip-please/ip-please.github.io/blob/main/README.en.md
    // Code licence and author: https://github.com/ip-please/ip-please.github.io/blob/main/LICENSE
    {
        "id": 3067,
        "slug": "ip-please",
        "name": "IP, PLEASE",
        "category": "simulation",
        "tagline": "Inspect digital papers and expose improbable disguises at a satirical checkpoint.",
        "about": "IP, PLEASE is ctnyanya's pixel-art border-inspection satire inspired by Papers, Please. As inspector Claude at the Ministry of Alignment's UTC+8 checkpoint, compare travelers' IP regions, timezones, languages and account details against changing rules. Its six-day story adds quizzes and scanning tools, with two endings and automatic saves after each day. Choose English or Simplified Chinese; the English edition includes newspaper notes explaining the Chinese internet jokes. The fictional checkpoint pokes fun at region-based access restrictions.",
        "howToPlay": "Choose English or Simplified Chinese on the opening screen. Call the next traveler, drag their papers onto the desk and compare them with the Constitution's current rules. Stamp a decision and return the documents. Check new rules and tools each day. Use a mouse on desktop or touch controls with your phone held in landscape.",
        "keyFeatures": [
            "Six story days and two endings",
            "Document checks with changing rules, quizzes and X-ray scans",
            "English and Simplified Chinese with contextual meme notes",
            "Mouse and landscape touch controls",
            "Automatic saves at the end of each day"
        ],
        "screenshots": [],
        "sourceName": "ctnyanya / IP, PLEASE",
        "sourceUrl": "https://ip-please.github.io/",
        "licence": "MIT",
        "licenceStatus": "osi-approved",
        "sourceKey": "github:ip-please/ip-please.github.io",
        "tags": ["text-based", "retro", "story-rich", "open-source"],
        "addedDate": "2026-10-22",
        "releaseDate": "unknown",
        "featured": false,
        "ai": {
            "types": ["ai-assisted"],
            "note": "The creator states that all art, music and sound effects are generated by code written with Claude Code. The game is a static browser application; its fictional inspector Claude does not imply model-driven gameplay. Code is MIT-licensed; the pixel font is separately licensed under SIL OFL 1.1.",
            "sourceUrl": "https://github.com/ip-please/ip-please.github.io/blob/main/README.en.md#credits-and-license",
            "checkedDate": "2026-10-22"
        }
    },
    ...require('./december-web-games'),
    {
        "id": 3156,
        "slug": "hiddeno",
        "name": "HiddenO",
        "category": "puzzle",
        "tagline": "Pick O or X, then guess how many players picked O, including you.",
        "about": "HiddenO is a browser party game from Foreducator for 3–12 friends. In a round, a yes-or-no prompt such as whether you would swap seats to sit by the window asks for two decisions: what you would do, and what you think the group will do. The reveal shows how many chose yes without displaying each person's vote directly to the others. The basic game is free and supports English and Korean; the host signs in to use member-only secret themes.",
        "howToPlay": "Create a room and send the invite link to your friends. Use a mouse or touch to choose O (yes) or X (no), then guess how many picked O, including yourself. If you want to see the flow before your group arrives, try the practice room with bots.",
        "keyFeatures": [
            "Live rooms for 3–12 people",
            "Separate personal vote and group prediction",
            "Browser play without signup for the basic game",
            "English and Korean interface and prompts"
        ],
        "screenshots": [],
        "sourceName": "Foreducator",
        "sourceUrl": "https://www.hiddeno.com/en",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:hiddeno.com/",
        "tags": [
            "text-based",
            "multiplayer",
            "minimal"
        ],
        "addedDate": "2026-12-08",
        "releaseDate": "unknown",
        "featured": false
    },
    {
        "id": 3157,
        "slug": "starship-rivals",
        "name": "Starship Rivals",
        "category": "strategy",
        "tagline": "Build a 3D space warship from 289 parts and test it in automated fleet battles.",
        "about": "Starship Rivals is a free 3D warship builder and space auto battler by Ant Games. Players assemble custom vessels across 30 hulls using 289 parts, then launch them into automated space combat to climb a 1000-place ladder. The game runs directly in the browser with no sign-up, no downloads, and no pay-to-win mechanics. The Ant Games site carries ads, and both English and Simplified Chinese versions are available.",
        "howToPlay": "Pick a hull and fit weapons and defences, or start with Auto Design. Set your range and aim under Tactic, then press Fight to see how the ship fares.",
        "keyFeatures": [
            "3D warship builder with 289 parts and 30 hulls",
            "Automated space combat battles",
            "1000-place competitive ladder",
            "Free to play in the browser with no sign-up or pay-to-win",
            "English and Simplified Chinese interfaces"
        ],
        "screenshots": [],
        "sourceName": "Ant Games",
        "sourceUrl": "https://antgames.ai/play/warship-workshop/",
        "licence": "proprietary",
        "licenceStatus": "proprietary",
        "sourceKey": "url:antgames.ai/play/warship-workshop/",
        "tags": [
            "sandbox",
            "skill-based",
            "experimental"
        ],
        "addedDate": "2026-12-02",
        "releaseDate": "2026",
        "featured": false,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "In its catalogue submission, Ant Games reports using Claude models extensively during development.",
            "sourceUrl": "https://github.com/dgyy/ArcadeBloom-/pull/51",
            "checkedDate": "2026-12-30"
        }
    },
    {
        "id": 3158,
        "slug": "bridge-stress-test",
        "name": "Bridge Stress Test",
        "category": "simulation",
        "tagline": "Build bridges with timber, rope, iron and steel across 60 railway puzzles.",
        "about": "Bridge Stress Test is a free browser-based bridge-building physics simulation by Ant Games. Across 60 levels spanning 5 railway lines, players construct load-bearing spans out of timber, rope, iron, and steel. Live stress colours highlight weak joints under load, and slow-motion break replays show where a structure fails. It plays directly in the browser with no sign-up, no downloads, and no pay-to-win, supported by ads on antgames.ai.",
        "howToPlay": "Choose a level on one of the 5 railway lines, place timber, rope, iron, and steel segments to connect the crossing, and run the train test while watching stress colours and slow-motion break replays to refine your bridge.",
        "keyFeatures": [
            "Four building materials: timber, rope, iron, and steel",
            "60 levels spread across 5 railway lines",
            "Live structural stress colours during tests",
            "Slow-motion break replays to diagnose weak points",
            "Free browser play with no sign-up or install"
        ],
        "screenshots": [],
        "sourceName": "Ant Games",
        "sourceUrl": "https://antgames.ai/play/bridge-stress-test/",
        "licence": "proprietary",
        "licenceStatus": "proprietary",
        "sourceKey": "url:antgames.ai/play/bridge-stress-test/",
        "tags": [
            "physics",
            "sandbox",
            "brain-burner",
            "skill-based"
        ],
        "addedDate": "2026-12-02",
        "releaseDate": "2026",
        "featured": false,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "In its catalogue submission, Ant Games reports using Claude models extensively during development.",
            "sourceUrl": "https://github.com/dgyy/ArcadeBloom-/pull/51",
            "checkedDate": "2026-12-30"
        }
    },
    {
        "id": 3159,
        "slug": "scarecrow-smasher",
        "name": "Scarecrow Smasher",
        "category": "action",
        "tagline": "Move to swing a chained iron ball through 8 enemy waves and the Scarecrow King.",
        "about": "Scarecrow Smasher is a free move-only arena brawler by Ant Games. Rather than aiming or clicking attacks, players focus entirely on movement and momentum while their chained iron ball swings itself into oncoming enemies across 8 waves and the Scarecrow King boss. Runs feature 26 base cards and 10 escalating nights. The game loads directly in the browser with no sign-up, no downloads, and no pay-to-win, supported by ads on antgames.ai.",
        "howToPlay": "Steer around the arena to swing the ball into groups of enemies. Pick upgrades between waves and defeat the Scarecrow King after the eighth wave to clear the night.",
        "keyFeatures": [
            "Move-only controls with a physics-driven swinging chained iron ball",
            "Eight waves followed by the Scarecrow King",
            "26 base cards and six unlockable cards",
            "Free instant browser play with no sign-up or pay-to-win"
        ],
        "screenshots": [],
        "sourceName": "Ant Games",
        "sourceUrl": "https://antgames.ai/play/scarecrow-smasher/",
        "licence": "proprietary",
        "licenceStatus": "proprietary",
        "sourceKey": "url:antgames.ai/play/scarecrow-smasher/",
        "tags": [
            "survival",
            "quick-fix",
            "skill-based"
        ],
        "addedDate": "2026-12-02",
        "releaseDate": "2026",
        "featured": false,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "In its catalogue submission, Ant Games reports using Claude models extensively during development.",
            "sourceUrl": "https://github.com/dgyy/ArcadeBloom-/pull/51",
            "checkedDate": "2026-12-30"
        }
    },
    {
        "id": 3160,
        "slug": "star-against-the-dark",
        "name": "Star Against the Dark",
        "category": "action",
        "tagline": "Line up orbiting worlds to fire beams through waves of enemies.",
        "about": "Star Against the Dark is a free space survivor-like roguelite by Ant Games where orbiting worlds serve as your weapons. Positioning and orbital timing trigger alignment beams against waves of enemies across 5 epochs and 5 bosses, alongside a daily run and an endless mode. It runs directly in the browser with no sign-up, no install, and no pay-to-win, supported by ads on antgames.ai.",
        "howToPlay": "Pilot your star through space while orbiting worlds strike nearby foes, line up orbital positions to trigger alignment beams, clear 5 epochs and 5 bosses, or compete in the daily run and endless mode.",
        "keyFeatures": [
            "Orbiting worlds act as your weapons with alignment beam synergies",
            "5 epochs and 5 distinct bosses",
            "Daily run and endless mode for replayability",
            "Free browser play with no sign-up, download, or pay-to-win"
        ],
        "screenshots": [],
        "sourceName": "Ant Games",
        "sourceUrl": "https://antgames.ai/play/star-against-the-dark/",
        "licence": "proprietary",
        "licenceStatus": "proprietary",
        "sourceKey": "url:antgames.ai/play/star-against-the-dark/",
        "tags": [
            "roguelike",
            "survival",
            "bullet-hell",
            "skill-based"
        ],
        "addedDate": "2026-12-02",
        "releaseDate": "2026",
        "featured": false,
        "ai": {
            "types": [
                "ai-assisted"
            ],
            "note": "In its catalogue submission, Ant Games reports using Claude models extensively during development.",
            "sourceUrl": "https://github.com/dgyy/ArcadeBloom-/pull/51",
            "checkedDate": "2026-12-30"
        }
    },
    {
        "id": 3161,
        "slug": "checkersclub",
        "name": "CheckersClub",
        "category": "strategy",
        "tagline": "Play seven variants of checkers or practise tricky captures in puzzles.",
        "about": "CheckersClub lets you challenge a friend, find an online opponent or play against the computer. Try American checkers on an 8×8 board, then switch to International on a 10×10 board to see how the extra space changes your openings. Between games, you can practise spotting a series of jumps with hints in the puzzle section.",
        "howToPlay": "Choose a variant and a time control in the lobby. Start a match, invite a friend or select Play bots. In American checkers, move diagonally forward and jump over an opposing piece into an empty square to capture it.",
        "keyFeatures": [
            "Seven rule sets including American, Brazilian and International checkers",
            "Timed online matches and private invitations",
            "Computer opponents at different skill levels",
            "Capture puzzles with optional hints"
        ],
        "screenshots": [],
        "sourceName": "CheckersClub team",
        "sourceUrl": "https://checkersclub.com/lobby",
        "licence": "NOASSERTION",
        "licenceStatus": "noassertion",
        "sourceKey": "url:checkersclub.com/lobby",
        "tags": [
            "board-game",
            "turn-based",
            "multiplayer"
        ],
        "addedDate": "2026-12-30",
        "releaseDate": "unknown",
        "featured": false
    },
];
