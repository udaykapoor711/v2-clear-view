/**
 * Full-page "window cleaning" loader.
 * Pure CSS/SVG: a grimy pane is wiped clean by a squeegee, sparkles pop,
 * then the overlay lifts away. It never blocks interaction for longer than
 * the animation, and plays once per browser session (see LoaderScript).
 */
export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader__stage">
        <div className="loader__pane">
        <svg className="loader__window" viewBox="0 0 160 200" role="presentation">
          <defs>
            <linearGradient id="ld-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#bfe3ff" />
              <stop offset="0.55" stopColor="#e9f6ff" />
              <stop offset="1" stopColor="#9fd0ff" />
            </linearGradient>
            <clipPath id="ld-panes">
              <rect x="14" y="14" width="132" height="172" rx="6" />
            </clipPath>
            <clipPath id="ld-wipe">
              <rect className="loader__wipe" x="14" y="14" width="132" height="172" rx="6" />
            </clipPath>
            <filter id="ld-soft" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>

          {/* Clean glass */}
          <rect x="14" y="14" width="132" height="172" rx="6" fill="url(#ld-glass)" />
          <path className="loader__glint" d="M30 60 L62 28 M30 84 L86 28" clipPath="url(#ld-panes)" />

          {/* Grime layer, revealed away as the squeegee passes */}
          <g clipPath="url(#ld-wipe)">
            <g className="loader__grime">
              <rect x="14" y="14" width="132" height="172" fill="#a9b4bf" opacity="0.92" />
              <g filter="url(#ld-soft)" fill="#7d8894" opacity="0.7">
                <circle cx="44" cy="46" r="14" />
                <circle cx="112" cy="70" r="18" />
                <circle cx="70" cy="122" r="16" />
                <circle cx="124" cy="150" r="12" />
                <circle cx="36" cy="164" r="13" />
              </g>
              <g fill="#ffffff" opacity="0.35">
                <circle cx="96" cy="38" r="3" />
                <circle cx="58" cy="90" r="2.5" />
                <circle cx="120" cy="112" r="2" />
                <circle cx="40" cy="132" r="3" />
                <circle cx="98" cy="172" r="2.5" />
              </g>
            </g>
          </g>

          {/* Frame and mullions */}
          <rect x="8" y="8" width="144" height="184" rx="12" className="loader__frame" />
          <path d="M80 14v172M14 100h132" className="loader__mullion" />

          {/* Sparkles */}
          <g className="loader__sparkles" fill="#1d4ed8">
            <path className="loader__spark s1" d="M48 52l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
            <path className="loader__spark s2" d="M116 128l2.4 7 7 2.4-7 2.4-2.4 7-2.4-7-7-2.4 7-2.4z" />
            <path className="loader__spark s3" d="M112 40l1.8 5.2 5.2 1.8-5.2 1.8-1.8 5.2-1.8-5.2-5.2-1.8 5.2-1.8z" />
          </g>
        </svg>
          <span className="loader__squeegee">
            <span className="loader__handle" />
          </span>
        </div>
        <p className="loader__brand">
          Clearview<span>Coastal</span>
        </p>
        <p className="loader__status">Getting things crystal clear…</p>
      </div>
    </div>
  );
}

/** Runs before first paint: skip the loader if it already played this session. */
export const loaderScript = `try{if(sessionStorage.getItem("cv-loader")){document.documentElement.dataset.loaderSeen="1"}else{sessionStorage.setItem("cv-loader","1")}}catch(e){}`;
