# Putting Siege Mentality on itch.io

Everything needed for the itch.io page lives here: the artwork, the words, and the settings that
suit the game. The upload itself is built by `python3 tools/package.py`, which writes
`dist/siege-mentality-html5.zip`.

## First time: create the page

1. On itch.io choose **Dashboard → Create new project**.
2. Fill in the form:

   | Field | Value |
   | --- | --- |
   | Title | Siege Mentality |
   | Project URL | `siege-mentality`, which makes the page https://jolyonbrown.itch.io/siege-mentality |
   | Short description | Hold a round citadel through a hundred waves. Turn the walls, loose the ballista, break the Warlord's siege. |
   | Classification | Games |
   | Kind of project | **HTML** |
   | Release status | Released |
   | Pricing | No payments (or "$0 or donate" if you would like a tip jar) |

3. **Uploads:** add `dist/siege-mentality-html5.zip` and tick **This file will be played in the
   browser**.
4. **Embed options:** choose **Embed in page**, with a viewport of **960 × 640**, and tick
   **Fullscreen button**. The game fits itself to whatever frame it is given, so it plays in the
   page straight away and fills the screen for anyone who wants the hordes larger. **Click to
   launch in fullscreen** also works well if you would rather it always ran full size.
5. **Frame options:** tick **Mobile friendly** and leave the orientation as it is: the game plays
   upright and on its side.
6. **Details:** paste the description below, set the genre to **Strategy**, and add the tags.
7. **Cover image:** `cover.png`. **Screenshots:** `screenshot-1.jpg` to `screenshot-5.jpg`.
8. If the form asks whether the project contains generative AI, the honest answer is yes: the
   code, the 3D figures and the text were generated with an AI assistant. The sounds are not:
   they are recordings by people, from Pixabay and OpenGameArt, each listed in the main README.
9. Leave visibility on **Draft**, save, and use **View page** to try it. Switch to **Public** when
   you are happy.

## Keeping it up to date

The repository pushes every new version to itch.io by itself (see `.github/workflows/itch.yml`).
It is set up for `jolyonbrown/siege-mentality` and needs one thing to switch it on: in GitHub go to
**Settings → Secrets and variables → Actions → New repository secret** and add

- `BUTLER_API_KEY` = an API key from itch.io (**Settings → API keys**)

From then on every change to the repository's default branch (the one GitHub Pages serves)
appears on itch.io a minute or two later, as a file on a channel called `html5`. The first time
that file appears, open **Edit game** on itch.io, tick **This file will be played in the browser**
on it, and delete the zip you uploaded by hand so there is only one copy.

Create the itch.io page before adding the secret: the uploader can add files to a page but cannot
create one. If you gave the page a different URL, add a repository **variable** called
`ITCH_TARGET` with `jolyonbrown/that-name` and the workflow will use it. To send a version without
waiting for a change, run **Publish to itch.io** by hand from the repository's **Actions** tab.

## Description

