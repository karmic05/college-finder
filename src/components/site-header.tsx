import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { ShortlistButton } from "./shortlist-button";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-rose-500 shadow-sm shadow-violet-500/30">
            <GraduationCap className="h-5 w-5 text-white" strokeWidth={2.25} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base">Atlas</span>
            <span className="text-[10px] font-normal uppercase tracking-[0.22em] text-muted">
              apply worldwide
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm md:flex">
          <Link
            href="/colleges"
            className="text-muted transition-colors hover:text-foreground"
          >
            Browse
          </Link>
          <Link
            href="/colleges?sort=rank"
            className="text-muted transition-colors hover:text-foreground"
          >
            Rankings
          </Link>
          <Link
            href="/shortlist"
            className="text-muted transition-colors hover:text-foreground"
          >
            Shortlist
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ShortlistButton />
        </div>
      </div>
    </header>
  );
}
