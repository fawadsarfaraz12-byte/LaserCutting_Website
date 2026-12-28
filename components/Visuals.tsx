export function LaserBed() {
  return (
    <div className="laser-bed" aria-hidden="true">
      <div className="laser-bed-top">
        <span>CUT PATH</span>
        <b>01 — MONOGRAM</b>
      </div>
      <svg className="laser-svg" viewBox="0 0 420 500">
        <rect x="48" y="46" width="324" height="408" fill="none" stroke="rgba(255,255,255,.16)" />
        <rect x="78" y="86" width="264" height="328" fill="rgba(255,255,255,.02)" stroke="rgba(255,255,255,.28)" />
        <circle cx="102" cy="110" r="5" fill="none" stroke="var(--accent)" />
        <circle cx="318" cy="110" r="5" fill="none" stroke="var(--accent)" />
        <circle cx="102" cy="390" r="5" fill="none" stroke="var(--accent)" />
        <circle cx="318" cy="390" r="5" fill="none" stroke="var(--accent)" />
        <path
          className="cut-path"
          d="M118 150 H292 L128 338 H302"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.4"
          strokeLinejoin="miter"
        />
        <path d="M118 150 H292 L128 338 H302" fill="none" stroke="var(--accent)" strokeOpacity=".18" strokeWidth="14" />
        <line x1="48" y1="250" x2="78" y2="250" stroke="rgba(255,255,255,.35)" />
        <line x1="342" y1="250" x2="372" y2="250" stroke="rgba(255,255,255,.35)" />
      </svg>
      <div className="laser-monogram" aria-label="Zafar Laser Cutting monogram">
        <div className="monogram-grid" />
        <div className="monogram-scan" />
        <div className="monogram-center">
          <span>Z</span>
          <b>LC / 01</b>
        </div>
        <i className="monogram-corner corner-a" />
        <i className="monogram-corner corner-b" />
        <i className="monogram-corner corner-c" />
        <i className="monogram-corner corner-d" />
      </div>
      <div className="laser-scan" />
      <div className="laser-bed-foot">
        <span>X 420 · Y 500</span>
        <span>KARACHI</span>
      </div>
    </div>
  );
}

export function AboutMark() {
  return (
    <div className="about-mark" aria-hidden="true">
      <div className="about-sheet sheet-a" />
      <div className="about-sheet sheet-b" />
      <div className="about-sheet sheet-c">
        <span>Z</span>
      </div>
      <p>SHEET · CUT · FINISH</p>
    </div>
  );
}

export function ProjectArt({ index }: { index: number }) {
  if (index === 1) {
    return (
      <div className="art-sign" aria-hidden="true">
        <span>Z</span>
        <span>L</span>
        <span>C</span>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="art-light" aria-hidden="true">
        <i />
        <i />
        <i />
        <b>OPEN</b>
      </div>
    );
  }
  return (
    <div className="art-plate" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
