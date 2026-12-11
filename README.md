# Siege Mentality

![Siege Mentality: a round citadel of three walls with towers on the outer one, relief wagons coming in on one side and the horde closing in on the others. A hundred waves. One citadel.](docs/banner.jpg)

A casual horde-defence game. You hold a round citadel in the middle of the field through a hundred
waves, and the enemy comes from every bearing at once. You turn the citadel, pour oil, call down
lightning, and send out the riders, while your towers, your Mages' College, your archer
companies and your men-at-arms grow into an army of their own, with a ditch full of stakes
before the wall and, late on, a trebuchet on the keep. The horde has siege towers,
squads marching under locked shields, sappers with casks of wyrmfire, wyverns and named captains
with spells of their own, and on the hundredth wave the Warlord comes himself. From wave 9 the
weather takes a hand: rain, fog and storm each help you and hinder you.

Play it: https://jolyonbrown.com/siege-mentality/ (served by GitHub Pages from this branch), or on
itch.io at https://jolyonbrown.itch.io/siege-mentality (see itch.io below).

<p>
<img src="itch/screenshot-1.jpg" width="32%" alt="Wave 60: Old Thrum and Mother Marrow lead the horde at the outer wall while relief wagons come in from the east">
<img src="itch/screenshot-2.jpg" width="32%" alt="Wave 90: the outer walls are ruins, and the wizard's lightning arcs from the keep into a crowd around Eirwen">
<img src="itch/screenshot-3.jpg" width="32%" alt="Wave 100: Hargast the Warlord and two captains at the last wall, with the horde on every side">
</p>

The pictures are from a siege played by the Lab's auto-defender.

To run it locally, open `index.html` in a browser. There is no build step. The one dependency is the
copy of three.js in `vendor/`, which draws the field. Opened straight off a disk the game
cannot fetch its recordings (see Sound), so to hear those serve the folder instead, for example
with `python3 -m http.server`.

`icons/` holds the icon a phone shows when the game is added to the Home Screen, and the browser
tab's icon. `icon.svg` is the drawing; the PNGs are that drawing at 180 and 192 pixels.

| Where | What |
| --- | --- |
| `index.html` | The whole game: page, styles, rules, drawing and sound |
| `vendor/three.min.js` | three.js, which draws the field |
| `sounds/`, `icons/` | The recordings and the icons |
| `tools/package.py` | Builds the zip that itch.io is given |
| `itch/` | The itch.io page: cover, screenshots, description and settings |
| `.github/workflows/itch.yml` | Sends each new version to itch.io |
| `docs/` | The pictures in this README |
| `mocks/` | Mock-ups of camera angles that were tried (see View mocks) |

## Controls

- Drag anywhere (touch or mouse): the citadel follows your finger round its centre, like a wheel.
- Left / right arrows, or A / D.
- Tap or click near the wall to pour boiling oil over that side. Space pours where the crowd at the
  wall is thickest.
- Tap or click out in the field, or straight onto a ram, a giant or a captain, and the wizard
  strikes there. The **Lightning** button (or L) strikes wherever the horde is worst. Leave a full
  orb alone for a couple of seconds and he strikes there by himself, so lightning never has to be
  asked for: a tap is for when you want to choose the spot. With a mouse, a dashed ring shows
  where a click would strike once the wizard is ready. A tap just outside the wall while the
  wizard is still charging pours oil, since that is what it was most likely meant for.
- The **Sortie** button (or the up arrow / W) sends your riders out where the ballista is pointing.
- The **Rally** button appears once you have lost a wall. It fills as you kill, and when it is full
  it reads **Retake the wall** (or press R).
- The **Pause** button (or P, or Escape) stops the siege until you come back to it. The game also
  pauses itself when the page is put in the background.
- **How to play**, on the title screen and the pause screen, lists all of this in the game. It shows
  the keys only where there is a mouse or trackpad, and says "click" there instead of "tap".
- **About**, beside it on both screens, says who made the game and links to the blog
  (jolyonbrown.com), this repository, the game's itch.io page, X and Ko-fi, with a line of credits
  for the sounds, three.js and the lettering. The links open in a new tab, so a siege in progress is left where it was.
  Back or Escape closes it.

Everything works with a mouse and keyboard as well as by touch: drag with the mouse to turn, click
for oil and lightning, and every button has a key.

## Mechanics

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
  the lowest tower: more reach and more hit points, a bigger volley, heavier stones or a wider fire,
  and the tower is mended in full. Three storeys at first, a fourth from wave 21 and a fifth from
  wave 41. A mangonel or fire tower of four storeys throws two at a time, and of five storeys three,
  each at a different part of the horde. A five-storey archer tower looses nine arrows a volley.
- **Towers fall.** A tower has hit points of its own (a bar shows over it once it is hurt, and it
  burns when it is under half). Anything battering the wall beside a tower batters the tower as
  well, at half strength. Catapults aim their stones at the nearest tower, and a breach opened under
  a tower shakes it badly (three tenths of its strength). Towers turn with the citadel, so you can
  swing one out of harm's way. Masons mend towers as they mend the wall. A fallen tower leaves a
  heap of rubble, and the next Tower crate builds the same kind there again, one storey shorter
  than it was. The masons get quicker as the siege goes on, so a tower is never built with fewer
  than two storeys from wave 11, or three from wave 21. From wave 11, while two or more places
  stand empty, every crate is a Tower crate.
- **Boiling oil.** Cauldrons clear everything small at the foot of one stretch of wall and burn for a
  couple of seconds. A ram or a giant standing there loses about 6% of its strength: half as the
  oil lands and half while it stands in the fire (`OIL_SCALD`, `OIL_SEAR`). They refill one at a
  time.
- **Numbers on everything.** Squads show their head-count, rams and giants show hit points.
- **Crates.** A crate drifts in, stops short of the wall and waits there a while. Shoot it down to
  zero to claim a tower (or a storey on one), a ballista upgrade, another cauldron, riders, masons,
  from wave 8 more men-at-arms, from wave 11 archers, a tome for the college, or stonework, from
  wave 13 a ditch, and from wave 31 a trebuchet. Crates favour towers while there is a tower
  left to build, and the first crate after wave 13 is always the ditch and the first after wave
  31 the trebuchet.
- **Stonework.** A Stonework crate thickens every wall, and the towers on it, by an eighth of what
  they started with. Ten at most.
- **Sortie.** Riders are a stored charge (you start with one, crates give more, three at most).
  Sound the horn and a wedge of fifteen charges out along the ballista's line to the edge of the
  field. The lane lights up as they set off. They ride down everything small in it, slowing where
  they bite into a crowd, and a running count over the wedge shows how many. They also wreck
  catapults and red gates, hurt rams and giants, and carry home any crate they pass. A charge
  strikes a ram, a giant or a captain once as it goes over him, for 80 and 16 more a wave, and
  two or three charges sent out together strike him two or three times.
- **Gold gates** multiply your bolts. **Red gates** multiply any squad that marches through them, and
  soak up bolts until their number is shot down to zero.
- **Breach, swarm, overrun.** A stretch that runs out of hit points becomes a breach. Attackers near
  it pour through into the bailey, where they batter the next wall in and its garrison picks them
  off. The ring is only given up when too many are inside at once (the count shows on the keep).
  A breach turns with the citadel, so you can swing it away from the horde.
- **Barricades.** A breach that nobody is making for is closed with timber after six seconds, at
  about a third of the wall's strength. A bar over the breach shows how close that is. A Masons
  crate walls a breach up in stone and turns timber back into stone.
