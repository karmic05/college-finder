export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-medium text-foreground">Atlas</p>
          <p className="mt-1 max-w-md text-xs">
            Independent college-finder. Data aggregated from public sources:
            Hipolabs Universities API, QS / THE ranking summaries, and
            institutional websites.
          </p>
        </div>
        <div className="flex gap-6 text-xs">
          <a
            href="https://github.com/Hipo/university-domains-list"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            Hipolabs API
          </a>
          <a
            href="https://www.topuniversities.com/world-university-rankings"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            QS Rankings
          </a>
          <a
            href="https://www.timeshighereducation.com/world-university-rankings"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            THE Rankings
          </a>
        </div>
      </div>
    </footer>
  );
}
