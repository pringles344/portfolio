// @tempo-home — Tempo home canvas (the workspace Run button opens this). Managed marker; do not remove.
import { Canvas, RouteStoryboard } from "tempo-sdk/canvas";

// Live route storyboard: renders the real homepage (/) from the app dev
// server inside a canvas frame. Edits made on the canvas write back to
// src/app/page.tsx and the shared components.

export default function HomeCanvas() {
  return (
    <Canvas name="Home">
      <RouteStoryboard
        id="Homepage"
        name="Homepage — live"
        route="/"
        layout={{ x: 0, y: 0, width: 1440, height: 900 }}
      />
      <RouteStoryboard
        id="Devlog"
        name="Dev log"
        route="/devlog"
        layout={{ x: 1490, y: 0, width: 1440, height: 900 }}
      />
      <RouteStoryboard
        id="Roadmap"
        name="Roadmap"
        route="/roadmap"
        layout={{ x: 0, y: 950, width: 1440, height: 900 }}
      />
      <RouteStoryboard
        id="Design"
        name="Design"
        route="/design"
        layout={{ x: 0, y: 1900, width: 1440, height: 900 }}
      />
      <RouteStoryboard
        id="ShiftClockEntry"
        name="The shift clock is one clock"
        route="/devlog/2026-11-18-the-shift-clock-is-one-clock"
        layout={{ x: 0, y: 2850, width: 1440, height: 900 }}
      />
      <RouteStoryboard
        id="MigrationEntry"
        name="Migrating to Rider and the exFAT problem"
        route="/devlog/2026-11-11-migration-and-the-exfat-problem"
        layout={{ x: 0, y: 3800, width: 1440, height: 900 }}
      />
      <RouteStoryboard
        id="AStarGridEntry"
        name="Rebuilding on AStarGrid2D"
        route="/devlog/2026-11-11-rebuilding-on-astargridd2d"
        layout={{ x: 0, y: 4750, width: 1440, height: 900 }}
      />
      <RouteStoryboard
        id="RevisedClockEntry"
        name="The clock, revised — and the lot goes 3D"
        route="/devlog/2026-12-10-the-clock-revised-and-the-lot-goes-3d"
        layout={{ x: 0, y: 5700, width: 1440, height: 900 }}
      />
    </Canvas>
  );
}