- **Men-at-arms.** From wave 8 a body of twelve men-at-arms stands on the wall, in blue under a
  white standard, and looks after itself. When a way in is opened and somebody is making for it
  (a breach, or a siege tower's ramp) they go to it along the wall-walk, half the wall round in
  seven seconds, and stand in it. **While one of them is on his feet nothing gets through**,
  small or large. Whoever presses them wears them down: a man is worth 18% of a stretch of wall,
  so a crowd of spearmen costs them a man every two or three seconds, and a giant goes through
  twelve of them in six to ten. Their front rank of six cuts down about six a second in return, or
  chips at the ram or giant in front of it. **A breach they have held for seven seconds is shut
  with timber behind them**, pressed or not; a bar under their number shows how near that is.
  They can only be in one place, and on a ramp there is nothing to shut, so they hold it until
  the tower is destroyed or they are. With nothing to hold they go where they will be wanted: to
  meet a siege tower that is nearly at the wall, or else behind the stretch of wall nearest to
  giving. Half the body's losses are back as each wave begins and all of them when a wave is
  held. A Men-at-arms crate adds six, up to twenty-four. Their number is over them while they
  march or hold.
- **Onion walls.** When a ring is overrun it is left as a ruin, the camera closes in, and the next
  ring fills the same space on screen. Lose the keep and the run ends.
- **A shorter wall is easier to hold.** On the inner wall the towers, the companies and the college
  all work a quarter faster, and on the keep half as fast again. The ballista does not change.
- **Rally and retake.** Falling back is not final. From the wall you fell back to, every kill fills
  the Rally gauge (six tenths of a wave's heads fills it, more each time you have used it, up to
  two and a half times that). When it is full, **Retake the wall**: the garrison goes out,
  everything small between the two walls is cut down, catapults there are wrecked, rams and giants
  are driven back hurt, and the lost wall stands again at most of its strength with its breaches
  closed. A long siege goes back and forth this way many times.

- **The wizard.** He stands on the keep with an orb that takes fourteen seconds to charge. A strike
  kills everything small where it lands, then forks three ways and jumps from soldier to soldier
  through the squad. It takes about a third off a ram or a giant, wrecks a catapult, and hurts a
  red gate or a crate. It cannot fall closer to the wall than the oil reaches, and it leaves a
  scorch mark for a few seconds. When the orb has been full for a little over two seconds
  (`WIZ.own`) and there is a crowd or an engine worth it, he strikes by himself where the horde is
  worst. A tap, the button or L before then puts the stroke where you want it.
- **The Mages' College.** The keep holds a college of mages, and it studies for the whole siege:
  one lesson after another, thirty-nine in all (about an hour and ten minutes of study from first to last). Ten
  spells: eight met by the twelfth lesson and deepened by the lessons after, and two wards that come later. The line under the wall's name says
  what is being learned and how long is left, and a Tome crate is worth forty seconds of study.
  Apart from lightning the mages cast everything by themselves, and a small light for each spell
  they know circles the top of the keep.
  - **Lightning** is the spell you can aim. Each of its six further lessons shortens the charge
    (down to seven and a half seconds), widens the strike and adds forks and jumps.
  - **Magic missiles** come first, about a minute in. The college casts them by itself: a salvo
    of violet bolts every second or so that curve out over the wall and home on the horde, mostly
    on whoever is nearest the wall and wherever the ballista is not pointing. Each bursts on a few.
    Three to a salvo at first, sixteen by the seventh lesson.
  - **Poison cloud** comes fourth. Every quarter of a minute or so the college lays a green cloud
    in the path of the thickest crowd, and whoever walks through it sickens: spearmen drop, brutes
    are worn down, and rams and giants lose a little every second they stand in it. One cloud at
    first, three at a time by the fifth lesson.
  - **Hoarfrost** comes second. A patch of ground near the wall freezes under the thickest crowd
    there, for five to seven seconds: the men in it stand where they are and do the wall no harm,
    and a ram or a giant in it moves and strikes at a third of its pace.
  - **Fireball.** A great ball of fire thrown from the keep into the thick of them. Everything
    small where it lands dies, the ground burns for four seconds, and a ram or a giant loses about
    a tenth of its strength (a captain half that). It is not thrown at a handful.
  - **Dread.** A dark pall laid on a crowd still out in the field. Whoever is in it turns and runs
    back the way he came until it lifts, which buys the wall five to seven seconds and bunches
    them up for everything else.
  - **Risen dead.** Where the enemy's dead lie near the living, eight to sixteen of them get up
    and fall on their old comrades. Each strikes five to nine blows and then lies down again.
    The spell shows for as long as it works: a ring of pale gold light burns on the ground for
    three and a half seconds with a thread running to it from the keep, the dead climb out of the
    earth inside it over the first second, bone-white and glowing so that they cannot be taken
    for the enemy, and the words **The dead rise for you** stand over the place. Once the ring has
    burnt out the band is labelled **RISEN** until the last of them lies down. (Mother Marrow's
    dead come up the same way in her green, under **Their dead rise**.)
  - **Thrall.** The strongest giant in sight is turned, the one at the wall before any other. It
    takes a little under two seconds: the giant stops, a rose ring closes round its feet and
    climbs it, a thread runs to it from the keep, and it clutches its head while its colour
    changes. Then it turns about with a roar, **It fights for you** goes up, and for fourteen to
    twenty seconds it is yours: it goes for the nearest ram, catapult, giant or captain, or else
    for the nearest crowd, and lays about it with its club. It is rose-coloured for as long as it
    is yours, with a mark on the ground under it and **TURNED** and the seconds it has left over
    its head (and on the marker at the edge of the screen when it is out of sight). When the
    spell wears off it falls, and leaves a giant's spoils. A giant nearly dead is not worth
    turning, and no more than two are held at once.
  - **Wall of force** is the thirteenth lesson, and is learned three times. When the horde is
    making for a breach the mages fill it: a slab of blue light with a white frame, taller than
    the wall, with light going up off the top of it. No man comes through it, and since nobody is
    in the breach the carpenters get their six seconds: the breach is shut with timber behind it,
    and the wall of force is let go. It stands eight seconds at most. One breach at a casting at
    first, then two, then three, and a casting every 34, 30 and 26 seconds. A breach the
    men-at-arms are holding is left to them. **A ram, a giant or a captain can break it.** One
    within reach of a breach makes for the wall of force in it as it would for the breach, and
    batters it down: a ram in a second and a half, a captain (or the Warlord) in two, a giant in
    two and a half, and two at once sooner. **Breaking** and a red bar show over it, its frame
    goes from white to red and it shudders, and when it goes the chronicle says who did it: *A
    ram breaks the wall of force in the south-east*, or the captain by name. Brutes, siege towers
    and catapults do not break one. The seconds are in `FORCE.brk`. Over eight of the bot's late
    games (waves 59 to 100) the mages raised about 165 walls of force a game: a little over half
    were let go with the breach timbered up behind them, a quarter were unravelled by a
    necromancer, and about one in six was battered down.
  - **Dome of warding** is the nineteenth lesson, and is learned three times. **It covers the
    keep and no more**, so the mages save it for when the keep is the last wall you hold and is
    close to going: a stretch of it or a tower under three tenths of its strength and still being
    hit (a timbered breach, under half the timber), a fuse with about two seconds left to burn
    against standing wall, or the keep three fifths of the way to being overrun. On the outer and
    inner walls it is never raised. A shell of pale light goes up over the keep, and while it
    stands **nothing of theirs comes through it**: nobody gets in by a breach or a siege tower's
    ramp, blows on the wall do nothing, catapult stones burst on it, a wyvern's fire washes over
    it, and a cask of wyrmfire that goes off against it is wasted. It flares wherever something
    has been stopped. **A captain's own blows and fire come through it at 35%** (a captain at the
    wall, Father Tallow's fire, the Warlord's club); what his horde does under his eye does not.
    Your own arrows, stones and spells go out through it freely. **It has only so much
    strength**: enough to stop 1,200, 1,800 or 2,400 points of harm (a stretch of the keep's wall
    has 340). That runs down by itself in six, eight or ten seconds, and everything the dome
    stops comes off it as well, at its full weight: a spear's blow, a stone (68), a cask (289),
    the 65% of a captain's blow that it bears. What is left is shown over its crown (**DOME
    58%**), and its panes go dark as it weakens. Nothing touching it, it fades when its time is
    up; under a hard assault it is spent sooner, and **breaks**. It counts as broken if blows
    took a quarter of its strength or more (`DOME.brk`), whether a blow or the clock took the
    last of it. Over eight of the bot's late games it stood three and a third seconds on
    average; seven domes in ten were broken, nearly three in ten were snuffed out, and hardly
    any ran down untouched. It can be raised again 80, 70 or 60 seconds after the last casting.
