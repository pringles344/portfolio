export type MilestoneStatus = "shipped" | "partial" | "next" | "planned";

export interface Milestone {
  id: string;
  name: string;
  focus: string;
  status: MilestoneStatus;
  note?: string;
}

export interface Phase {
  id: string;
  name: string;
  summary: string;
  milestones: Milestone[];
}

export const phases: Phase[] = [
  {
    id: "0",
    name: "Presentation spike (ADR-002)",
    summary:
      "Gen 5-style 2.5D greybox: real 3D lot + billboard actors at low internal resolution, gated by a checkpoint before any module art. Baked 2D lot retained as fallback.",
    milestones: [
      {
        id: "M0.1",
        name: "Greybox 3D lot",
        focus: "Separate scene, not wired into main",
        status: "partial",
        note: "Single-file Node3D greybox built (greybox_25d.gd); checkpoint screenshots and M0.4 decision still ahead.",
      },
      {
        id: "M0.2",
        name: "Billboard actors",
        focus: "Directional cars + upright valet",
        status: "partial",
        note: "Billboards moving in the greybox; occlusion and direction-frame verification pending.",
      },
      { id: "M0.3", name: "Low-res pipeline", focus: "640×360 internal, nearest upscale", status: "planned" },
      {
        id: "M0.4",
        name: "Presentation checkpoint",
        focus: "Adopt 3D or fall back to baked 2D",
        status: "planned",
        note: "Gate for all module art. No final art on either path until this passes.",
      },
    ],
  },
  {
    id: "pre",
    name: "Foundation (pre-rewrite)",
    summary:
      "The Godot skeleton and the procedural art pipeline. Everything the old grid-era plan shipped.",
    milestones: [
      { id: "0.1", name: "Project setup", focus: "Scene hierarchy", status: "shipped" },
      { id: "0.2", name: "Signal bus", focus: "Event system", status: "shipped" },
      {
        id: "0.3",
        name: "Turn system",
        focus: "Energy & turns",
        status: "shipped",
        note: "Energy-based. Superseded by the M1.1 hybrid drive clock (ADR-001).",
      },
      { id: "0.4", name: "Pathfinding", focus: "AStarGrid2D, hazard weights", status: "shipped" },
      {
        id: "0.5",
        name: "Tile map",
        focus: "2D grid",
        status: "partial",
        note: "Placeholder grid renders. No 2D TileSet will be authored — ADR-002 moves presentation to the 3D world.",
      },
      { id: "0.6", name: "Car spawner", focus: "Entrance queue", status: "shipped" },
      { id: "0.7", name: "Car controller", focus: "Car movement", status: "shipped" },
      {
        id: "pre-art",
        name: "Art pipeline",
        focus: "Procedural tiles, map renderer",
        status: "shipped",
        note: "gen_hotel.mjs and render_map.mjs; 76x38 native, baked 2D lot retained as ADR-002 fallback.",
      },
    ],
  },
  {
    id: "1",
    name: "Core Loop (clock-driven)",
    summary:
      "Replace per-turn energy with the hybrid drive clock, and make layout quality mechanical.",
    milestones: [
      {
        id: "M1.1",
        name: "Shift clock",
        focus: "clock_manager.gd",
        status: "partial",
        note:
          "Clock prototyped and tested in November, then ADR-001 (2026-11-27) replaced the continuous-clock model with a hybrid drive-driven one. Migration to clock_manager.gd not yet done — the energy/turn model is still in the game tree.",
      },
      {
        id: "M1.2",
        name: "Distance-scaled cost",
        focus: "Minutes by path length",
        status: "planned",
      },
      {
        id: "M1.3",
        name: "Park/retrieve + chip stub",
        focus: "The two-action loop",
        status: "planned",
      },
      {
        id: "M1.4",
        name: "Arrivals",
        focus: "Continuous flow, patience, next-2 preview",
        status: "planned",
      },
      {
        id: "M1.5",
        name: "Drive/overlap pacing",
        focus: "No end_turn() advance; FIFO drive queue",
        status: "planned",
        note: "Pacing from drive costs, overlap rate, arrival spacing, patience/walkout, and segment boundaries. max_concurrent_drives=2 provisional.",
      },
    ],
  },
  {
    id: "2",
    name: "Modules & Plot",
    summary:
      "Place multi-cell modules on an empty plot instead of single tiles, then resolve their edges in 3D world space.",
    milestones: [
      { id: "M2.1", name: "Plot model", focus: "Terrain + placed modules", status: "planned" },
      { id: "M2.2", name: "Module catalogue", focus: "Data-driven .tres", status: "planned" },
      { id: "M2.3", name: "Placement UX", focus: "Ghost, validity, rotate", status: "planned" },
      {
        id: "M2.4",
        name: "3D blob autotile edges",
        focus: "World-space ground resolution",
        status: "planned",
        note: "Re-scoped by ADR-002: Wang/blob edges in 3D, not a Godot 2D TileSet.",
      },
      { id: "M2.5", name: "Zones", focus: "Flood-filled modifiers", status: "planned" },
      {
        id: "M2.6",
        name: "3D tileset/mesh library",
        focus: "Meshes from generated textures",
        status: "planned",
        note: "Re-scoped by ADR-002: GridMap/MeshLibrary from generated art.",
      },
      {
        id: "M2.7",
        name: "Module art",
        focus: "Grades I/II/III",
        status: "planned",
        note: "Gated by the M0.4 presentation checkpoint.",
      },
    ],
  },
  {
    id: "3",
    name: "Scoring",
    summary:
      "Chips × Lot Mult × Trinket Mult, walked zone by zone against the day's quota.",
    milestones: [
      { id: "M3.1", name: "Chip ledger", focus: "Pending vs realised", status: "planned" },
      {
        id: "M3.2",
        name: "Lot Mult evaluator",
        focus: "Spatial bank/row/lane multipliers",
        status: "planned",
      },
      { id: "M3.3", name: "Trinket mult hooks", focus: "Charges and recharge", status: "planned" },
      {
        id: "M3.4",
        name: "Audit sequencing",
        focus: "Zone-by-zone, deterministic sweep",
        status: "planned",
      },
      { id: "M3.5", name: "Juice", focus: "Scanlines, slams, detonation", status: "planned" },
    ],
  },
  {
    id: "4",
    name: "Economy",
    summary: "Two currencies, never shared. Stars for the week, tips for the shop.",
    milestones: [
      { id: "M4.1", name: "Stars", focus: "Wallet, stipend, gates, interest", status: "planned" },
      { id: "M4.2", name: "Shop", focus: "Mixed offers, reroll, freeze", status: "planned" },
      { id: "M4.3", name: "Rarity rolls", focus: "Weight table, anti-drought", status: "planned" },
      { id: "M4.4", name: "Grades", focus: "SAP-style merging, 3 copies → III", status: "planned" },
      { id: "M4.5", name: "Trinkets", focus: "Passive + active, 4 shared slots", status: "planned" },
    ],
  },
  {
    id: "5",
    name: "The Week",
    summary: "Build at night, serve by day, hit a quota every 7th day.",
    milestones: [
      { id: "M5.1", name: "Day/night", focus: "Build phase at night, clock lighting", status: "planned" },
      {
        id: "M5.2",
        name: "Weekly routing (StS-style)",
        focus: "3-node layers, day-7 boss convergence",
        status: "planned",
        note: "Route revealed at week start; days 1–6 layers with 2-of-3 forward edges, at least one non-elite per layer.",
      },
      {
        id: "M5.3",
        name: "Quota and boss day",
        focus: "Hard gate; day-7 rule inversion",
        status: "planned",
      },
      { id: "M5.4", name: "Events", focus: "Node + break event pools", status: "planned" },
      {
        id: "M5.5",
        name: "Save/load (anti-scum)",
        focus: "Reload resets to segment start",
        status: "planned",
      },
    ],
  },
  {
    id: "6",
    name: "Content & Polish",
    summary: "Themes, module variety, audio, and the long tail of tuning.",
    milestones: [
      { id: "M6.1", name: "Themes", focus: "Hotel + supermarket sets", status: "planned" },
      { id: "M6.2", name: "Module variety", focus: "Roundabouts, EV, family", status: "planned" },
      { id: "M6.3", name: "Audio", focus: "Scoring moments", status: "planned" },
      { id: "M6.4", name: "Balance", focus: "Simulation-tuned placeholders", status: "planned" },
    ],
  },
];

export const allMilestones: Milestone[] = phases.flatMap((p) => p.milestones);

export const progress = {
  shipped: allMilestones.filter((m) => m.status === "shipped").length,
  partial: allMilestones.filter((m) => m.status === "partial").length,
  total: allMilestones.length,
  percent: Math.round(
    (allMilestones.filter((m) => m.status === "shipped").length /
      allMilestones.length) *
      100,
  ),
};

export const statusLabel: Record<MilestoneStatus, string> = {
  shipped: "Shipped",
  partial: "Partial",
  next: "Up next",
  planned: "Planned",
};
