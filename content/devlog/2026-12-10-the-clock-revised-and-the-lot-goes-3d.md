---
title: "The clock, revised — and the lot goes 3D"
date: "2026-12-10"
summary: "M1.1 was marked shipped on 2026-11-18 and it wasn't. ADR-001 replaced the continuous clock with a hybrid drive-driven one before it ever landed in the game, and ADR-002 pivots presentation to Gen 5-style 2.5D. The Phase 0 greybox spike is the first implementation step for either."
tags: ["godot", "architecture", "clock", "presentation", "adr"]
status: "in-progress"
---

## A correction

The last entry on this site said M1.1, the shift clock, was shipped. It
wasn't. The roadmap here now marks it partial, which matches the game's own
checklist.

What happened in November is smaller than that entry claimed. The clock was
designed and prototyped, and a 22-assertion headless test passed against the
prototype. Then ADR-001 changed the model on 2026-11-27. The prototype never
became the game's clock. There is no `clock_manager.gd` in the game tree
today; the old energy/turn manager is still what's running. "Shipped" on this
site should mean in the game and verified. November's clock was neither.

## ADR-001: the clock only moves when cars do

The November model was a free-running continuous clock. Time always flowed,
and drives added minutes to it. ADR-001 replaces that with a hybrid.

The clock advances only during drives, so idle time costs nothing and the
pressure comes from arrivals, patience, and walkouts. When drives overlap,
the shared wall-clock ticks at *N×T* for *N* active drives, but every drive
still pays its full cost. A 10-minute drive overlapped halfway with another
10-minute drive finishes in 15 real minutes and consumes 20 clock minutes.
Total clock is always the sum of drive costs; real elapsed time is less.

The segment timeline is still `MORNING_SHIFT → BREAK → EVENING_SHIFT`, but
the break now pauses the clock, clears the waiting customer queue, and
switches to an event screen. Parked cars stay parked. There is no
`end_turn()` advance anymore. Pacing comes from drive costs, overlap,
arrival spacing, and segment boundaries.

The migration cost is in the ADR itself: the existing `turn_manager.gd`
energy model and its `SignalBus` signals are obsolete for M1.1, and a new
`clock_manager.gd` has to replace them. That migration has not started.
Until it is built and verified with direct `--script` loads, M1.1 stays
unchecked in the game's checklist, and partial here.

## ADR-002: the lot goes two-and-a-half-D

The foundation was built around a baked isometric ground texture and
sprite-stack cars on `Node2D`. On 2026-12-09, ADR-002 approved a different
target: the composition of Pokémon Black/White. A real-time low-poly 3D
world, viewed from a locked camera pitched about 45° down, with 2D pixel
sprites as billboards inside the scene, rendered at low internal resolution
and scaled up nearest.

The logical grid does not change. It stays the source of truth,
`AStarGrid2D` still pathfinds on it, drive cost still scales with path
length, and modules, zones, scoring, and currencies are untouched.
Presentation sits on top of the same grid, so the migration is contained to
rendering and asset construction.

Three things follow from the decision. A new Phase 0 presentation spike
(M0.1–M0.4) runs before Phase 1: greybox 3D lot, billboard actors, low-res
pipeline, then a checkpoint decision to adopt 3D or fall back to baked 2D.
M2.4 and M2.6 are re-scoped from 2D tile authoring to 3D world-space
equivalents (blob autotile edges, a mesh library from generated textures),
so the site's old "no TileSet authored yet" note on milestone 0.5 is stale:
no TileSet is coming, because there is no longer a 2D presentation path to
author one for. And the baked 2D lot and sprite-stack cars stay in the tree
as the fallback until the checkpoint passes. Nothing is rewired into
`main.tscn` yet.

## The greybox, so far

`Game/scripts/greybox_25d.gd` is a single-file `Node3D` scene. It builds a
9×9 lot in code: stall and module groups, a billboard player, cars looping
the lot, hedge borders, rain and snow particles, under a locked-yaw
perspective camera pitched 45° down. `turntable.gd` spins individual
greybox assets (car, planter, lamp, player) for deck GIFs. Neither scene is
wired into the main scene.

It is a composition test and nothing more yet. The open questions are
whether a whole-lot diorama at 45° keeps stalls legible when hedges and
modules occlude them, and whether billboards at low internal resolution
read clearly enough to drive around. The M0.4 checkpoint answers both with
screenshots. Until it passes, no final art gets built on either path.

## Where this leaves the roadmap

No new milestones shipped in these three weeks. Two architecture decisions
were recorded (ADR-001 on 2026-11-27, ADR-002 on 2026-12-09), and the
greybox work started. The roadmap here now matches the game's checklist:
M1.1 partial pending the ADR-001 migration, the presentation spike in
progress, and everything after Phase 1 still planned.
