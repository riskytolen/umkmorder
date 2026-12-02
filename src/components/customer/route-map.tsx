export function RouteMap({ distanceKm }: { distanceKm: number }) {
  return (
    <div className="relative overflow-hidden rounded-[16px] border border-line bg-[#eef4fb]">
      <svg viewBox="0 0 360 168" className="h-[158px] w-full" aria-hidden="true">
        <defs>
          <pattern id="jams-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="#dbe6f2" strokeWidth="1" />
          </pattern>
          <linearGradient id="jams-route" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#1769e8" />
            <stop offset="1" stopColor="#0e4da4" />
          </linearGradient>
        </defs>

        <rect width="360" height="168" fill="#eef4fb" />
        <rect width="360" height="168" fill="url(#jams-grid)" />

        {/* roads */}
        <path d="M0 110H360M0 58H360" stroke="#ffffff" strokeWidth="13" />
        <path d="M150 0V168M250 0V168" stroke="#ffffff" strokeWidth="13" />
        <path d="M0 110H360M0 58H360" stroke="#d7e4f2" strokeWidth="1" strokeDasharray="5 7" />
        <path d="M150 0V168M250 0V168" stroke="#d7e4f2" strokeWidth="1" strokeDasharray="5 7" />

        {/* city blocks */}
        <g>
          <rect x="12" y="12" width="64" height="36" rx="7" fill="#d9e7f7" transform="translate(0 3)" />
          <rect x="12" y="12" width="64" height="36" rx="7" fill="#f9fcff" />
          <rect x="96" y="24" width="90" height="24" rx="7" fill="#d9e7f7" transform="translate(0 3)" />
          <rect x="96" y="24" width="90" height="24" rx="7" fill="#f9fcff" />
          <rect x="268" y="12" width="60" height="30" rx="7" fill="#d9e7f7" transform="translate(0 3)" />
          <rect x="268" y="12" width="60" height="30" rx="7" fill="#f9fcff" />

          <rect x="12" y="72" width="72" height="30" rx="7" fill="#d9e7f7" transform="translate(0 3)" />
          <rect x="12" y="72" width="72" height="30" rx="7" fill="#f9fcff" />
          <rect x="200" y="86" width="38" height="24" rx="7" fill="#d9e7f7" transform="translate(0 3)" />
          <rect x="200" y="86" width="38" height="24" rx="7" fill="#f9fcff" />

          <rect x="18" y="130" width="76" height="26" rx="7" fill="#d9e7f7" transform="translate(0 3)" />
          <rect x="18" y="130" width="76" height="26" rx="7" fill="#f9fcff" />
          <rect x="168" y="130" width="56" height="26" rx="7" fill="#d9e7f7" transform="translate(0 3)" />
          <rect x="168" y="130" width="56" height="26" rx="7" fill="#f9fcff" />

          {/* park */}
          <rect x="272" y="84" width="66" height="58" rx="10" fill="#cfe0f7" />
          <circle cx="290" cy="104" r="7" fill="#7fa9e8" />
          <circle cx="312" cy="112" r="6" fill="#93b9ee" />
          <circle cx="300" cy="128" r="6.5" fill="#7fa9e8" />
          <circle cx="324" cy="96" r="5" fill="#93b9ee" />
        </g>

        {/* route */}
        <path
          d="M54 138 L54 118 C54 113 58 110 64 110 L240 110 C246 110 250 106 250 100 L250 52"
          fill="none"
          stroke="#1769e8"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.15"
        />
        <path
          className="route-dash"
          d="M54 138 L54 118 C54 113 58 110 64 110 L240 110 C246 110 250 106 250 100 L250 52"
          fill="none"
          stroke="url(#jams-route)"
          strokeWidth="3.6"
          strokeLinecap="round"
        />

        {/* parcel moving along the route */}
        <g transform="translate(196 110)">
          <rect x="-10" y="-6" width="15" height="12" rx="3" fill="#ffffff" stroke="#e2ebf7" />
          <rect x="5" y="-6" width="6" height="12" rx="2.5" fill="#1769e8" />
        </g>

        {/* pickup */}
        <g>
          <circle className="pin-pulse" cx="54" cy="138" r="9" fill="#1769e8" />
          <circle cx="54" cy="138" r="10" fill="#1769e8" stroke="#ffffff" strokeWidth="3.5" />
          <circle cx="54" cy="138" r="3.2" fill="#ffffff" />
          <rect x="70" y="130" width="56" height="16" rx="8" fill="#ffffff" opacity="0.97" />
          <text x="98" y="141" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#3f5675">
            JEMPUT
          </text>
        </g>

        {/* destination */}
        <g>
          <circle className="pin-pulse" cx="250" cy="52" r="9" fill="#0ea5e9" />
          <circle cx="250" cy="52" r="10" fill="#0ea5e9" stroke="#ffffff" strokeWidth="3.5" />
          <circle cx="250" cy="52" r="3.2" fill="#ffffff" />
          <rect x="215" y="64" width="70" height="16" rx="8" fill="#ffffff" opacity="0.97" />
          <text x="250" y="75" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#2a5fb5">
            TUJUAN
          </text>
        </g>
      </svg>

      <span className="absolute top-2 right-2 rounded-full border border-white/80 bg-white/90 px-2.5 py-1 text-[9px] font-bold text-ink shadow-sm backdrop-blur">
        ± {distanceKm.toLocaleString("id-ID", { maximumFractionDigits: 1 })} km
      </span>
    </div>
  );
}
