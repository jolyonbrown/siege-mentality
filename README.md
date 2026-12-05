# Siege Mentality

A casual horde-defence prototype. You hold a round citadel in the middle of the field and the enemy
comes from every bearing at once. You turn the citadel, pour oil, call down lightning, and send out
the riders.

Play it: https://jolyonbrown.com/siege-mentality/ (served by GitHub Pages from this branch).

To run it locally, open `index.html` in a browser. There is no build step. The one dependency is the
copy of three.js in `vendor/`, which draws the tilted view. Opened straight off a disk the game
cannot fetch its recordings (see Sound), so to hear those serve the folder instead, for example
with `python3 -m http.server`.

`icons/` holds the icon a phone shows when the game is added to the Home Screen, and the browser
tab's icon. `icon.svg` is the drawing; the PNGs are that drawing at 180 and 192 pixels.

## Controls

- Drag anywhere (touch or mouse): the citadel follows your finger round its centre, like a wheel.
- Left / right arrows, or A / D.
- Tap or click near the wall to pour boiling oil over that side. Space pours where the crowd at the
  wall is thickest.
- Tap or click out in the field, or straight onto a ram or a giant, and the wizard strikes there.
  The **Lightning** button (or L) strikes wherever the horde is worst. With a mouse, a dashed ring
  shows where a click would strike once the wizard is ready. A tap just outside the wall while the
  wizard is still charging pours oil, since that is what it was most likely meant for.
- The **Sortie** button (or the up arrow / W) sends your riders out where the ballista is pointing.
- The **Rally** button appears once you have lost a wall. It fills as you kill, and when it is full
  it reads **Retake the wall** (or press R).
- The **Pause** button (or P, or Escape) stops the siege until you come back to it. The game also
  pauses itself when the page is put in the background.
- **How to play**, on the title screen and the pause screen, lists all of this in the game. It shows
  the keys only where there is a mouse or trackpad, and says "click" there instead of "tap".

Everything works with a mouse and keyboard as well as by touch: drag with the mouse to turn, click
for oil and lightning, and every button has a key.

## Mechanics in this prototype

- **Turn to aim.** The ballista is fixed to the wall and fires a fan of three bolts straight out, so
  where the citadel faces is where you shoot. Each bolt bursts where it lands and takes everything
  small around it, so sweeping across a squad mows it down. It has long reach but nothing it does
  touches the foot of the wall.
- **Turn to shield.** Each stretch of wall has its own hit points. Attackers stay where they are when
  you turn, so you can swing a fresh stretch round to take the blows.
- **Towers aim for themselves.** Up to four towers, spaced evenly round the wall, of three kinds.
  Ballista upgrades do not apply to them.
  - **Archer towers** loose a volley four times a second at whatever is within reach, right up to
    the wall: the nearest attacker first, the rest of the arrows spread over the crowd. They work on
    a crate when nothing nearer threatens.
  - **Mangonels** lob a stone every second or two at long range. It flattens everything small where
    it lands and staves in rams, giants and catapults. A mangonel picks a catapult first if one is in reach,
    then the thickest part of the horde. It cannot hit anything close under the wall.
  - **Fire towers** throw fire pots. The ground burns for four or five seconds where one breaks:
    spearmen who walk into it die, brutes and siege engines are worn down as they cross.
- **Towers grow.** A Tower crate raises a tower while there is an empty place for one, of whichever
  kind you have fewest (archers first, then a mangonel, then fire). After that it adds a storey to
  the lowest tower, up to three: more reach and more hit points, a bigger volley, heavier stones or
  a wider fire, and the tower is mended in full.
- **Towers fall.** A tower has hit points of its own (a bar shows over it once it is hurt, and it
  burns when it is under half). Anything battering the wall beside a tower batters the tower as
  well, catapults aim their stones at the nearest tower, and a breach opened under a tower brings it
  down. Towers turn with the citadel, so you can swing one out of harm's way. Masons mend towers as
  they mend the wall. A fallen tower leaves a heap of rubble, and the next Tower crate builds there
  again.
- **Boiling oil.** Cauldrons clear everything small at the foot of one stretch of wall and burn for a
  couple of seconds. They refill one at a time.
- **Numbers on everything.** Squads show their head-count, rams and giants show hit points.
- **Crates.** A crate drifts in, stops short of the wall and waits there a while. Shoot it down to
  zero to claim a tower (or a storey on one), a ballista upgrade, another cauldron, riders, or masons.
