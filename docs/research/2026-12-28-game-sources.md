# December browser game intake

Checked 2026-12-28 against the 91 links supplied by the owner from [the WeChat roundup](https://mp.weixin.qq.com/s/OzsUbh78MK0qeqRQka-q-g). The pasted list is the intake record. The full article was unavailable. The numbers in the first column retain the article order.

**88 outbound listings, 3 holds.** All 91 supplied URLs returned HTTP 200 after redirects. This checks the landing document, not a full game session or device compatibility. We compared titles, play URLs and source identities against the catalogue, checked public pages, controls, credits and available repositories, and wrote new introductions. No game code, cover art, scores or play counts were imported.

**2026-12-29 update.** Under [ADR-0016](../adr/0016-owner-designated-ai-games.md), the owner's AI game list now contributes 76 general AI labels alongside the 12 creator-backed AI-assisted labels. All 88 published games appear in the AI directory. The three holds remain unchanged.

## Reading the table

The submitted handle can be a curator or a platform. Credit follows the project, creator or platform byline. For example, #28 and #29 use the Astrocade publisher account, #63 and #64 use Remix bylines and #86 goes to the [developer-confirmed online game](https://0xfei.itch.io/pocket-fleet). The platform share links for #28 and #30 have been resolved to stable game pages. #35 drops a version parameter. #36 now displays Race My City. #65 uses the spelling on the game page.

Attribution leads were cross-checked using [the public game index](https://game.rpcx.io/), [Frontier Games](https://github.com/theolundqvist/frontier-games/blob/main/data/games.yaml), [coolbat’s source list](https://github.com/coolbat/awesome-gpt-6-3-astra) and [momozi1996’s list](https://github.com/momozi1996/awesome-gpt-6.3-astra-games/blob/main/games.yaml). A post lead is a reference from those indexes. X posts could not be read directly here. Some independent deployments rely on this secondary attribution linked to the matching game. Recheck those handles before outreach. Only first-party game or project disclosures were used for the 12 AI-assisted labels. None of the new games is labelled AI in play.

MIT is recorded for #14, #26, #67 and #73 within each project's stated scope. Third-party assets can have separate terms. All other games use NOASSERTION. The listing date describes the local intake. Unknown release dates remain unknown. The catalogue source is [december-web-games.js](../../src/_data/december-web-games.js), imported by [games.js](../../src/_data/games.js).

## On hold

- **17 · Sections** is a [generative art exhibition](https://fellowship.xyz/exhibition/sections-by-grant-yun). Its viewer has interactive controls, but we found no game objective or game mode.
- **23 · Hit & Run Web** is an unofficial reconstruction. The [maintainer](https://github.com/Vheissu/hit-and-run-web) describes converted assets from a PS2 disc and explicitly limits the MIT grant to original project code. Revisit if a rights-cleared browser edition is identified.
- **27 · Disinfest Inc.** returned a Godot loader titled THE BUILDING NEVER ENDS. Confirm whether this is a renamed build and verify current gameplay instructions before adding a page.

## Source ledger

| # | Supplied link | Submitted handle | Catalogue credit | Catalogue slug | Checks and leads |
| --- | --- | --- | --- | --- | --- |
| 01 | [Aftershock](https://www.spawn.co/@mattshumer/aftershock) | `mattshumer_` | mattshumer | `aftershock` | platform byline |
| 02 | [Vespers of the Drowned](https://vespers-requiem.tokengremlin.chatgpt.site/) | `TokenGremlin` | Token Gremlin | `vespers-of-the-drowned` | [post lead](https://x.com/TokenGremlin/status/2131539222355968228) |
| 03 | [Black Rain](https://blackrain-last-district-7gz.tokengremlin.chatgpt.site/) | `TokenGremlin` | Token Gremlin | `black-rain` | [post lead](https://x.com/TokenGremlin/status/2131546330287784256) |
| 04 | [Sunwind · Aurelia](https://sunwind-cycling-h7k9.tokengremlin.chatgpt.site/) | `TokenGremlin` | Token Gremlin | `sunwind-aurelia` | [post lead](https://x.com/TokenGremlin/status/2131553197080576035) |
| 05 | [Koharu Village](https://playkoharu.online/) | `paarangatrai` | Paarangat | `koharu-village` | Project page |
| 06 | [Formula Racer](https://formula.mindblown.ai/) | `mindblown_ai` | Mindblown | `formula-racer` | [post lead](https://x.com/mindblown_ai/status/2131832153688113499) |
| 07 | [Blacktide: Black Sail Duel](https://blacktide.ododo1981.chatgpt.site/) | `akakuma0219` | akakuma0219 | `blacktide` | [post lead](https://x.com/akakuma0219/status/2131561938668945746) |
| 08 | [Guizang Isle](https://guizang-isle.op7418.chatgpt.site/) | `op7418` | 歸藏 / op7418 | `guizang-isle` | Project page |
| 09 | [Métro Paris Simulator](https://metro-paris-simulator.openai.chatgpt.site/) | `Dimillian` | Thomas Ricouard / OpenAI | `metro-paris` | [AI credit](https://developers.openai.com/showcase/metro-paris) |
| 10 | [Afterlight · Piscine des Ormes](https://afterlight-piscine-des-ormes.openai.chatgpt.site/) | `Dimillian` | Thomas Ricouard | `afterlight-piscine-des-ormes` | [post lead](https://x.com/Dimillian/status/2131676819099361417) |
| 11 | [Dark Veil](https://dark-veil.dimillian.chatgpt.site/) | `Dimillian` | Dimillian | `dark-veil` | Project page |
| 12 | [Spider-Verse Swinging (2.5D)](https://25d.earthtojake.com/) | `earthtojake` | earthtojake | `swingverse` | [post lead](https://x.com/earthtojake/status/2131870711123722654) |
| 13 | [Halation Junction](https://beyond-the-spiderverse.vercel.app/) | `neural_tap` | ishuagra02 | `halation-junction` | [post lead](https://x.com/ishuagra02/status/2131529464366710897) |
| 14 | [Keyboard Skies](https://kevintngo.github.io/keyboard-skies/) | `kevin_t_ngo` | kevintngo | `keyboard-skies` | [repo](https://github.com/kevintngo/keyboard-skies) |
| 15 | [Stay Tuned](https://kevintngo.github.io/stay-tuned/) | `kevin_t_ngo` | kevintngo | `stay-tuned` | [repo](https://github.com/kevintngo/stay-tuned) · [AI credit](https://github.com/kevintngo/stay-tuned#assets-and-credits) |
| 16 | [Exposure](https://sree.world/exposure) | `sreedotworld` | sreedotworld | `exposure-horror` | [post lead](https://x.com/sreedotworld/status/2131937449253417247) |
| 17 | [Sections](https://fellowship.xyz/exhibition/sections-by-grant-yun) | `GrantYun2` | Hold | — | [post lead](https://x.com/GrantYun2/status/2131963551702995075) |
| 18 | [FİSKE · Marble Town](https://mahsumaktas.com/fiske) | `mahsumaktash` | Mahsum Aktaş | `fiske-marble-town` | [post lead](https://x.com/mahsumaktash/status/2131964121541230814) |
| 19 | [Riptide Pinball](https://ixe1.github.io/3d-pinball-gpt-astra-6-3/) | `Ixe1` | Ixe1 | `riptide-pinball` | [repo](https://github.com/ixe1/3d-pinball-gpt-astra-6-3) |
| 20 | [Fruit Blade](https://asv3nd3r.github.io/fruit-blade/) | `asv3nd3r` | asv3nd3r | `fruit-blade` | [repo](https://github.com/asv3nd3r/fruit-blade) · [AI credit](https://github.com/asv3nd3r/fruit-blade) |
| 21 | [Dust Front](https://dust-front.mustafaakin.dev/) | `mustafaakin` | Mustafa Akın | `dust-front` | [AI credit](https://dust-front.mustafaakin.dev/credits) |
| 22 | [PaperRoute](https://www.paperroute.lol/) | `builtbysketch` | BuiltBySketch | `paperroute` | [AI credit](https://www.paperroute.lol/) |
| 23 | [Hit & Run Web](https://vheissu.github.io/hit-and-run-web/) | `CtrlAltDwayne` | Hold | — | [repo](https://github.com/vheissu/hit-and-run-web) |
| 24 | [Slopwater](https://games.tslop.org/slopwater/) | `theo` | TSlop Games | `slopwater` | [project](https://games.tslop.org/) |
| 25 | [Tidebloom Rally](https://bench-portal.pages.dev/games/kart-astra-solo/) | `superalesha` | alesha-pro | `tidebloom-rally` | [AI credit](https://github.com/alesha-pro/bench-portal/blob/main/games/kart-astra-solo/game.json) |
| 26 | [Zork: The Underground Empire](https://zork-underground-empire.netlify.app/) | `emollick` | Ethan Mollick | `zork-underground-empire` | [AI credit](https://github.com/emollick/zork-underground-empire#license-and-credits) |
| 27 | [Disinfest Inc.](https://disinfest.nero-lithos.com) | `Nerolithos` | Hold | — | See below |
| 28 | [SKYRIFT: Sky City Racing](https://www.astrocade.com/s/KcKHjOFiUR) | `PlayAstrocade` | Astrocadegamer123 | `skyrift-sky-city-racing` | [play](https://www.astrocade.com/games/skyrift-sky-city-racing/01M9MGKR15QHM0BNX8JVHV96E6) · platform byline |
| 29 | [Halcyon Reach](https://www.astrocade.com/games/halcyon-reach/01M9MV9Y39CZA95YBFTSRQH3P0) | `PlayAstrocade` | Astrocadegamer123 | `halcyon-reach` | platform byline |
| 30 | [Great Tomorrow](https://www.astrocade.com/s/Pp6ObjJJax) | `VibeCreAI` | VibeCreAI | `great-tomorrow` | [play](https://www.astrocade.com/games/great-tomorrow-astrocade/01M9JKZ0SJNT9CH3GKP4P0WETY) · platform byline |
| 31 | [Ring Rush](https://ringrush.saurav.io/) | `ravsau` | ravsau | `ring-rush` | [post lead](https://x.com/ravsau/status/2131962142769263057) |
| 32 | [Storm Race](https://storm-race.vercel.app/) | `BubuStd` | BubuStd | `storm-race` | [post lead](https://x.com/BubuStd/status/2096587056755638553) |
| 33 | [u/NIVERSE Orbital Duel](https://universe-duel.vercel.app/) | `hayashimon1` | hayashimon1 | `universe-orbital-duel` | [post lead](https://x.com/hayashimon1/status/2096255665778069957) |
| 34 | [Fastlane: Open World Racing](https://tesana.com/game/fastlane-open-world-racing/play) | `Rubzem` | Rubzem | `fastlane-open-world-racing` | [post lead](https://x.com/Rubzem/status/2131878649125343465) |
| 35 | [Grid Hour](https://gridhour.gg/?v=1) | `_0xaryan` | _0xaryan | `grid-hour` | [post lead](https://x.com/_0xaryan/status/2131764358275604868) · [play](https://gridhour.gg/) |
| 36 | [Veloce · Dubai](https://racing.sideprojects.fun/) | `abhagsain` | Anurag Bhagsain | `race-my-city` | [post lead](https://x.com/abhagsain/status/2131659049246581024) |
| 37 | [Apex Run · Eclipse Night](https://lotte000.github.io/apex-run/) | `themianoo` | Lotte000 | `apex-run` | [repo](https://github.com/lotte000/apex-run) |
| 38 | [Jeep Pass](https://starknightt.github.io/jeep-pass) | `prasenx` | StarKnightt | `jeep-pass` | [repo](https://github.com/starknightt/jeep-pass) · [play](https://starknightt.github.io/jeep-pass/) |
| 39 | [Citadel Downhill](https://bike.daracloud.uk/) | `daradoescode` | daradoescode | `citadel-downhill` | [post lead](https://x.com/daradoescode/status/2131632836381962518) |
| 40 | [Slowlane](https://slowlane-omega.vercel.app/) | `prasad_pilla` | Prasad Pilla | `slowlane` | [post lead](https://x.com/prasad_pilla/status/2131765295484424657) |
| 41 | [Afterburn · Rocket Racing](https://afterburn-racing.vercel.app/) | `akshdeeps_001` | akshdeeps_001 | `afterburn-rocket-racing` | [post lead](https://x.com/akshdeeps_001/status/2131787642203451597) |
| 42 | [Serra do Sol · Uno Mille 1996](https://viktorkav.com.br/apoio/uno-com-escada/astra-6-3/) | `krisgale34` | krisgale34 | `serra-do-sol` | [post lead](https://x.com/krisgale34/status/2131567693199454565) |
| 43 | [RacerCr3 · Windup Bay](https://windupbay.vercel.app/) | `DeryaTR_` | Derya Unutmaz | `windup-bay` | [post lead](https://x.com/DeryaTR_/status/2131878174145528269) |
| 44 | [Stillwater Aquarium](https://stillwater-aquarium.vercel.app/) | `DeryaTR_` | Derya Unutmaz | `stillwater-aquarium` | [post lead](https://x.com/DeryaTR_/status/2131476340490580220) · [cross-check](https://www.aimadearcade.com/games/stillwater-1000000048/) |
| 45 | [Whisker Bay](https://play.blcnyy.dev/whisker-bay) | `BLCNYY` | BLCNYY | `whisker-bay` | [post lead](https://x.com/BLCNYY/status/2131511491702518091) |
| 46 | [Foundry Shift](https://foundry-shift.vraserx.chatgpt.site/) | `VraserX` | VraserX | `foundry-shift` | [post lead](https://x.com/VraserX/status/2131466276329455851) |
| 47 | [Last Light: Manhattan](https://play-last-light.kumodeckreview.chatgpt.site/) | `notf` | notf | `last-light-manhattan` | [post lead](https://x.com/notf/status/2131515537612214365) · [control reference](https://neongamewall.com/game/last-light-manhattan) |
| 48 | [Iron Harbor City](https://iron-harbor-city.notf0208.chatgpt.site/) | `notf` | notf | `iron-harbor-city` | [post lead](https://x.com/notf/status/2131562506388955328) |
| 49 | [Glasswork · Saturday House](https://play-glasswork-home.notf0208.chatgpt.site/) | `notf` | notf | `glasswork-saturday-house` | [post lead](https://x.com/jev_chat/status/2131549854115811765) |
| 50 | [Orbit Rally](https://orbit-rally.vercel.app/) | `ky__zo` | ky__zo | `orbit-rally` | [post lead](https://x.com/ky__zo/status/2131976545174749250) |
| 51 | [Break](https://action-3d.cheekygleam4096.chatgpt.site/) | `ice_n_game` | ice_n_game | `break-action` | [post lead](https://x.com/ice_n_game/status/2131776728871887106) |
| 52 | [Blaze Formula](https://chapter01.itch.io/astororacer) | `CHAPTER0423` | Chapter01 | `blaze-formula` | [AI credit](https://chapter01.itch.io/astororacer) |
| 53 | [Formula Apex — Grand Prix](https://formula-apex.zg-r-0461.chatgpt.site/) | `ozzgurolabilir` | ozzgurolabilir | `formula-apex` | [post lead](https://x.com/ozzgurolabilir/status/2131887215982571842) |
| 54 | [Apex GP · Alpine Grand Prix](https://apex-gp-alpine-circuit.humaie-0164.chatgpt.site/) | `camdsmith` | camdsmith | `apex-gp` | [post lead](https://x.com/camdsmith/status/2131679759025496197) |
| 55 | [Stillwater Drive](https://stillwater-drive.active-skink-2673.chatgpt.site/) | `IronWolve` | IronWolve | `stillwater-drive` | [post lead](https://x.com/IronWolve/status/2131813883199529178) |
| 56 | [Sunflower Drive](https://sepehr071.github.io/sunflower-drive) | `jev_chat` | sepehr071 | `sunflower-drive` | [repo](https://github.com/sepehr071/sunflower-drive) · [play](https://sepehr071.github.io/sunflower-drive/) |
| 57 | [Sundown Bay](https://sundown-bay-drive.btc211-9397.chatgpt.site/) | `neural_tap` | gty198 | `sundown-bay` | [post lead](https://x.com/gty198/status/2131623817521057827) |
| 58 | [Harbor GT / Aftertide](https://harbor-gt-production.up.railway.app/) | `neural_tap` | Fahim Rohmon | `harbor-gt` | [post lead](https://x.com/Famingg1/status/2131559216179769812) |
| 59 | [Wreckline — Downtown Destruction](https://name-downtown-stunts.finance501456.chatgpt.site/) | `ImagineArt_X` | ImagineArt_X | `wreckline` | [post lead](https://x.com/ImagineArt_X/status/2131581983147048972) |
| 60 | [Blastyard](https://sebastianparracom.github.io/blastyard/) | `Sebastian_Parra` | sebastianparracom | `blastyard` | [repo](https://github.com/sebastianparracom/blastyard) |
| 61 | [Jozi Rush · Gauteng Taxi Run](https://jozi-rush-by-thami.thami.chatgpt.site/) | `thami_tsa` | Thami | `jozi-rush` | [post lead](https://x.com/thami_tsa/status/2131589720597807214) · [AI credit](https://jozi-rush-by-thami.thami.chatgpt.site/) |
| 62 | [The Slope](https://madebysourasith-sudo.github.io/the-slope-classic/) | `titepommee` | madebysourasith-sudo | `the-slope` | [repo](https://github.com/madebysourasith-sudo/the-slope-classic) · [AI credit](https://github.com/madebysourasith-sudo/the-slope-classic) |
| 63 | [Dust Rally](https://remix.gg/g/dust-rally) | `Laytajor` | lmoul | `dust-rally` | platform byline |
| 64 | [Drift Park Pro-1](https://remix.gg/g/drift-park-pro-1) | `Ibrahim68824060` | abbamusa | `drift-park-pro-1` | platform byline |
| 65 | [Seaghorse Racing](https://seaghorse-racing.klumsy.chatgpt.site/) | `karlprosser` | karlprosser | `seahorse-racing` | [post lead](https://x.com/karlprosser/status/2131945963803791642) |
| 66 | [Mini Worlds](https://mini-worlds-ride.breno12321.chatgpt.site/) | `breno123321` | breno123321 | `mini-worlds-ride` | [post lead](https://x.com/breno123321/status/2131883491360919838) |
| 67 | [Sunskip](https://josh-english-2k18.github.io/webgl-games/experiments/games/space-combat/asteroids/codex/gpt-6-sunskip/index.html) | `neural_tap` | Josh English | `sunskip` | [repo](https://github.com/josh-english-2k18/webgl-games) |
| 68 | [Astral Strike](https://astral-strike-orbit7.blissfulsloth3.chatgpt.site/) | `neural_tap` | mimitabu_lobe | `astral-strike` | [post lead](https://x.com/mimitabu_lobe/status/2131615985992097945) |
| 69 | [Last Second 3.0](https://last-second-voyager.bloomy-dove-5058.chatgpt.site/) | `TePalmania` | TePalmania | `last-second-3` | [post lead](https://x.com/TePalmania/status/2131969256543940731) |
| 70 | [Polar Shift](https://skynet2000.github.io/polar-shift/) | `skynet_tiantian` | skynet2000 | `polar-shift` | [repo](https://github.com/skynet2000/polar-shift) · [AI credit](https://github.com/skynet2000/polar-shift) |
| 71 | [Bloodswarm — Outpost 07](https://bloodswarm-8.gallantaloha16.chatgpt.site/) | `YuriKushch` | YuriKushch | `bloodswarm` | [post lead](https://x.com/YuriKushch/status/2131879749312262429) |
| 72 | [Dead Crossing](https://dead-crossing.swhan0329.chatgpt.site/?lang=en) | `swhan0329` | swhan0329 | `dead-crossing` | [post lead](https://x.com/swhan0329/status/2131703986080399698) |
| 73 | [Frostline — The Signal](https://toltecs101.github.io/frostline/) | `That1AiGuy` | That1AiGuy / Toltecs101 | `frostline-the-signal` | [repo](https://github.com/toltecs101/frostline) |
| 74 | [Laser Drone vs. Spider Swarm](https://railgun-drone-game.vercel.app/) | `jev_chat` | ilvcdotcom | `laser-drone-spider-swarm` | [post lead](https://x.com/ilvcdotcom/status/2131501181126185410) |
| 75 | [Drone Revolt](https://drone-revolt-niboc.thoughtfulhatch8.chatgpt.site/) | `niboc_dev` | Niboc | `drone-revolt` | [post lead](https://x.com/niboc_dev/status/2131956544304545841) |
| 76 | [Sudestada — Buenos Aires](https://sudestada.firt.chatgpt.site/) | `jev_chat` | Max Firtman | `sudestada` | [post lead](https://x.com/maxifirtman/status/2131550554119655506) |
| 77 | [Apagón — Buenos Aires 2049](https://apagon-baires-93.bouncy-toad-0319.chatgpt.site/) | `DotDager` | DotDager | `apagon-buenos-aires` | [post lead](https://x.com/DotDager/status/2131902301136634275) |
| 78 | [Sunbreak](https://sunbreak-arcade.jay-2fd.workers.dev/ultra/) | `neural_tap` | Jay Owen | `sunbreak-ultra` | [post lead](https://x.com/owendesign/status/2131575410236465263) |
| 79 | [Duskward · Cinder Warden](https://duskward-3js.vercel.app/) | `neural_tap` | Mohamed Ashraf | `duskward` | [post lead](https://x.com/MohammedAshraf/status/2131510340601233874) · [cross-check](https://aigamelib.com/games/duskward-cinder-warden) |
| 80 | [Kage · Blade of Night](https://kage-blade-of-night.copperzebra22.chatgpt.site/) | `tohhidd` | tohhidd | `kage-blade-of-night` | [post lead](https://x.com/tohhidd/status/2131747299269218529) |
| 81 | [Emberfall · The Hollow Below](https://emberfall-hollow-playtest.openai.chatgpt.site/) | `chunxiangai` | Thomas Ricouard | `emberfall-the-hollow-below` | [post lead](https://x.com/Dimillian/status/2131495034520297508) |
| 82 | [Moonpaws](https://moonpaws-northern-forest.alina3am.chatgpt.site/) | `jev_chat` | alina_aalx | `moonpaws` | [post lead](https://x.com/alina_aalx/status/2131531872941355413) · [cross-check](https://gameslop.live/games/moonpaws/) |
| 83 | [Old Maintenance Line — Voxel Mock Battle](https://siding-seven-mecha.msz006c1c2.chatgpt.site/) | `neural_tap` | yashiya001 | `old-maintenance-line` | [post lead](https://x.com/yashiya001/status/2131597191823421695) |
| 84 | [S-Style Battle Royale](https://s-shiki-battle-royale.ryuka121212.chatgpt.site/) | `ryuka121212` | しんたろー / ryuka121212 | `s-style-battle-royale` | [post lead](https://x.com/ryuka121212/status/2131896434895048969) |
| 85 | [Shib Survivors](https://shib-survivors-9696.ablemile8.chatgpt.site/) | `kuro_9696_9696` | kuro_9696_9696 | `shib-survivors` | [post lead](https://x.com/kuro_9696_9696/status/2131928406128574797) |
| 86 | [Pocket Fleet](https://aigame.news/zh/games/pocket-fleet) | `FEIlXIE` | FEIBA Games | `pocket-fleet` | [AI credit](https://0xfei.itch.io/pocket-fleet) · [play](https://arena.aigame.news/) |
| 87 | [Survivors](https://remix.gg/g/survivors) | `BLACKST0CK` | blackstock | `survivors-remix` | platform byline |
| 88 | [Wonderland X (Pink Void)](https://wonderland-x.gooooooooor.chatgpt.site/) | `breadswort83287` | breadswort83287 | `wonderland-x` | [post lead](https://x.com/breadswort83287/status/2131726264063164788) |
| 89 | [Everything Eater](https://everything-eater-3d.stunninglark33.chatgpt.site/) | `j4kcdq` | j4kcdq | `everything-eater` | [post lead](https://x.com/j4kcdq/status/2131785511283126492) |
| 90 | [AGAIN. The Pelican Test](https://again-the-pelican-test.vercel.app/) | `neural_tap` | Piko / PikoCosmicPanda | `again-the-pelican-test` | [post lead](https://x.com/PikoCosmicPanda/status/2131619270828454092) |
| 91 | [Pelican Ride](https://pelican-ride-3d-7rd.pages.dev/) | `neural_tap` | Shawn Young | `pelican-ride` | [post lead](https://x.com/yangtingxiao/status/2131608054420701636) |
