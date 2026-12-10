---
title: "The clock, revised — and the lot goes 3D"
date: "2026-12-10"
summary: "Correction first: M1.1 was marked shipped on 2026-11-18 and it wasn't. ADR-001 replaced the continuous clock with a hybrid drive-driven one before it ever landed in the game, and ADR-002 pivots presentation to Gen 5-style 2.5D. Both are decisions on paper; the greybox is where they start becoming real."
tags: ["godot", "architecture", "clock", "presentation", "adr"]
status: "in-progress"
---

## A correction, up front

The last entry on this site said M1.1 — the shift clock — was shipped. It
wasn't, and this site's roadmap now says so: M1.1 is back to **partial**.

What happened in November is real but smaller than that entry claimed. The
clock was designed, prototyped, and put through a 22-assertion headless test.
Then, on 2026-11-27, ADR-001 changed the model underneath it. The prototype
never became the game's clock — there is no `clock_manager.gd` in the game
tree today; the old energy/turn manager is still what's running. Marking the
milestone shipped was wrong, and "shipped" here now means "in the game and
verified", not "designed and tested once".

This entry covers the three weeks since: one clock revision, one presentation
pivot, and the first greybox built to test the pivot.

## ADR-001: the clock only moves when cars do

The November model was a free-running continuous clock: time always flowed,
and drives added minutes to it. ADR-001 replaces that with a hybrid:

- **The clock advances only during drives.** No idle cost. Pressure comes from
  arrivals, patience, and walkouts — not from standing around.
- **Overlap compresses real time, not clock time.** With *N* drives running,
  the shared wall-clock ticks at *N×T*, but every drive still pays its full
  cost. A 10-minute drive overlapped halfway with another 10-minute drive
  finishes in 15 real minutes and consumes 20 clock minutes. Total clock is
  always the sum of drive costs; real elapsed is less.
- **Breaks pause everything.** The segment timeline is still
  `MORNING_SHIFT → BREAK → EVENING_SHIFT`, but the break now stops the clock,
  clears the waiting customer queue, and switches to an event screen. Parked
  cars stay parked.
- There is no `end_turn()` advance anymore. Pacing comes from drive costs,
  overlap, arrival spacing, and segment boundaries.

The ADR's migration list is honest about the cost: the existing
`turn_manager.gd` energy model and its `SignalBus` signals are obsolete for
M1.1, and a new `clock_manager.gd` has to replace them. That migration has
**not** started. Until it is built and verified with direct `--script` loads,
M1.1 stays unchecked in the game's own checklist — which is why it is partial
here too.

## ADR-002: the lot goes two-and-a-half-D

The second decision is about how the game looks. The foundation was built
around a baked isometric ground texture and sprite-stack cars on `Node2D`.
On 2026-12-09, ADR-002 approved a different target: the composition of
Pokémon Black/White — a real-time low-poly 3D world viewed from a locked
camera pitched about 45° down, with 2D pixel sprites as billboards inside
the 3D scene, rendered at low internal resolution and scaled up nearest.

What does not change is everything underneath: the logical square grid stays
the source of truth, `AStarGrid2D` still pathfinds on it, drive cost still
scales with path length, and modules, zones, scoring, and currencies are
untouched. Presentation is a swappable layer over the same grid — that's what
makes the pivot survivable.

What does change:

- A new **Phase 0 presentation spike (M0.1–M0.4)** now runs before Phase 1:
  greybox 3D lot → billboard actors → low-res pipeline → a checkpoint
  decision, *adopt 3D or fall back to baked 2D*.
- M2.4 and M2.6 are re-scoped from 2D tile authoring to 3D world-space
  equivalents (blob autotile edges, a mesh library from generated textures).
  The site's old "no TileSet authored yet" note is stale for a different
  reason than it sounds: there is no TileSet coming, because there is no
  longer a 2D presentation path to author one for.
- The baked 2D lot and sprite-stack cars are **retained as the fallback**
  until the checkpoint passes. Nothing is rewired into `main.tscn` yet.

## The greybox, so far

The spike's first artifact is `Game/scripts/greybox_25d.gd`: a single-file
`Node3D` scene — 9×9 lot built in code, stall and module groups, a billboard
player, cars looping the lot, hedge borders, rain and snow particles, all
under a locked-yaw perspective camera pitched 45° down. Beside it,
`turntable.gd` spins individual greybox assets (car, planter, lamp, player)
for deck GIFs. Neither is wired into the main scene.

That is deliberately all it is: a composition test. Can a whole-lot diorama
at 45° keep stalls legible when hedges and modules occlude them? Do
billboards at low internal resolution read clearly enough to drive around?
The M0.4 checkpoint answers those questions with screenshots, and until it
passes, no final art gets built on either path.

## Where this leaves the roadmap

Two decisions recorded, zero new milestones shipped. The roadmap on this site
now matches the game's own checklist: M1.1 partial pending the ADR-001
migration, presentation spike in progress, everything after Phase 1 still
planned. The next entries should be shorter and more boring — a clock manager
that exists, a greybox screenshot that passed or failed its checkpoint. That's
the point of writing them down as they happen.