- **Sortie.** Riders are a stored charge (you start with one, crates give more, three at most).
  Sound the horn and a wedge of fifteen charges out along the ballista's line to the edge of the
  field. The lane lights up as they set off. They ride down everything small in it, slowing where
  they bite into a crowd, and a running count over the wedge shows how many. They also wreck
  catapults and red gates, hurt rams and giants, and carry home any crate they pass.
- **Gold gates** multiply your bolts. **Red gates** multiply any squad that marches through them, and
  soak up bolts until their number is shot down to zero.
- **Breach, swarm, overrun.** A stretch that runs out of hit points becomes a breach. Attackers near
  it pour through into the bailey, where they batter the next wall in and its garrison picks them
  off. The ring is only given up when too many are inside at once (the count shows on the keep).
  A breach turns with the citadel, so you can swing it away from the horde.
- **Barricades.** A breach that nobody is making for is closed with timber after six seconds, at
  about a third of the wall's strength. A bar over the breach shows how close that is. A Masons
  crate walls a breach up in stone and turns timber back into stone.
- **Onion walls.** When a ring is overrun it is left as a ruin, the camera closes in, and the next
  ring fills the same space on screen. Lose the keep and the run ends.
- **Rally and retake.** Falling back is not final. From the wall you fell back to, every kill fills
  the Rally gauge (about a quarter of a wave's heads fills it, more each time you have used it).
  When it is full, **Retake the wall**: the garrison goes out, everything small between the two
  walls is cut down, catapults there are wrecked, rams and giants are driven back hurt, and the
  lost wall stands again at most of its strength with its breaches closed.

- **The wizard.** He stands on the keep with an orb that takes fourteen seconds to charge. A strike
  kills everything small where it lands, then forks three ways and jumps from soldier to soldier
  through the squad. It takes about a third off a ram or a giant, wrecks a catapult, and hurts a
  red gate or a crate. It cannot fall closer to the wall than the oil reaches, and it leaves a
  scorch mark for a few seconds.
- **Relief column.** Every fourth wave three wagons come in from the edge of the field, beside one
  of the horde's roads, carrying masons, riders and oil. Three parties of raiders run out from the
  fog to stop the lead wagon, first on one flank and then the other, and any squad that passes
  close turns on the wagons too. A wagon with the enemy on it halts, and the column halts with it,
  so the wagons only move while you keep the raiders off them. Each wagon's guards cut down a few.
  A wagon that reaches the wall delivers: masons mend the walls or close a breach, riders add a
  sortie, oil adds a cauldron and fills them all. A wagon that runs out of hit points is lost. The
  column does not retake a wall; that is still the rally's job.

Later waves swap more and more of their squads for brutes: a third the heads, several hits each.

## Sound

The horns, the steel, the voices, the engines, the feet and the thunder are recordings, in
`sounds/`. Everything else is made in the browser as it is needed: drums, the bolt of lightning
itself, fire, oil, hooves, falling stone and the chimes.

- **Their horns.** One long deep blast as each wave comes on, and a second, lower still, when a
  giant walks with it. A blare of brass when a whole wall is lost.
- **Your horn.** A hunting-horn signal: its first call for a sortie, the whole of it for a wall
  retaken. Swords are drawn with both.
- **The host.** A crowd shouting runs under the whole battle and swells with the numbers on the
  field and at the wall. Big squads come on with a war cry, sometimes a shout all together. Drums
  beat while they march in, with the tramp of mailed feet and shields beaten in time.
- **The press at the wall.** A sword fight runs under it, louder the more of them are at the wall or
  inside it, with single blows nearer at hand: blade on blade, blows on shields, spear hafts
  knocking and men grunting. The same single blows when riders cut into a crowd or raiders reach a
  wagon. Now and then one of the fallen cries out.
- **The engines.** The ballista thumps for one bolt in three. Tower volleys whistle off. A mangonel
  lets go with a heavier thump and its stone lands with a boom. A fire pot goes up with a whoomp and
  the ground crackles while it burns.
- **Giants and rams.** A giant roars as it arrives, now and then on the way in, and once more,
  lower, as it falls. Its footfalls land with its stride. Rams and clubs land in time with what you
  see.
- **The wizard.** He whispers his incantation for the last few seconds before the orb is full, and
  the spell seals with a ringing sound when it is. Lightning is a crackling zap and then thunder.
  Ask before he is ready and he hisses at you.
- **The relief column.** A soft horn far off, then its band coming on. The band again, close, and
  the garrison cheering when the wagons get in. A wagon breaks up with a crunch.
- Sounds go through a short echo, so the field sounds like open ground with walls round it.
- Phones are fussy about sound: they only allow it from inside a tap, and they take it away when
  the screen locks or you switch apps. So every tap, click and key press checks that sound is
  flowing and wakes it if not. The **Sound** button mutes it.

**Sound check** in the Lab plays each sound on its own, so any one of them can be judged. Pause
first: the Lab is in reach on the pause screen, and there the battle is stopped and silent, so the
sound you ask for is the only one playing.

### The recordings

53 small mono MP3s, about 745 KB in all, cut and levelled from two sets of sources.

**From [Pixabay](https://pixabay.com/sound-effects/).** These are used under the
[Pixabay Content License](https://pixabay.com/service/license-summary/), which allows use in a game
without attribution but does not allow passing the files on by themselves. They are here as part of
the game. Please do not take them from this repository for other work: get the originals from
Pixabay. Each is listed by the name it downloads under, which ends in its number there.

| Files | What | Pixabay download (uploader, title, number) |
| --- | --- | --- |
| `horn.mp3` | their horn, every wave | `magiaz-horn-426570` |
| `doom.mp3` | the second horn, when a giant walks | `freesound_community-dramatic-horn-44005` |
| `brass.mp3` | a wall lost | `charlie_raven-brass-shot-96185` |
| `signal.mp3` | your horn: sortie, wall retaken | `freesound_community-french-horn-signal-3-97844` |
| `far.mp3` | the relief column's horn | `naeftali-horn1-142917` |
| `corps.mp3` | the relief column's band | `freesound_community-fanfare-corps-atmo-field-recording-22372` |
| `clash1` to `clash7` | blade on blade | `freesound_community-sword-against-sword-6341` |
| `clash8.mp3` | blade on blade | `alexis_gaming_cam-epee-342933` |
| `melee.mp3` | the sword fight under the press at the wall | `freesound_community-swordbattle2-56044` |
| `draw1.mp3` | a sword drawn | `freesound_community-draw-sword1-44724` |
| `draw2.mp3` | a sword drawn | `freesound_community-swordraw-89023` |
| `chant.mp3` | the wizard whispering | `freesound_community-wizard-whisper-100425` |
| `seal.mp3` | the orb full | `tommasomotteran-sacred-rune-lock-02-arcane-seal-activation-536458` |
| `roar.mp3` | giants | `freesound_community-dragon-shout-roar-98277` |
| `hey.mp3` | a shout all together | `freesound_community-men-shouting-hey-6376` |
| `bolt.mp3` | ballista and mangonel | `freesound_community-crossbow-firing-95020` |
| `whoosh1` to `whoosh5` | tower volleys | `freesound_community-arrow-cutting-through-the-air-39540` |
| `boom.mp3` | a stone landing, a fire pot, a tower falling | `universfield-cannon-shot-326182` |
| `step1` to `step6` | the host's feet | `u_gbldrzxxl5-footsteps-knight-walking-for-rpgx27s-426521` |
| `stomp1` to `stomp4` | a giant's feet | `freesound_community-slow-footsteps-with-natural-reverb-74565` |

**From [OpenGameArt](https://opengameart.org).** All CC0 (public domain).

| Files | What | From | By |
| --- | --- | --- | --- |
| `wood1` to `wood3` | haft on haft | [Medieval sound effects - Weapon impacts](https://opengameart.org/content/medieval-sound-effects-weapon-impacts) | Ben Jaszczak and Brian Nelson, Still North Media |
| `thud1` to `thud4` | blows on a shield | [10 Impact/Shield Blocks](https://opengameart.org/content/10-impactshield-blocks) | StarNinjas |
| `grunt1` to `grunt6` | men in the press | [15 vocal male strain/hurt/pain/jump sounds](https://opengameart.org/content/15-vocal-male-strainhurtpainjump-sounds) | qubodup |
| `crowd.mp3` | the host, war cries, cheers | [Crowd Shouting/Speaking Ambience](https://opengameart.org/content/crowd-shoutingspeaking-ambience) | StarNinjas |
| `thunder.mp3` | thunder | [Rain + Long Thunder](https://opengameart.org/content/rain-long-thunder) | WuxiaScrub |

To change a sound, replace its file with another MP3 of the same name. Each is played from its
start, so trim any silence off the front. Where one name has several takes (`clash1` to `clash8`),
one is picked at random each time; the number of takes is in `CLIPS` at the top of the sound code in
`index.html`. How loud, how fast (and so how high) and with how much echo each is played is in the
`SFX` table just below that. `crowd.mp3` and `melee.mp3` are loops: 0.3 seconds of lead-in, then 8
seconds (the crowd) or 10 (the swords) that join up with themselves, then 0.3 seconds of lead-out.
If a recording is missing, the game falls back on a synthesised sound for it, or goes without.

The **Lab** button (bottom right, once a run starts) can open a breach, give up the current wall,
send the next wave, raise a tower, hand out riders, fill the rally, charge the wizard, send a relief
column, switch on an auto-defender, speed up time, run the sound check, or swap between the tilted
and flat views. It stays in reach on the pause screen; what it changes there shows once the game
is running again.

## The view

The field is drawn from a three-quarter angle: the citadel sits in the middle of the screen with the
camera above and to the south of it, looking down at about 54°. The rules and the simulation are the
same as before and still run in flat field coordinates. Only the drawing changed.

- three.js (`vendor/three.min.js`, r160) draws the field on one canvas. A second canvas on top
  carries the numbers, edge markers and banners.
- Attackers hidden behind a wall show through it as red silhouettes, and squad numbers are always
  drawn on top, so the far side of the citadel can still be read.
- Dragging and tapping work on the ground under your finger, not on the flat of the screen.
- The old top-down drawing is still there as the flat view. The game uses it when WebGL is not
  available, and **View** in the Lab swaps between the two and remembers the choice.
  `?view=flat` or `?view=tilted` in the address picks one for that visit.
- Walls, towers and the keep are coursed stone with sentries on the turrets and houses in the
  baileys, which burn down with the ring when it is given up. The field has trees, rocks and the
  besiegers' camp round its edge. Tower arrows fly in an arc, and spent shots stay stuck in the
  ground for a few seconds.
- Each tower kind shows what it is: archers under a roof, a mangonel or a brazier and its crew on an
  open top, turning to face what they last threw at. Stones and fire pots fly in an arc, a stone
  stays where it lands, and burning ground is drawn as a scorched patch under flames.
- The horde marches in step (two poses a soldier), lunges at the wall instead of marching once it
  gets there, and leaves its dead on the field for a few seconds. Each squad has its own shade and,
  from eight heads up, a banner under its number. Rams swing their log, giants walk and bring the
  club down on the wall, and catapults have a crew.
- If frames run slow for a few seconds the tilted view drops shadows, then sharpness. `?q=0`, `?q=1`
  or `?q=2` pins the quality (2 is everything on).

## Tuning

All rules and numbers are in the constants at the top of the script in `index.html`. For a quick
balance read, run `__siege.sim()` in the browser console: it plays one full run headlessly with the
auto-defender and returns the wave reached, how often each ring was breached, when each fell, which
towers were lost and to what (`towerLog`), which walls were retaken (`retaken`), how many breaches
were barricaded (`barricades`), how many times the wizard struck (`strikes`), how the relief columns
fared (`relief`: columns sent, wagons in, wagons lost), and who made the kills (`by`: ballista,
archers, everything else, mangonels, fire pots, lightning; `early` is the same split at the start of
wave 10). The auto-defender uses the wizard and turns to shoot raiders off the relief column.
`__siege.sim({ lag: .4, err: .12 })` gives the defender slower reactions and an unsteady aim, which
reads closer to a person than a perfect shot does.

## View mocks

`mocks/` holds static pictures of one posed battle seen three ways, made to weigh up a change of
camera before building one. They are not playable. The tilted one has since been built into the game.

- `view-now-top-down.jpg`: the top-down view the game had then (now its flat view).
- `view-tilted.jpg`: the same layout from a three-quarter angle.
- `view-behind.jpg` and `view-behind-landscape.jpg`: up and behind the keep, looking out along the
  ballista, with the top-down view shrunk to a radar.

`mocks/index.html` draws the 3D views in the browser (`?view=tilt` or `?view=behind`) from
`mocks/state.js`, which is a dump of real game state from `__siege.dump()`. `mocks/pose.js` stages
that battle and writes the dump; it needs Playwright.
