# Siege Mentality

A casual horde-defence prototype. You hold a round citadel in the middle of the field and the enemy
comes from every bearing at once. You turn the citadel, and you pour oil.

Play it: https://jolyonbrown.com/siege-mentality/ (served by GitHub Pages from this branch).

To run it locally, open `index.html` in a browser. No build step, no dependencies.

## Controls

- Drag anywhere (touch or mouse): the citadel follows your finger round its centre, like a wheel.
- Left / right arrows, or A / D.
- Tap or click near the wall to pour boiling oil over that side. Space pours where the crowd at the
  wall is thickest.

## Mechanics in this prototype

- **Turn to aim.** The ballista is fixed to the wall and fires straight out, so where the citadel
  faces is where you shoot. It has long reach but cannot hit anything at the foot of the wall.
- **Turn to shield.** Each stretch of wall has its own hit points. Attackers stay where they are when
  you turn, so you can swing a fresh stretch round to take the blows.
- **Towers aim for themselves.** A tower from a crate picks the nearest attacker within its reach
  (the faint gold disc) and shoots it, right up to the wall. Ballista upgrades do not apply to towers.
- **Boiling oil.** Cauldrons clear everything small at the foot of one stretch of wall and burn for a
  couple of seconds. They refill one at a time.
- **Numbers on everything.** Squads show their head-count, rams and giants show hit points.
- **Crates.** Shoot one down to zero before it drifts into the wall to claim a tower, a ballista
  upgrade, another cauldron, or masons.
- **Gold gates** multiply your bolts. **Red gates** multiply any squad that marches through them, and
  soak up bolts until their number is shot down to zero.
- **Breach, swarm, overrun.** A stretch that runs out of hit points becomes a breach. Attackers near
  it pour through into the bailey, where they batter the next wall in and its garrison picks them
  off. The ring is only given up when too many are inside at once (the count shows on the keep).
  A breach turns with the citadel, so you can swing it away from the horde. Only a Masons crate
  walls one up again.
- **Onion walls.** When a ring is overrun it stays as a see-through outline, the camera closes in,
  and the next ring fills the same space on screen. Lose the keep and the run ends.

The **Lab** button (bottom right, once a run starts) can open a breach, give up the current wall,
send the next wave, raise a tower, hand control to an auto-defender, or speed up time.

## Tuning

All rules and numbers are in the constants at the top of the script in `index.html`. For a quick
balance read, run `__siege.sim()` in the browser console: it plays one full run headlessly with the
auto-defender and returns the wave reached, how often each ring was breached, and when each fell.
