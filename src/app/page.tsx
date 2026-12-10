import Link from "next/link";
import { getAllPosts } from "@/lib/content";
import { progress, phases } from "@/lib/roadmap";
import { site } from "@/lib/site";
import { PostCard } from "@/components/post-card";

const pillars = [
  {
    title: "The lot is the level",
    body: "Place stalls, crossings, planters, and kerbs. The layout you build becomes the puzzle you have to drive.",
  },
  {
    title: "Distance is the cost",
    body: "Driving farther uses more of the shift clock. A close stall is quick; a crowded lot makes every route matter.",
  },
  {
    title: "Built and verified",
    body: "The roadmap tracks what has landed in Godot. A design or prototype only counts when the game has it.",
  },
];

export default function Home() {
  const posts = getAllPosts();
  const latest = posts.slice(0, 3);
  const nextUp = phases
    .flatMap((p) => p.milestones.map((m) => ({ ...m, phase: p.name })))
    .filter((m) => m.status === "next" || m.status === "partial")
    .slice(0, 3);

  return (
    <>
      {/* --- Neumorphic project overview --- */}
      <section className="home-hero mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="home-hero-content">
          <div className="home-kicker">
            <span>{site.status}</span>
            <span>{site.engine} · 2.5D parking puzzle</span>
          </div>

          <h1 className="home-title">
            Valet<br />
            <span>Overdrive</span>
          </h1>

          <p className="home-description">
            Build the lot. Park the cars. Make every drive count before the shift
            clock runs out.
          </p>

          <div className="home-actions">
            <Link href="/devlog" className="home-action-primary">
              Read the dev log
              <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link href="/roadmap" className="home-action-secondary">
              See the roadmap
            </Link>
          </div>

          <div className="home-meta" aria-label="Game details">
            <span>Drive-driven shift clock</span>
            <span>Modular parking lots</span>
          </div>
        </div>

        <aside className="home-status-card" aria-label="Project progress">
          <div className="home-status-head">
            <span className="home-status-label">Roadmap status</span>
            <span className="home-status-live">{site.status}</span>
          </div>
          <h2 className="home-status-title">{phases[0].name}</h2>
          <div className="home-progress-copy">
            <span className="home-status-value">Overall progress</span>
            <strong>{progress.percent}%</strong>
          </div>
          <div
            className="home-progress-track"
            role="progressbar"
            aria-label="Roadmap completion"
            aria-valuenow={progress.percent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="home-progress-fill" style={{ width: `${progress.percent}%` }} />
          </div>
          <div className="home-progress-copy">
            <span className="home-status-value">Milestones shipped</span>
            <strong>{progress.shipped} / {progress.total}</strong>
          </div>
          <dl className="home-status-details">
            <div>
              <dt>Engine</dt>
              <dd>{site.engine}</dd>
            </div>
            <div>
              <dt>Phases</dt>
              <dd>{phases.length}</dd>
            </div>
          </dl>
        </aside>
      </section>

      {/* --- Pillars ---------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <p className="label text-hazard">The pitch</p>
        <h2 className="display mt-4 max-w-2xl text-3xl text-chalk sm:text-4xl">
          Three ideas the whole design hangs on
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="relative rounded-xl border border-line bg-lot-900 p-6"
            >
              <span className="font-mono text-[11px] text-hazard-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-base font-semibold tracking-tight text-chalk">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-chalk-dim">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- Latest entries --------------------------------------------- */}
      <section className="border-y border-line/70 bg-lot-900/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label text-hazard">From the lot</p>
              <h2 className="display mt-4 text-3xl text-chalk sm:text-4xl">
                Latest entries
              </h2>
            </div>
            <Link
              href="/devlog"
              className="group inline-flex items-center gap-2 text-sm text-chalk-dim transition-colors hover:text-hazard"
            >
              All {posts.length} entries
              <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden>
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {latest.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* --- Roadmap snapshot ------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="label text-hazard">Roadmap</p>
            <h2 className="display mt-4 text-3xl text-chalk sm:text-4xl">
              What is next
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-chalk-dim">
              Five phases, {progress.total} milestones. The list is the same one the
              game is built against — when something ships here, it shipped there.
            </p>
            <Link
              href="/roadmap"
              className="mt-8 inline-flex items-center gap-2 rounded-lg border border-line bg-lot-900 px-5 py-3 text-sm font-medium text-chalk transition-colors hover:border-chalk/30 hover:bg-lot-850"
            >
              Full roadmap
            </Link>
          </div>

          <ul className="divide-y divide-line/70 overflow-hidden rounded-xl border border-line bg-lot-900">
            {nextUp.map((m) => (
              <li
                key={m.id}
                className="flex items-start justify-between gap-4 p-5 transition-colors hover:bg-lot-850"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-hazard-deep">
                      {m.id}
                    </span>
                    <span className="text-sm font-medium text-chalk">
                      {m.name}
                    </span>
                  </div>
                  <p className="mt-1.5 pl-9 text-xs text-chalk-faint">
                    {m.note ?? m.focus}
                  </p>
                </div>
                <span
                  className={`mt-0.5 shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                    m.status === "partial"
                      ? "border-hazard/40 bg-hazard/10 text-hazard"
                      : "border-chalk/25 bg-chalk/5 text-chalk"
                  }`}
                >
                  {m.status === "partial" ? "Partial" : "Up next"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