- **Archer companies.** From wave 11 an Archers crate musters a company of sixteen bows in the
  bailey: two companies at most to begin with, one more each chapter, five in all from wave 41.
  Every three seconds or so each company looses a massed volley over the wall onto the thickest crowd on its side of the field.
  Later crates reinforce them, to twenty-four bows from wave 41 and thirty-two from wave 61, and
  the bigger companies shoot heavier arrows that tell on brutes. Standing in the bailey, each
  company also lets the ring take six more attackers inside before it is given up, and adds its
  blades to the garrison's.
- **The ditch and stakes.** From wave 13 the first crate has a ditch cut round the wall you
  hold: a trench with a bank of spoil behind it and sharpened stakes leaning out of it. It lies
  in the ground, so it does not turn with the citadel, and it is kept in twenty-four stretches,
  each with its own strength. Every man who comes over the lip treads his stretch down a little
  (a stretch takes 140 of them), goes through it at two fifths of his pace, and about one in
  seven stays on the stakes. A brute treads it three times as hard, and one caught on the
  stakes loses a third of his strength. **A testudo has to open** its shields at the lip, well
  short of the wall. **Rams and siege towers
  cannot cross it**: each stops at the lip for three seconds and fills its stretch in (*Filling
  the ditch* over it), and whatever follows that way walks straight over. Giants wade it at
  half their pace and sappers scramble through. The ditch lies within reach of the oil, so a
  pour catches whoever is held up in it. As a stretch is trodden down its stakes thin out, its
  bank sinks and the trench fills with pale earth. **Your men dig a stretch out again once it
  has been left alone for six seconds**, a twelfth of it a second, so turning the ballista on
  one front buys the ditch back there; a Masons crate digs all of it out at once. Two more
  crates (from waves 33 and 53) cut it deeper: 210 and then 280 men to a stretch, more stakes,
  and four and five seconds for an engine to fill it. A wall that falls takes its ditch with
  it, and a new one is cut the same way before the wall you fall back to, starting about
  twelve seconds after you get there.