> **A hundred waves, from every side at once, and one round citadel in the middle of it all.**
>
> Your ballista is fixed to the wall, so where the citadel faces is where you shoot. Drag to turn
> it like a wheel: swing the bolts across a charging squad, or swing a battered stretch of wall
> out of harm's way.
>
> You will not hold it alone for long, and you will not have to. Shoot open the crates out in
> the field and your citadel grows into an army of its own:
>
> **Towers** of archers, mangonels and fire pots, up to five storeys tall.
> **Boiling oil** for whatever reaches the foot of the wall.
> **A wizard** on the keep who calls down lightning where you point.
> **The Mages' College**, which studies all siege long: magic missiles, poison cloud, hoarfrost,
> fireball, dread, the risen dead, and a giant turned to fight for you. Later it learns wards: a
> **wall of force** that fills a breach until it can be shut with timber (unless a ram, a giant
> or a captain gets to it first and batters it down), and a **dome** of light
> over the keep, for when the keep is the last wall you hold and is about to go. It holds until
> its strength is spent.
> **Archer companies** in the bailey, **riders** who charge out when you sound the horn, and
> **relief wagons** that need covering on their way in.
> **Men-at-arms** who go to whichever breach is being pressed, hold it, and shut it with timber
> behind them.
> **A ditch and stakes** before the wall: men cross it slowly and some never leave it, and rams
> and siege towers have to stop and fill it in.
> **A trebuchet** on the keep, late on, that throws one great stone at a time at whatever is
> standing far out. Catapults first.
>
> The horde has rams, giants, catapults and red gates that multiply whoever marches through
> them. (The gold gates are yours: they multiply your bolts.) From wave 15 it has **siege
> towers**, which put it straight over your wall unless you burn them first. From wave 18 some
> squads come on as a **testudo**, shields locked overhead, and arrows and bolts glance off
> until the shields are beaten down: stones, fire and spells are what break it. From wave 25 it has **wyverns**
> too, which circle the wall out of reach of everything but your ballista and burn your towers
> until you turn and shoot them down. One brought down ploughs through the horde and burns where
> it lies, and one brought down with the fire in its throat bursts. From wave 44 it has **necromancers**,
> who stand well back and work against your mages: the dead your college raised become theirs, a giant
> your college turned is turned back, its wards are snuffed out, and the horde's own dead get up again. Kill one and his dead fall
> with him. From wave 27 **sappers** run a cask of wyrmfire up to the
> wall under a timber screen. Shoot them down on the way, or the fuse is lit and you have eight
> seconds to turn your soundest stretch of wall to face it. Lose a wall and you fall back to
> the next one in: the outer wall, the inner wall, the keep, then nothing. Kill enough and you
> can rally and take the wall back.
>
> From wave 9 the **weather** takes a hand, two or three waves at a time, and each kind cuts
> both ways. Rain bogs down their rams and siege towers and puts your fires out in half the
> time. Fog hides the horde until it is close, and hides your towers from their catapults. A
> storm carries off half your arrows and has the wizard throwing lightning twice as fast.
>
> **Nine named captains** lead the worst of it, each with a craft of his or her own. Old Thrum the
> Drummer, Mother Marrow the Bone-caller, Eirwen the Rime-witch, Father Tallow the Ember-priest
> and Corvin the Hex-speaker come one at a time. From wave 60 Hesper the Wyvern-keeper, Master
> Hobb the Engine-wright, Dame Orla the Shield-marshal and Widow Sorrel the Fog-wife come two at
> a time. On the hundredth wave Hargast, Lord of the Long Siege, comes himself.
>
> It is beatable, and it is very tough. Your siege is saved as you go, so you can leave and take
> it up again.
>
> Plays in the browser on phones, tablets and desktops, by touch or with a mouse and keyboard.
> No ads, no accounts, no downloads, nothing to buy.
>
> **Controls:** drag to turn the citadel (or the arrow keys, or A and D). Tap or click by the wall
> to pour oil, and out in the field to call lightning. On a keyboard: `Space` oil, `L` lightning,
> `W` or up for the riders, `R` to retake a wall, `P` to pause. **How to play** on the title
> screen has the rest.

## Tags

`tower-defense`, `medieval`, `fantasy`, `strategy`, `action`, `castle`, `singleplayer`, `3d`,
`touch-friendly`, `mouse-only`

## Good to know

- itch.io shows the game inside a frame served from a different address. Some browsers (Safari
  in particular) do not let a framed game keep saved data, so **Continue** and the best wave may
  not survive a reload there. The game carries on regardless: it has been run in a frame with
  saved data refused. Saved sieges on itch.io are separate from those on jolyonbrown.com.
- The game fetches its two typefaces from Google Fonts. If they cannot be reached it falls back
  to the device's own lettering and plays the same.
- The zip contains only what the game needs to run: 60 files, about 960 KB. That is the page
  itself, the three.js library, three icons and 55 short recordings.
