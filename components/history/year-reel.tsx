interface Chapter {
  year: string;
  title: string;
  description: string;
}

/**
 * The story, one chapter per year: the year very large on the left, the
 * chapter beside it. Nothing is pinned; no client script.
 */
export function YearReel({ chapters }: { chapters: Chapter[] }) {
  return (
    <ol className="border-t border-[var(--kl-prairie)]/40">
      {chapters.map((c, i) => (
        <li
          key={`${c.year}-${c.title}`}
          className="kp-grid items-baseline gap-y-6 border-b border-[var(--kl-prairie)]/40 py-[clamp(40px,5vw,88px)]"
          data-scroll
          data-reveal="up"
        >
          <p className="col-span-12 lg:col-span-5">
            <span className="kp-label block">
              Chapitre {String(i + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
            </span>
            <span className="kp-display mt-4 block tabular-nums">{c.year}</span>
          </p>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="kp-h2 !text-[clamp(32px,3.6vw,56px)]">{c.title}</h3>
            <p className="kp-body mt-6">{c.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
