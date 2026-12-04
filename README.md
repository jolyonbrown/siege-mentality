# Siege Mentality

A casual horde-defence prototype. You hold a round citadel in the middle of the field and the enemy
comes from every bearing at once. You turn the citadel, pour oil, and send out the riders.

Play it: https://jolyonbrown.com/siege-mentality/ (served by GitHub Pages from this branch).

To run it locally, open `index.html` in a browser. No build step, no dependencies.

## Controls

- Drag anywhere (touch or mouse): the citadel follows your finger round its centre, like a wheel.
- Left / right arrows, or A / D.
- Tap or click near the wall to pour boiling oil over that side. Space pours where the crowd at the
  wall is thickest.
- The **Sortie** button (or the up arrow / W) sends your riders out where the ballista is pointing.

## Mechanics in this prototype

- **Turn to aim.** The ballista is fixed to the wall and fires a fan of three bolts straight out, so
  where the citadel faces is where you shoot. Each bolt bursts where it lands and takes everything
  small around it, so sweeping across a squad mows it down. It has long reach but nothing it does
  touches the foot of the wall.
- **Turn to shield.** Each stretch of wall has its own hit points. Attackers stay where they are when
  you turn, so you can swing a fresh stretch round to take the blows.
- **Towers aim for themselves.** Up to four towers, spaced evenly round the wall. Each picks the
  nearest attacker within its reach (the faint gold disc) and shoots it, right up to the wall, and
  works on a crate when nothing nearer threatens. Ballista upgrades do not apply to towers.
- **Boiling oil.** Cauldrons clear everything small at the foot of one stretch of wall and burn for a
  couple of seconds. They refill one at a time.
- **Numbers on everything.** Squads show their head-count, rams and giants show hit points.
- **Crates.** A crate drifts in, stops short of the wall and waits there a while. Shoot it down to
  zero to claim a tower, a ballista upgrade, another cauldron, riders, or masons.
- **Sortie.** Riders are a stored charge (you start with one, crates give more, three at most).
  Sound the horn and they charge out along the ballista's line to the edge of the field, trampling
  everything small in the lane, wrecking catapults and red gates, hurting rams and giants, and
  carrying home any crate they pass.
- **Gold gates** multiply your bolts. **Red gates** multiply any squad that marches through them, and
  soak up bolts until their number is shot down to zero.
- **Breach, swarm, overrun.** A stretch that runs out of hit points becomes a breach. Attackers near
  it pour through into the bailey, where they batter the next wall in and its garrison picks them
  off. The ring is only given up when too many are inside at once (the count shows on the keep).
  A breach turns with the citadel, so you can swing it away from the horde. Only a Masons crate
  walls one up again.
- **Onion walls.** When a ring is overrun it stays as a see-through outline, the camera closes in,
  and the next ring fills the same space on screen. Lose the keep and the run ends.

Later waves swap more and more of their squads for brutes: a third the heads, several hits each.

The **Lab** button (bottom right, once a run starts) can open a breach, give up the current wall,
send the next wave, raise a tower, hand out riders, switch on an auto-defender, or speed up time.

## Tuning

All rules and numbers are in the constants at the top of the script in `index.html`. For a quick
balance read, run `__siege.sim()` in the browser console: it plays one full run headlessly with the
auto-defender and returns the wave reached, how often each ring was breached, and when each fell.
`__siege.sim({ lag: .4, err: .12 })` gives the defender slower reactions and an unsteady aim, which
reads closer to a person than a perfect shot does.

## View mocks

`mocks/` holds static pictures of one posed battle seen three ways, to weigh up a change of camera
before building one. They are not playable.

- `view-now-top-down.jpg`: the game as it is.
- `view-tilted.jpg`: the same layout from a three-quarter angle.
- `view-behind.jpg` and `view-behind-landscape.jpg`: up and behind the keep, looking out along the
  ballista, with the top-down view shrunk to a radar.

`mocks/index.html` draws the 3D views in the browser (`?view=tilt` or `?view=behind`) from
`mocks/state.js`, which is a dump of real game state from `__siege.dump()`. `mocks/pose.js` stages
that battle and writes the dump; it needs Playwright.
