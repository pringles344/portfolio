"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="neumo-nav sticky top-3 z-50 mx-auto mt-4 w-[calc(100%-2rem)] max-w-6xl rounded-[1.25rem]">
      <div className="mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6">
        <Link href="/" className="group flex min-w-0 items-center gap-3">
          <span className="neumo-mark relative grid size-9 shrink-0 place-items-center font-mono text-[10px] font-bold tracking-tighter text-go">
            VO
            <span className="absolute -right-px -top-px size-1.5 rounded-full bg-hazard" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate text-[14px] font-semibold tracking-tight text-chalk sm:text-[15px]">
              Valet Overdrive
            </span>
            <span className="label mt-1 truncate text-[9px] text-chalk-faint">Development log</span>
          </span>
        </Link>

        <nav className="flex shrink-0 items-center gap-0.5 sm:gap-1" aria-label="Main navigation">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={active
                  ? "neumo-nav-link neumo-nav-link-active px-2 py-2 font-mono text-[10px] sm:px-3 sm:text-xs"
                  : "neumo-nav-link px-2 py-2 font-mono text-[10px] text-chalk-dim sm:px-3 sm:text-xs"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