- **The trebuchet.** From wave 31 the first crate raises a trebuchet on the keep, on a timber
  deck that travels round the drum. It aims for itself, and comes round to face its mark
  whichever way the citadel is turned. Every thirteen seconds it throws one great stone a long
  way out: nothing nearer than 150 is for it (that ground is the towers') and nothing further
  than 300. It picks the biggest thing standing out there: a catapult first, then a captain, a
  siege tower, sappers, a giant, a ram, and failing those the thickest of the crowd, and it
  leads whatever is walking. **A gold ring on the ground shows where the stone will come
  down**, closing as it falls. It kills every man where it lands, smashes a catapult outright,
  and takes two fifths off a siege tower, a third off a ram, a seventh off a giant and a
  thirtieth off a captain. Then it bounds once, thirty further along the line it came in on,
  for about a third as much, and lies where it stops. Two more crates (from waves 51 and 71)
  hang a heavier counterweight on it: a stone every ten and a half seconds, then every eight
  and a half, and a little wider each time. The horde answers it: a sixth catapult comes with
  every wave from wave 31, and a seventh from wave 51.
- **Relief column.** Every fourth wave three wagons come in from the edge of the field, beside one
  of the horde's roads, carrying masons, riders and oil. Three parties of raiders run out from the
  fog to stop the lead wagon, first on one flank and then the other, and any squad that passes
  close turns on the wagons too. A wagon with the enemy on it halts, and the column halts with it,
  so the wagons only move while you keep the raiders off them. Each wagon's guards cut down a few.
  A wagon that reaches the wall delivers: masons mend the walls or close a breach, riders add a
  sortie, oil adds a cauldron and fills them all. A wagon that runs out of hit points is lost. The
  column does not retake a wall; that is still the rally's job.

Later waves swap more and more of their squads for brutes: a third the heads, several hits each,
and more hits the later the wave.

### The campaign

- **A hundred waves in ten chapters.** The horde grows fast for the first twelve waves and steadily
  after that. Every tenth wave is an assault from every side with two fifths more heads, and the
  wave after it is a lull. Fronts grow from one to six, a wave brings up to eight rams (ten in an
  assault) and five catapults (six from wave 31 and seven from wave 51), and giants come every fifth wave and with every wave past the
  twelfth. Brutes toughen slowly to wave 70 and quickly from there, so the last three chapters are
  the hard ones. A wave does not wait for the one before it to be cleared: the next comes on
  fourteen seconds after the last of them has marched.

![The five captains and the Warlord, each seen from the front and from behind: Old Thrum, an ogre with a kettledrum; Mother Marrow, robed, with antlers and a staff of bones; Eirwen, riding a white stag; Father Tallow, in a red bell of a robe crowned with candles; Corvin, on stilts in a beaked mask; and Hargast, in black plate with a sword as long as he is.](docs/captains.jpg)

![The four captains of the later waves, each seen from the front and from behind: Hesper, in a coat of wyvern hide with a fledgling on her glove and a lure whirling over her head; Master Hobb, broad, in a leather apron, with a hoist and a lantern over his head and a cog on his back; Dame Orla, in plate behind a tall blue pavise with a standard at her back; and Widow Sorrel, grey under a veil, with a distaff of cloud and mist round her feet.](docs/captains2.jpg)

- **Captains.** Every tenth wave is led by captains of the Warlord, guarded by brutes. No
  two look alike (see above). A captain comes to within sight of the wall, stops there for about
  forty seconds working his craft, and then advances on the wall like a giant. Kill him and
  his craft stops at once, and he leaves spoils. The first five come one at a time over the first
  fifty waves. Three of them are slain where you meet them; the Ember-priest and the Hex-speaker
  are only driven off, and come back beside the Warlord. From wave 60 four more come two at a
  time, each of them twice: driven off the first time and slain the second, and the screen says
  so.
  - **Old Thrum, Drummer of the Host** (wave 10): a squat ogre with a kettledrum slung
    on his belly and a rack of trophies on his back. While he lives the whole horde marches three
    tenths faster, and the march is beaten quicker.
  - **Mother Marrow, the Bone-caller** (20): tall, thin and antlered, ribs worn outside
    her robe, hanging a little above the ground with skulls circling her. Every nine seconds a
    squad of their dead gets up, green, near where men have just fallen.
  - **Eirwen Whitebreath, the Rime-witch** (30): rides a white stag with antlers of ice.
    Every nine seconds she freezes the tower nearest her for five and a half seconds. A frozen tower turns white and does not shoot.
    Turning the citadel takes a tower out of her reach.
  - **Father Tallow, the Ember-priest** (40, 100): a fat priest in a bell of red robes,
    crowned with lit candles and swinging a censer. Throws fire at the nearest tower, or at the
    wall if no tower is in reach.
  - **Corvin Nine-tongues, the Hex-speaker** (50, 100): a beaked mask under a crooked hat, a
    cloak of feathers, and stilts. While he lives the wizard's orb and all the mages' spells go at
    less than half speed. A violet thread runs from his beak to the keep.
  - **Hesper Hookglove, the Wyvern-keeper** (60, 80): a huntress in a coat of wyvern hide under a
    wyvern's skull, a fledgling on her glove and a lure whirling over her head. Five seconds
    after she comes into sight, and every eight after that, she whistles a wyvern down, for as
    long as there are fewer than three in the air. The ones she calls take half as much again
    to bring down, and while she is in the field every wyvern stoops again in a little over
    four seconds, not seven. When she falls, the wyverns still up turn back into the dark.
  - **Master Hobb, the Engine-wright** (60, 90): as broad as he is tall, in a leather apron, with
    a maul, a cog on his back and his lantern hung from a hoist over his head. Every ten
    seconds an engine is knocked together beside him, a catapult and then a ram, turn about:
    up to four catapults standing and three rams rolling, and wreck one and another goes up in
    its place. While he is in the field every catapult out there loads in half the time. His
    engines outlive him, and the wave is not held until they are wrecked too.
  - **Dame Orla Steelhedge, the Shield-marshal** (70, 90): bright plate, a crest across her helm,
    a pavise as tall as her shoulder, a mace, and a standard at her back. From the moment she
    takes the field every company big enough comes on as a testudo, and the brutes who set out
    while she lives take two fifths more killing. When she falls, every shield on the field
    comes down.
  - **Widow Sorrel, the Fog-wife** (70, 80): grey under a long veil, with a distaff of cloud and
    a spindle that never stops. Fog comes down as she comes into sight, whatever the weather
    was, and it is thicker than the sky's own: nothing is seen beyond 150, not 200. She comes
    in to 132 to stand inside it herself, so a captain who stands off with her at 188 is hidden
    from your towers, your mages and the trebuchet. The ballista can still shoot blind into
    the fog. When she falls the sky goes back to what it was doing.
- **Siege towers.** From wave 15 a siege tower rolls up with every other wave and with every
  assault, two at a time from wave 45 and three from wave 75: timber on four wheels, hung with
  hides and pushed by its crew at about a giant's walk, with half a giant's strength. It batters
  nothing. When it reaches the wall its ramp drops (**RAMP DOWN** over it, and a line in red in
  the chronicle), and from then on the men round it climb it and come over the wall five a
  second, breach or no breach, whichever stretch of wall is turned to face it. A wall can be lost
  to one tower without a stone out of place. It is timber, so **fire is what it fears**: a pour
  of oil takes 15% of it at once and then burns it five times as fast as it would a ram, ground
  set alight by a fire pot takes 6% of it a second, and a mangonel's stone and the mages'
  fireball each do it two and a half times the usual harm. Bolts do it no special harm, but they
  add up. Stop it on the way in if you can. If it docks, the men-at-arms hold the top of the
  ramp, where only four can come at them at once, while you burn it. The wave is not held while
  one stands. Its hit points are over it, and a marker at the edge of the screen points to it.
- **The testudo.** From wave 18 one squad of spearmen in each wave (two from wave 30, three from
  wave 60, and one more with every assault) comes on in a close block with its shields locked
  overhead, one red shield over every man. **Arrows and bolts stop on the shields.** Each one
  that lands is spent there, with no burst and no going on through the ranks, and a shield
  takes two before it falls away. So the ballista, the archers on the towers and the companies
  in the bailey have to strip a man before they can kill him. Whatever comes down heavy or
  burns goes straight through: a mangonel's stone, fire pots, oil, lightning and every spell of
  the college, and the riders and the men-at-arms cut into it as into anyone. It marches at
  four fifths of a loose squad's pace. The shields come down when it reaches the wall or a
  breach, or when dread sends it running. **TESTUDO** stands over it, with a bar for the
  shields it has left, and shields knocked away are drawn falling.
- **Sappers.** From wave 27 a party of sappers comes with every third wave (two parties from
  wave 60, and one more with every assault): four men at a run under a timber screen on wheels,
  carrying **a cask of wyrmfire**. They are quicker than any engine. The screen is as strong as
  your ballista is: about five seconds of fire held on it at the middle of the field shoots it
  to pieces, however far the siege has gone, and stones, fire and lightning break it too. Kill
  the party on the way in and the cask goes off where it stands, among the horde, and sets off
  any other cask in reach. If it gets to the wall the fuse is lit, and **nothing puts it out**.
  A number counts eight seconds down over the cask, with a bar, and the stretch of wall standing
  in front of it glows green. While a fuse burns every stretch of the wall shows its strength, so
  the soundest is easy to pick. When the fuse has burnt down the cask takes 85% of a whole
  stretch's strength off whichever stretch is in front of it at that moment: a sound stretch is
  left on its last legs, one already battered is breached. So in those eight seconds **turn
  your soundest wall to face the cask**, or a breach that is already lost (men-at-arms standing
  in that breach lose a third of their number). Hoarfrost on the spot slows the fuse. A pour of
  oil is four times as hard on the party as on a ram. The wave is not held while a fuse burns.
- **Wyverns.** From wave 25 a wyvern comes with every third wave (and one more with each assault,
  two at a time from wave 61, never more than three in the air). It flies in over the horde and
  circles the wall, too high for the towers, the companies and every spell: **nothing reaches it
  but the ballista**. After seven seconds on its round it stoops on the nearest tower, hangs in
  front of it and breathes fire for nearly two seconds, which costs a tower of five storeys about
  a tenth of its strength and a new one nearly a fifth (a third of a wall's worth either way);
  with no tower in reach it burns the wall. Then it climbs away and comes round again. Turn the
  ballista on it and it comes down in three to five seconds of fire, since its strength is
  measured in what your ballista throws: aim at the beast where you see it, and the bolts that
  find it are drawn going up. A wyvern shot down coasts away from the wall on dead wings for a
  second and a half and comes down on whoever is under it. It does not stop there: it cuts a
  furrow through them, and what is left of it lies burning for six seconds (three in rain). A
  giant in its way loses a tenth of his strength, and a catapult is wrecked. **Shot down as it
  stoops or breathes, with the fire in its throat, it bursts where it lands**: everything small
  within 44 dies, a giant loses a fifth, a captain a tenth, and catapults are wrecked. Turning the
  citadel while it breathes takes the tower out of the fire. The wave is not held while one is
  still up. Its hit points are over it, and a marker at the edge of the screen points to it.
- **Necromancers.** From wave 44 a necromancer comes on behind the horde with every third wave
  (two of them from wave 72, and one more with every assault): a thin figure in a black cowl
  with a skull for a face, alone, with three more skulls going round him. He halts 170 out, well
  short of the wall, and comes no nearer. Three seconds after he is within 240 he begins to
  work, and he works again every eight seconds, one thing at a time. **The college's work is
  undone first**, and its wards before anything. If the dome is up he snuffs it out, whatever
  strength it has left: it goes dark a pane at a time, and a necromancer already in reach when
  it is raised turns to it and has it out in two and a half seconds. If walls of force are standing he unravels every one of
  them at one working, and those breaches are open again. If three or more of the dead your mages
  raised are standing, they are his at his next working, where they stand. Failing that, a giant the college has turned is the
  horde's again and goes back to walking on the wall. Otherwise **he gets the horde's own dead
  up**: a company of spearmen (fourteen at wave 44, twenty-one at wave 100) rises from the
  fallen who lie near him, or out of the ground in front of him, and marches on the wall. He
  holds up ninety at most. His dead have a cold light on them, so they can be told from the
  rest, and **when he dies every one of them falls where it stands**. He has less than half a
  giant's strength. The wizard, left to himself, strikes a necromancer before anything but a
  giant; the mangonels and the trebuchet put only catapults ahead of him, and a trebuchet stone
  takes seven tenths of what it would take off a catapult. In ordinary fog he can still be seen
  where he stands; in Widow Sorrel's he cannot, and then only the ballista, shooting blind, can
  reach him. The wave is not held while he stands. If the Warlord falls he runs with the rest.
- **Weather.** From wave 9 the weather turns now and then. A spell of it lasts two or three
  waves, three to five clear waves follow, and the kinds come round in no fixed order, never the
  same twice running. The first is always rain, and the hundredth wave is always fought under a
  storm. It sets in as a wave begins and comes on over about five seconds: the chronicle says
  so, the wave's banner says what it means, and its name stays in the top right corner, under
  the count of the slain, for as long as it lasts. Each kind helps and hinders.
  - **Rain.** Burning oil, ground set alight by a fire pot or by the mages' fireball, and the
    fire a cask of wyrmfire leaves behind all burn half as long. Rams and siege towers bog down
    and roll three tenths slower. So the wall is hit later and a siege tower is longer under
    your stones, but fire, which is what a siege tower fears, does half its work.
  - **Fog.** Sight ends 200 from the keep, where on a clear day it ends at 300 (the wall stands
    at 100). Nothing of yours reaches past it: not the towers, the mangonels or the fire pots,
    not the companies, the wizard or the college, and the trebuchet is left the narrow ground
    between 150 and 200. Nothing out there has a number over it or a marker at the edge of the
    screen. The catapults stand just beyond it, safe, but they are blind too: they cannot pick
    out your towers, and their stones fall on the wall instead. A captain halts just inside it,
    where he can still be seen and struck. The ballista shoots as far as ever, into what you
    cannot see.
  - **Storm.** The wind carries off half your archers' arrows: half of what a tower looses and
    half of every company's volley sails away to the east and comes down in the grass, hurting
    nobody. Bolts, stones, fire pots and spells fly as they always do, and so does an arrow shot
    straight down at whoever is at the foot of its tower. The wizard gathers lightning twice as
    fast. Lightning a long way off lights the field for an instant every five
    to eleven seconds.
- **Hargast, Lord of the Long Siege.** The Warlord leads wave 100, with Father Tallow and Corvin
  at his side: black plate, a crowned and horned helm, two banners at his back, taller than a
  giant, with a sword as long as he is. He has several times a captain's strength, he sends brutes on ahead, and the horde
  hits the walls a fifth harder while he lives. He stays back until both his captains are dead
  and then comes on himself. **His horde does not thin out while he stands.** Once the wave's
  own companies have all come, another comes out of the dark every three seconds or so whenever
  fewer than five hundred of them are left on the field, each about half the size of one of the
  wave's own, so he is never left to face the keep alone. **Kill him and the siege is broken**:
  no more come, the whole horde turns and runs for the dark at more than twice its marching
  pace, giants and engines with it, and the garrison cuts down whoever is still inside the
  walls. The ending begins about a second after the last of them is out of sight, some six
  seconds after he falls. The numbers are in `LORD.war`: `field` (how many on the field is
  enough), `more` (seconds between companies), `moreN` (their size against one of the wave's
  own), `run` and `runHv` (how fast men and engines run), and `calm` (the pause before the
  ending).
- **A name and a bar.** While a captain is on the field his name and title are at the top of the
  screen, with his strength as a bar under them and a line saying what he is doing to you. His
  short name is over his head with his hit points, and on the marker at the edge of the screen
  when he is out of sight. The names, titles and lines are in the `LORD` table (`who`, `name`,
  `title`, `does`), so they are easy to change.
- **The chronicle.** The last four things that happened are listed in the top left corner, newest
  at the bottom, each in the colour of whoever did it: a wave coming on or held, a captain taking
  the field, a wall breached, lost or retaken, a tower lost and to what, a crate and what was in
  it, a lesson learned, every spell the college casts and where ("in the south-east": south is
  towards you), a giant walking or falling, a siege tower rolling up, docking and burning, the
  men-at-arms taking a breach or a ramp, a testudo coming on or broken open, sappers running in,
  killed, or lighting their fuse, and what the wyrmfire did, the trebuchet smashing a catapult,
  a wyvern, the relief column, the riders, the oil. A
  line fades after about eleven seconds, and the same thing twice running is one line with a
  count. **Pause to read further back**: up to nine lines, none of them faded. It never takes a
  tap, it moves down out of the way of a captain's name, and a long line is never cut in half.
- A whole campaign takes a little over an hour.
- **The ending.** When the last of them falls the buttons and numbers clear away. The college sends
  thirty lights up from the keep to burst over the citadel, a gold standard is run up on every
  tower, and the view drifts slowly round the walls. From seven seconds in, the murk the horde came
  out of lifts into morning: the sun drops low and turns gold, shadows run long across the field,
  and the country beyond the edge of the field shows for the first time. The last screen comes up
  over this. It gives the siege a name (*The Unbreached* if no wall was given up, *Warden of the
  Walls* for three or fewer, *Lord of the Last Keep* if it was won from the keep, *The Unyielding*
  for fifteen or more, otherwise *Breaker of the Siege*), says which arm did most of the killing,
  and counts up the slain, the walls lost and the time. The timings are in `FETE`. With reduced
  motion set, the view stays still and nothing flashes.
- **A siege broken is remembered.** The title screen says so from then on, with the quickest time
  (kept on this device, in the browser).
- **Your place is kept.** The game saves as each wave begins (on this device, in the browser), so
  the title screen offers **Continue** next time. A wave taken up again starts with a clear field.
  A siege saved before the college had wards is taken up again already knowing the ones a new
  campaign would have learned by that wave (Wall of force by waves 32, 64 and 88, the Dome by 48,
  79 and 97; the waves are in `WARD_BY`), and the chronicle says so. Otherwise its next six
  lessons would all be wards, and its killing spells would fall behind.
- **Try again from the chapter.** If the keep falls, **Try again from wave N** goes back to the
  start of that chapter, with everything as it stood then. **New siege** starts over.
- **The garrison and the heavy things.** A ram or giant that gets inside a wall is worn down by the
  garrison at a fixed share of its strength a shot, so even the last rams can be dealt with there.

## itch.io

The game is on itch.io at https://jolyonbrown.itch.io/siege-mentality, packed and sent there the
same way as its siblings. `python3 tools/package.py` writes
`dist/siege-mentality-html5.zip`: `index.html` at the top level with `vendor/three.min.js`,
`icons/` and `sounds/`, and nothing else (60 files, about 960 KB). The same sources always give
byte-for-byte the same zip.

`.github/workflows/itch.yml` builds that zip and uploads it with butler, itch.io's own uploader,
to a channel called `html5` at `jolyonbrown/siege-mentality`, on every push to the repository's
default branch (the branch GitHub Pages serves, whatever it is called), or when it is run by hand
from the Actions tab. It needs one repository secret, `BUTLER_API_KEY` (an itch.io API key, from
itch.io → Settings → API keys), added under **Settings → Secrets and variables → Actions**. Until
that secret exists the workflow says so and sends nothing. It fetches the code with plain `git`
rather than `actions/checkout`, because this repository keeps its history in SHA-256 and that
action (at v4) cannot fetch it. The itch.io page has to be created first, by hand: `itch/README.md` has the settings, the description, the tags, the cover and five
screenshots, all taken from a siege played by the Lab's auto-defender.

On itch.io the game runs in a frame on itch's own domain. Nothing in it depends on where it is
served from: every file is fetched by a relative path, and saving is wrapped so that a browser
which refuses a framed page its storage (Safari does) costs only **Continue** and the best wave.
Saved sieges are kept per site, so a siege on itch.io and one on jolyonbrown.com are separate.

## Sound

The horns, the drums, the steel, the voices, the engines, the feet and the thunder are recordings,
in `sounds/`. Everything else is made in the browser as it is needed: the bolt of lightning itself,
fire, oil, hooves, falling stone and the chimes.

- **Their horn.** One long deep blast as each wave comes on, and the same blast again, lower and
  longer, when a giant walks with it. A blare of brass when a whole wall is lost.
- **Your horn.** A hunting-horn signal: its first call for a sortie, the whole of it for a wall
  retaken. Swords are drawn with both, and the men shout once.
- **The march.** A bass drum beats while they come in, four slow beats and then a rest, with the
  tramp of mailed feet and shields beaten in time. Louder the more of them are still on the way.
- **The press at the wall.** A sword fight runs under it, louder the more of them are at the wall or
  inside it, with single blows nearer at hand: blade on blade, blows on shields, spear hafts
  knocking and men grunting. The same single blows when riders cut into a crowd or raiders reach a
  wagon. Now and then one of the fallen cries out.
- **The engines.** The ballista never stops, so it makes no more than a faint tick for each bolt.
  Tower volleys whistle off. A mangonel lets go with a thump and its stone lands with a boom. A fire pot goes up with a whoomp and
  the ground crackles while it burns.
- **Giants and rams.** A giant roars as it arrives, now and then on the way in, and once more,
  lower, as it falls. Its footfalls land with its stride. Rams and clubs land in time with what you
  see.
- **The wizard.** He whispers his incantation for the last few seconds before the orb is full, and
  the spell seals with a ringing sound when it is. Lightning is a crackling zap and then thunder.
  Ask before he is ready and he hisses at you.
- **The mages and the companies.** These go off all the time, so they are kept small and spaced
  out: a thin glassy note for a salvo of missiles (one every second and a half at most) and a soft
  pop where one bursts, a low hiss for a poison cloud, a brush of arrows for a company's volley.
  Three rising notes when a lesson is learned. The newer spells are quiet too: a glassy note a
  long way off for frost (theirs or yours), something low under the ground for dread, a breath
  out of the earth when the dead rise (theirs or yours). A fireball lands like a fire pot and a stone together, and a giant roars when it is
  turned.
- **Wyverns.** A thin high screech as one arrives and again each time it stoops, then the sound
  of a fire pot while it breathes. Shot down, it groans like a giant and lands like a stone.
- **Necromancers.** Nothing new to hear. The breath out of the earth that goes with any raising
  of the dead, once as he arrives and once at each working, and a giant's roar, quieter, when he
  frees one the college had turned.
- **Wards.** One soft rising note as a wall of force goes up, a low swell with a little air in it
  as the dome is raised, and a thin glassy note falling away when a necromancer undoes either,
  the dome is broken, or a wall of force is battered down.
  Each is quieter than the lesson chime, and nothing sounds while a ward stands or when something
  is stopped by one.
- **Siege towers and men-at-arms.** Nothing new to hear. Timber and a thud as a ramp comes down,
  a crash when a tower burns or breaks, and steel now and then where the men-at-arms are fighting.
- **Sappers and the testudo.** A spit and a short hiss as a fuse is lit, a small tick for each of
  its last three seconds, and one deep boom when the wyrmfire goes off, lower than a fire pot's
  and longer in the ground. A clatter now and then as shields are knocked off a testudo, and
  once more as the formation breaks. Each is quiet, and none of them goes on.
- **The trebuchet.** A knock of timber and a rush of air as the arm comes over, and a low, short
  thump when the stone lands, with a smaller one for the bound. Both are quieter than the
  mangonels. The ditch has no sound of its own: men fall in it as they fall anywhere.
- **Weather.** Rain and fog are silent. A storm has far thunder: a low, soft roll a second or two
  after some of its flashes, never louder than the battle and never continuous.
- **Captains.** They have no sound of their own beyond what their craft makes. Old Thrum
  quickens the beat of the march while he lives, Hesper's wyverns screech as they come, Master
  Hobb's catapults and rams go up with a knock of timber, Dame Orla's shields come down with a clatter,
  and Hargast groans like a giant when he falls.
- **Victory.** Your horn's whole signal and the band, when the hundredth wave is held. Each of the
  college's lights bursts with a soft thump, a long way up.
- **The relief column.** A soft horn far off, then its band coming on. The band again, close, and
  a shout from the wall when the wagons get in. A wagon breaks up with a crunch.
- Sounds go through a short echo, so the field sounds like open ground with walls round it.
- Phones are fussy about sound: they only allow it from inside a tap, and they take it away when
  the screen locks or you switch apps. So every tap, click and key press checks that sound is
  flowing and wakes it if not. The **Sound** button mutes it.

**Sound check** in the Lab plays each sound on its own, so any one of them can be judged. Pause
first: the Lab is in reach on the pause screen, and there the battle is stopped and silent, so the
sound you ask for is the only one playing.

### The recordings

55 small mono MP3s, about 670 KB in all, cut and levelled from two sets of sources.

**From [Pixabay](https://pixabay.com/sound-effects/).** These are used under the
[Pixabay Content License](https://pixabay.com/service/license-summary/), which allows use in a game
without attribution but does not allow passing the files on by themselves. They are here as part of
the game. Please do not take them from this repository for other work: get the originals from
Pixabay. Each is listed by the name it downloads under, which ends in its number there.

| Files | What | Pixabay download (uploader, title, number) |
| --- | --- | --- |
| `horn.mp3` | their horn: every wave, and lower for a giant | `magiaz-horn-426570` |
| `brass.mp3` | a wall lost | `charlie_raven-brass-shot-96185` |
| `signal.mp3` | your horn: sortie, wall retaken | `freesound_community-french-horn-signal-3-97844` |
| `far.mp3` | the relief column's horn | `naeftali-horn1-142917` |
| `corps.mp3` | the relief column's band | `freesound_community-fanfare-corps-atmo-field-recording-22372` |
| `drum1` to `drum4` | the drums of the march | the same recording: its bass drum, before the band comes in |
| `clash1` to `clash7` | blade on blade | `freesound_community-sword-against-sword-6341` |
| `clash8.mp3` | blade on blade | `alexis_gaming_cam-epee-342933` |
| `melee.mp3` | the sword fight under the press at the wall | `freesound_community-swordbattle2-56044` |
| `draw1.mp3` | a sword drawn | `freesound_community-draw-sword1-44724` |
| `draw2.mp3` | a sword drawn | `freesound_community-swordraw-89023` |
| `chant.mp3` | the wizard whispering | `freesound_community-wizard-whisper-100425` |
| `seal.mp3` | the orb full | `tommasomotteran-sacred-rune-lock-02-arcane-seal-activation-536458` |
| `roar.mp3` | giants | `freesound_community-dragon-shout-roar-98277` |
| `hey.mp3` | a shout all together: sortie, wall retaken, relief in | `freesound_community-men-shouting-hey-6376` |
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
| `thunder.mp3` | thunder | [Rain + Long Thunder](https://opengameart.org/content/rain-long-thunder) | WuxiaScrub |

To change a sound, replace its file with another MP3 of the same name. Each is played from its
start, so trim any silence off the front. Where one name has several takes (`clash1` to `clash8`),
one is picked at random each time; the number of takes is in `CLIPS` at the top of the sound code in
`index.html`. How loud, how fast (and so how high) and with how much echo each is played is in the
`SFX` table just below that. `melee.mp3` is a loop: 0.3 seconds of lead-in, then 10 seconds that
join up with themselves, then 0.3 seconds of lead-out. The overall level is `AU.master` in
`audioGraph`. If a recording is missing, the game falls back on a synthesised sound for it, or goes without.

The **Lab** button (bottom right, once a run starts) can open a breach, give up the current wall,
send the next wave, raise a tower, hand out riders, muster a company of archers, teach the mages
their next lesson, skip ten waves, send a captain (each press sends the next of the ten, the Warlord
last), send a wyvern, a siege tower, a party of sappers, a necromancer or a testudo of forty (each from about
where the ballista is looking), put a wall of force in every open breach (it opens one first if there is
none), raise the dome (on the keep only: it says so anywhere else, and **Lose this wall** twice
gets you there), muster
men-at-arms (twelve, and six more with each press), raise the trebuchet (press again for each
counterweight), dig the ditch (press again to cut it deeper), change the weather (each press
brings rain, then fog, then a storm, then a clear sky), go straight to the ending (**Break the siege**: it is not recorded
as a win), fill the rally, charge the wizard, send a relief column, switch on
an auto-defender, speed up time, or run the sound check.
Towers and companies raised from the Lab do not wait for the chapter that would allow them. It stays in reach on the pause screen; what it changes there shows once the game
is running again.

## The view

The field is drawn from a three-quarter angle: the citadel sits in the middle of the screen with the
camera above and to the south of it, looking down at about 54°. The rules and the simulation know
nothing about the camera: they run in flat field coordinates, and the drawing reads them.

- three.js (`vendor/three.min.js`, r160) draws the field on one canvas. A second canvas on top
  carries the numbers, edge markers and banners.
- Attackers hidden behind a wall show through it as red silhouettes, and squad numbers are always
  drawn on top, so the far side of the citadel can still be read.
- Dragging and tapping work on the ground under your finger, not on the flat of the screen.
- This is the only view. The top-down drawing the game began with has been taken out, so the game
  needs WebGL: where a browser does not offer it, the title screen says so and the game does not
  start.
- Oil is drawn as streams running down the face of the wall, then a wall of fire at its foot with
  firelight on the stone above. The ground it burnt stays black for a few seconds.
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
- Each captain is his own figure, a different size and shape from the rest, built to be told
  apart from above and from behind, and each moves in his own way. Old Thrum waddles and beats
  his drum twice a second, one hand and then the other, and a ring goes out over the field on
  every beat. Mother Marrow drifts, and throws her arms up when she calls the dead. Eirwen's stag
  trots, and she levels her staff at the tower she freezes. Father Tallow's candles gutter and his
  censer swings on its chain. Corvin strides on his stilts with his wings folded, and spreads them
  when he stands off to speak his hex. Hesper's lure goes round over her head, faster when she
  calls, and the fledgling on her glove mantles and beats its wings. Master Hobb rolls from foot
  to foot with his maul on his shoulder, stands it on its head to read his plans, and throws it
  up when a catapult is raised; the cog on his back turns, and the catapult comes up out of the
  ground. Dame Orla grounds her pavise and levels her mace at your wall, and raises it when a
  company locks shields. Widow Sorrel drifts, her spindle turning, with wisps of mist going
  round her, and lifts her distaff as the fog thickens. Hargast walks with the point of his sword ahead of him,
  levels it at the keep while he stands off, raises it when he calls his guard, and at the wall
  brings it down over his head. The dead a captain raises are green, a tower he freezes is
  white. The college's hoarfrost is a pale patch with shards of ice standing in it, its dread a
  dark disc with rings closing on the middle, its risen dead are pale blue, and a giant it has
  turned goes violet and has **Turned** and the seconds left over its head.
- Weather is drawn over the field and does not hide it. Rain is thin pale streaks coming almost
  straight down, with rings opening on the ground where they land, under a greyer sun. In fog
  the murk that always rings the field goes pale and closes in to where sight ends, banks of
  mist drift round beyond the wall, and a floor of mist lies over everything past it: tall
  things (giants, siege towers, trees) loom out of it as dark shapes with no numbers on them.
  A storm darkens the field and drives long streaks flat across it, the arrows the wind takes
  can be seen peeling away downwind, and now and then a forked bolt comes down beyond the far
  edge. With reduced motion set on the device the streaks hang
  still, and there are no rings, no bolts and no flashes.
- If frames run slow for a few seconds the drawing drops shadows, then sharpness. `?q=0`, `?q=1`
  or `?q=2` pins the quality (2 is everything on).

## Tuning

All rules and numbers are in the constants at the top of the script in `index.html`. The campaign's
curve is in `CAMP`, the cost of retaking a wall in `RALLY`, the spells in `BOLT`, `MISSILE`, `GAS`,
`FROST`, `BALL`, `DREAD`, `RISE`, `THRALL`, `FORCE`, `DOME` and `LESSONS`, the wizard in `WIZ`, the wyverns in
`WYV`, the necromancers in `NECRO`, the siege towers in `SIEGE`, the sappers in `SAP`, the testudo in `TES`, the men-at-arms in `GUARD`,
the trebuchet in `TREB`, the ditch in `DITCH`, the weather in `SKY`, the chronicle in `SAGA`, the captains in
`LORD` (and which wave each leads in `LORDS`; how each is built and moves is in `BOSS`, in the
drawing code, one entry apiece with its `geo`, `rig` and `pose`), the companies in `COMP`, and the
towers in `TOWER_*`, `MANG` and `FIRE`.

For a balance read, run `__siege.sim()` in the browser console: it plays one whole campaign
headlessly with the auto-defender (about a minute and a half of real time) and returns the wave
reached and whether it was won (`won`), how often each ring was breached, when each fell
(`falls`), which walls were retaken (`retaken`), which towers were lost and to what (`towerLog`),
what the college learned and when (`learned`), which captains were killed and in which wave
(`lords`), which wall was held as each wave began (`ring`, one digit a wave), how the relief
columns fared (`relief`), and who made the kills (`by`: ballista, tower archers, everything else,
mangonels, fire pots, lightning, magic missiles, poison cloud, archer companies, fireball, risen
dead, turned giants, men-at-arms, the trebuchet, the stakes in the ditch; `at` is how things stood at the end of each chapter), how many wyverns
came, how many were shot down, how many of those burst and how often one breathed (`wyvSeen`,
`wyverns`, `wyvBurst`, `wyvBurns`), how many wyverns Hesper called and how many catapults and rams Master Hobb had built (`called`, `raised`, `rammed`), how many necromancers came, how many were killed, how many dead they got up, how many of those were still standing to fall with them, how many of the college's risen they took and how many turned giants they freed (`necros`, `necroSlain`, `necroRaised`, `unbound`, `taken`, `freed`), how many walls of force the mages raised, how many breaches were shut behind one, how many a necromancer unravelled and how many a ram, a giant or a captain broke (`forces`, `forceShut`, `unwoven`, `forceBroke`), how many times the dome went up, how much harm it stopped (in the wall's own hit points), how many seconds it stood in all, how many times it was broken by blows, how many casks went off against it and how many times a necromancer snuffed it out (`domes`, `domeAte`, `domeSecs`, `domeBroke`, `domeCasks`, `snuffed`), how
many siege towers came, how many were destroyed, how many reached the wall and how many men
they put over it (`siegeSeen`, `sieges`, `docks`, `climbed`), how many men-at-arms fell
(`guardLost`), how many parties of sappers came, how many were killed on the way in, how many
lit their fuse, how many casks went off against the wall and how many of those breached it
(`sapSeen`, `saps`, `fuses`, `blasts`, `blown`), and how many squads came on as a testudo, how
many were shot open before the wall and how many arrows and bolts their shields stopped (`tes`,
`tesShot`, `warded`), how many counterweights the trebuchet ended with, how many stones it
threw and how many catapults it smashed (`treb`, `stones`, `smashed`), and how deep the ditch
ended, how many times a man came over its lip while it had strength there, and how many
engines stopped to fill it (`ditch`, `ditched`, `filled`), how many waves were fought under
each kind of weather (`sky`), and how many arrows the archers loosed and how many of them the
wind took (`loosed`, `blown`), and for the last wave how many companies came after the wave's
own, the clock and the count of the slain when it began, the clock when the Warlord fell and
how many of his horde were left to run (`more`, `t100`, `k100`, `tWar`, `unWar`). The auto-defender uses the
wizard, pours oil (on a docked siege tower before anything else), sounds the horn, retakes walls,
turns to shoot raiders off the relief column, turns on a wyvern as soon as one is over the wall,
turns on a party of sappers once it is well into the field, and turns its soundest stretch of
wall to a lit cask in the last second or so of the fuse.

- `__siege.sim({ lag: .4, err: .12 })` gives the defender slower reactions and an unsteady aim,
  which reads closer to a person than a perfect shot does.
- `__siege.sim({ camp: { bruteLate: 1.5 }, rally: { share: .5 } })` tries other numbers for one
  run without changing the file. `lord` and `war` do the same for the captains and the Warlord
  (`{ lord: { hp: 1.2 }, war: { hp: 4 } }`), and `set` for the spell tables, the siege towers,
  the sappers, the testudo, the men-at-arms, the trebuchet, the ditch, the weather, the wyverns,
  the necromancers (`NECRO`) and the wards (`FORCE`, `DOME`)
  (`{ set: { FROST: { cd: [0, 30, 27, 24] }, GUARD: { hp: .2 }, SAP: { secs: 7 }, DITCH: { rest: 4 }, SKY: { from: 5, storm: { lose: .3 } } } }`;
  one number inside a kind of weather can be changed and the rest of it is left alone).
- `__siege.sim({ snapAt: [71] })` also returns the siege as it stood when wave 71 began (`snaps`),
  and `__siege.sim({ from: snaps[71] })` plays on from there, which makes the late chapters quick
  to try again and again.
- `__siege.S.look = [x, y, zoom, side, height]` points the camera at a spot on the field, for
  taking a close picture of whatever stands there (`zoom` 1 is the usual distance, `.15` is a
  portrait; `side` and `height` are angles). Delete it to get the view back.

How hard the end was used to come down mostly to `CAMP.bruteLate` (how fast brutes toughen after
wave `CAMP.late`), then `RALLY.share`, and to who came with the assaults. While the first five
captains came back in pairs from wave 60, the bot won about nine campaigns in ten at 2.3, nine of
twelve at 2.8, six of twelve at 3.2 (the shipped number) and ten of twenty-four at 3.4, and its
losses fell mostly just after the wave-80 assault, when the Hex-speaker and the Drummer came
together. The four later captains took that cliff away. Played out three times from each of eight
saved wave-59 states, the bot won 13 of 24 under the old pairs and 18 of 24 under the new four,
with every loss at the hundredth wave. Over full campaigns it won 25 of 36, about seven in ten,
though those were played on gentler numbers for the four than the ones shipped.

With the necromancers and the college's wards in, the bot won about two campaigns in three, which
is easier than "about half"; most of that turned out to be a fault in the sortie, put right since
(see below). At the numbers shipped then it won 15 of 21, and of twelve more played
only as far as wave 96, eight got there. It loses in two places. About one campaign in ten falls
somewhere between waves 20 and 55, and about one in four has the keep overrun between waves 80 and
100, nearly always before wave 96: played on three times from each of eight states saved at wave
96, it won 23 of 24. Three changes were tried and none moved it. `CAMP.bruteLate` at 3.8 gave 8 of
12 campaigns, `RALLY.cap` at 3.5 gave 8 of 12, and over the last five waves a Warlord of 8 times a
giant's strength gave 20 of 24, and one of 10 times with his rage at 1.5 gave 22 of 24. So the old
levers no longer set how hard the end is, and the shipped numbers were left where they were.
The wards themselves matter less to the bot than they look: with both learned but switched off
it won 7 of 12, and with the dome cut down to the keep alone and given a strength that blows wear
away (as it is now) it won 8 of 12, losing twice near wave 50 and twice at the hundredth wave.
Letting a ram, a giant or a captain batter down a wall of force did not make it harder for the bot
either: it won 9 of 12, falling at waves 37, 64 and 96.
Nor does keeping the horde coming on the last wave. Played on twice from each of eight states
saved at wave 96, the bot won 13 of 16 with that rule and 13 of 16 without it, and every loss
with it came in the first three quarters of a minute of wave 100, before any extra company had
been sent. What the rule changes is how the siege ends. Without it the Warlord fell with three
of his horde left on the field, on average, and never more than six; with it he falls with
about 380 still round him (240 to 790), who then run. The last wave takes the same two and a
half minutes, and about 7,200 are killed in it instead of 4,900.

Those games turned up a fault that had been making the whole campaign easier. A charge of riders
is meant to strike a ram, a giant or a captain once as it goes over him, but each of them
remembered only the last charge to strike it, so two charges out together struck it in turn at
every step for as long as both were over it: twenty blows and more in a second. The bot sounds
the horn again as soon as it has riders and a crowded lane, so it could do this whenever it had
two charges, and in one game that was recorded blow by blow it took 38,640 of the Warlord's
40,000 that way in a single second. Two sorties sent a moment apart killed him outright, where
they should have taken 3,360. With that put right the bot won 5 of 12 campaigns, falling at
waves 48, 52, 54, 82, 90, 94 and 100, which is the "about half" the numbers were first set for.
Twelve campaigns is a small sample: read a batch as a rough figure and no finer.
`CAMP.rage` (how much harder each wave hits the stone than the one before) climbs in a straight
line and moves the result much less. How long a captain's craft lasts is his strength: `LORD.hp`,
and `LORD.war.hp` for the Warlord.

## View mocks

`mocks/` holds static pictures of one posed battle seen three ways, made to weigh up a change of
camera before building one. They are not playable. The tilted one has since been built into the
game, and is now its only view.

- `view-now-top-down.jpg`: the top-down view the game had then, since removed.
- `view-tilted.jpg`: the same layout from a three-quarter angle.
- `view-behind.jpg` and `view-behind-landscape.jpg`: up and behind the keep, looking out along the
  ballista, with the top-down view shrunk to a radar.

`mocks/index.html` draws the 3D views in the browser (`?view=tilt` or `?view=behind`) from
`mocks/state.js`, which is a dump of real game state from `__siege.dump()`. `mocks/pose.js` stages
that battle and writes the dump; it needs Playwright. It no longer takes the top-down picture, which
came from the game while it still drew that way.
