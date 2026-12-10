"use client";

import { useState } from "react";
import Link from "next/link";

export interface DevlogBookEntry {
  slug: string;
  title: string;
  date: string;
  formattedDate: string;
  summary: string;
  tags: string[];
  status: "shipped" | "in-progress" | "planned";
  readingMinutes: number;
}

const statusLabels: Record<DevlogBookEntry["status"], string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  planned: "Planned",
};

export function DevlogBook({ entries }: { entries: DevlogBookEntry[] }) {
  const [page, setPage] = useState(0);
  const entry = entries[page];

  if (!entry) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <p className="label text-hazard">Development archive</p>
        <h1 className="display mt-4 text-4xl text-chalk sm:text-5xl">The dev log</h1>
        <p className="mt-6 text-chalk-dim">The journal is waiting for its first entry.</p>
      </div>
    );
  }

  const goToPage = (target: number) => {
    if (target === page || target < 0 || target >= entries.length) return;
    setPage(target);
  };

  return (
    <div className="devlog-book-page-wrap mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="devlog-book-heading">
        <div>
          <p className="label text-hazard">Development archive</p>
          <h1 className="display mt-4 text-4xl text-chalk sm:text-5xl">The dev log</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-chalk-dim sm:text-lg">
            Field notes from building Valet Overdrive — decisions, false starts, and
            the little discoveries that moved the lot forward.
          </p>
        </div>
        <p className="devlog-book-count">
          <span>{String(entries.length).padStart(2, "0")}</span>
          <span>entries<br />in this volume</span>
        </p>
      </header>

      <section
        className="devlog-book-reader mt-10 sm:mt-14"
        aria-label="Dev log book"
      >
        <div className="devlog-book-topline" aria-hidden="true">
          <span>Valet Overdrive</span>
          <span>Volume 01 · Field notes</span>
        </div>

        <div className="devlog-book-stage">
          <article
            className="devlog-book-spread"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="devlog-book-left">
              <div className="devlog-book-imprint">
                <span>Volume 01</span>
                <span>{entries.length} entries</span>
              </div>
              <div className="devlog-book-contents">
                <div className="devlog-book-contents-heading">
                  <p className="devlog-book-eyebrow">A running record</p>
                  <h2>Contents</h2>
                </div>
                <ol className="devlog-book-contents-list" aria-label="Choose an entry">
                  {entries.map((item, index) => (
                    <li key={item.slug}>
                      <button
                        type="button"
                        onClick={() => goToPage(index)}
                        aria-current={page === index ? "page" : undefined}
                        aria-label={`Go to entry ${index + 1}: ${item.title}`}
                      >
                        <span className="devlog-book-contents-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="devlog-book-contents-copy">
                          <span className="devlog-book-contents-title">{item.title}</span>
                          <span className="devlog-book-contents-date">{item.formattedDate}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
              <span className="devlog-book-page-number" aria-hidden="true">
                {String(page * 2 + 2).padStart(2, "0")}
              </span>
            </div>

            <div key={entry.slug} className="devlog-book-right devlog-book-right-enter">
              <div className="devlog-book-imprint">
                <span>Notes from the lot</span>
                <span>{entry.formattedDate}</span>
              </div>
              <div className="devlog-book-story">
                <p className="devlog-book-eyebrow">
                  Entry {String(page + 1).padStart(2, "0")}
                  <span aria-hidden="true"> · </span>
                  <span className={`devlog-book-status devlog-book-status-${entry.status}`}>
                    {statusLabels[entry.status]}
                  </span>
                </p>
                <h2 className="devlog-book-title">{entry.title}</h2>
                <p className="devlog-book-summary">{entry.summary}</p>
              </div>
              <div className="devlog-book-bottom">
                <div className="devlog-book-tags" aria-label="Entry topics">
                  {entry.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="devlog-book-action-row">
                  <span className="devlog-book-reading-time">{entry.readingMinutes} min read</span>
                  <Link href={`/devlog/${entry.slug}`} className="devlog-book-open-link">
                    Read the entry <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
              <span className="devlog-book-page-number" aria-hidden="true">
                {String(page * 2 + 3).padStart(2, "0")}
              </span>
            </div>

          </article>
        </div>

        <nav className="devlog-book-controls" aria-label="Book page controls">
          <button
            type="button"
            className="devlog-book-control"
            onClick={() => goToPage(page - 1)}
            disabled={page === 0}
            aria-label="Previous entry"
          >
            <span aria-hidden="true">←</span> <span className="devlog-book-control-label">Previous</span>
          </button>
          <div className="devlog-book-progress" aria-live="polite">
            <span>{String(page + 1).padStart(2, "0")}</span>
            <span className="devlog-book-progress-track" aria-hidden="true">
              <span style={{ width: `${((page + 1) / entries.length) * 100}%` }} />
            </span>
            <span>{String(entries.length).padStart(2, "0")}</span>
          </div>
          <button
            type="button"
            className="devlog-book-control"
            onClick={() => goToPage(page + 1)}
            disabled={page === entries.length - 1}
            aria-label="Next entry"
          >
            <span className="devlog-book-control-label">Next</span> <span aria-hidden="true">→</span>
          </button>
        </nav>
      </section>

      <footer className="devlog-book-footer">
        <p>The journal grows as the game does. New notes arrive as the work moves forward.</p>
        <Link href="/roadmap">See what is coming next <span aria-hidden="true">→</span></Link>
      </footer>
    </div>
  );
}
