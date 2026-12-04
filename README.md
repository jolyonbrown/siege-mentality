# Siege Mentality

A casual horde-defence prototype. You hold a round citadel in the middle of the field and the enemy
comes from every bearing at once. Your only control is turning the citadel.

Play it: https://jolyonbrown.com/siege-mentality/ (served by GitHub Pages from this branch).

To run it locally, open `index.html` in a browser. No build step, no dependencies.

## Controls

- Drag anywhere (touch or mouse): the citadel follows your finger round its centre, like a wheel.
- Left / right arrows, or A / D.

## Mechanics in this prototype

- **Turn to aim.** Weapons are fixed to the wall and fire straight out, so where the citadel faces is
  where you shoot. The ballista is your main weapon; towers you unlock sit at other bearings.
- **Turn to shield.** Each stretch of wall has its own hit points. Attackers stay where they are when
  you turn, so you can swing a fresh stretch round to take the blows.
- **Numbers on everything.** Squads show their head-count, rams and giants show hit points.
- **Crates.** Shoot one down to zero before it drifts into the wall to claim a tower or an upgrade.
- **Gates.** Bolts that pass through a gold gate multiply. Two gates in a line stack.
- **Onion walls.** When any stretch of the wall you hold is destroyed, that whole ring is lost. It
  stays as a see-through outline, the camera closes in, and the next ring fills the same space on
  screen. Lose the keep and the run ends.

The **Lab** button (bottom right, once a run starts) can breach the current wall, send the next wave,
raise a tower, hand control to an auto-defender, or speed up time.

## Tuning

All rules and numbers are in the constants at the top of the script in `index.html`. For a quick
balance read, run `__siege.sim()` in the browser console: it plays one full run headlessly with the
auto-defender and returns the wave reached and when each wall fell.
