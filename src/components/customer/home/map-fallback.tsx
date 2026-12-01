export function MapFallback({ className }: { className?: string }) {
  return (
    <div className={className ?? "h-full w-full"} aria-hidden="true">
      <svg
        viewBox="0 0 360 320"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="map-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f7fbff" />
            <stop offset="0.55" stopColor="#e8f4ff" />
            <stop offset="1" stopColor="#d5eafa" />
          </linearGradient>
          <linearGradient id="map-route" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#58aaff" />
            <stop offset="1" stopColor="#1769e8" />
          </linearGradient>
        </defs>

        <rect width="360" height="320" fill="url(#map-sky)" />
        <circle cx="48" cy="44" r="70" fill="#ffffff" opacity="0.35" />
        <circle cx="332" cy="86" r="54" fill="#ffffff" opacity="0.28" />

        {/* floating island */}
        <polygon points="180,42 332,154 180,300 28,154" fill="#b9d7ef" />
        <polygon points="332,154 332,166 180,312 28,166 28,154 180,300" fill="#9dbfe0" opacity="0.9" />
        <polygon points="180,36 334,148 180,294 26,148" fill="#d8eafa" />
        <polygon points="180,46 322,148 180,284 38,148" fill="#edf7ff" />

        {/* city grid */}
        <g transform="rotate(45 180 160)">
          <rect x="88" y="88" width="184" height="184" rx="16" fill="#edf7ff" />
          <rect x="88" y="190" width="184" height="16" fill="#ffffff" />
          <rect x="88" y="132" width="184" height="12" fill="#ffffff" />
          <rect x="190" y="88" width="16" height="184" fill="#ffffff" />
          <rect x="132" y="88" width="12" height="184" fill="#ffffff" />

          <rect x="102" y="102" width="24" height="22" rx="5" fill="#b8d7f0" transform="translate(3 4)" />
          <rect x="102" y="102" width="24" height="22" rx="5" fill="#f9fcff" />
          <rect x="102" y="146" width="24" height="32" rx="5" fill="#b8d7f0" transform="translate(3 4)" />
          <rect x="102" y="146" width="24" height="32" rx="5" fill="#f9fcff" />

          <rect x="150" y="102" width="32" height="22" rx="5" fill="#b8d7f0" transform="translate(3 4)" />
          <rect x="150" y="102" width="32" height="22" rx="5" fill="#f9fcff" />
          <rect x="150" y="146" width="32" height="32" rx="5" fill="#b8d7f0" transform="translate(3 4)" />
          <rect x="150" y="146" width="32" height="32" rx="5" fill="#f9fcff" />

          <rect x="208" y="102" width="24" height="22" rx="5" fill="#b8d7f0" transform="translate(3 4)" />
          <rect x="208" y="102" width="24" height="22" rx="5" fill="#f9fcff" />
          <rect x="208" y="146" width="24" height="32" rx="5" fill="#b8d7f0" transform="translate(3 4)" />
          <rect x="208" y="146" width="24" height="32" rx="5" fill="#f9fcff" />

          <rect x="102" y="210" width="42" height="40" rx="7" fill="#b8d7f0" transform="translate(3 4)" />
          <rect x="102" y="210" width="42" height="40" rx="7" fill="#f9fcff" />
          <rect x="160" y="210" width="42" height="40" rx="7" fill="#b8d7f0" transform="translate(3 4)" />
          <rect x="160" y="210" width="42" height="40" rx="7" fill="#f9fcff" />
          <rect x="218" y="210" width="34" height="40" rx="7" fill="#b8d7f0" transform="translate(3 4)" />
          <rect x="218" y="210" width="34" height="40" rx="7" fill="#f9fcff" />

          <rect x="206" y="152" width="44" height="30" rx="7" fill="#c8ecdb" />
          <circle cx="214" cy="160" r="6" fill="#7ccfa9" />
          <circle cx="228" cy="166" r="5" fill="#8ddab9" />
          <circle cx="238" cy="158" r="5.5" fill="#7ccfa9" />
        </g>

        {/* route */}
        <path
          d="M116 226 L152 226 C 168 226 176 218 182 208 L196 186 C 202 176 210 170 222 168 L252 158"
          fill="none"
          stroke="#1769e8"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.16"
        />
        <path
          className="route-dash"
          d="M116 226 L152 226 C 168 226 176 218 182 208 L196 186 C 202 176 210 170 222 168 L252 158"
          fill="none"
          stroke="url(#map-route)"
          strokeWidth="3.4"
          strokeLinecap="round"
        />

        {/* moving parcel */}
        <g transform="translate(190 192) rotate(-32)">
          <rect x="-9" y="-5" width="14" height="10" rx="2.5" fill="#ffffff" />
          <rect x="4" y="-5" width="5" height="10" rx="2" fill="#1769e8" />
        </g>

        {/* pickup pin */}
        <g>
          <circle className="pin-pulse" cx="116" cy="226" r="9" fill="#1769e8" opacity="0.3" />
          <circle cx="116" cy="226" r="10" fill="#1769e8" stroke="#ffffff" strokeWidth="3" />
          <circle cx="116" cy="226" r="3.2" fill="#ffffff" />
          <rect x="74" y="192" width="84" height="18" rx="9" fill="#ffffff" opacity="0.95" />
          <text x="116" y="204.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#244d70">
            UMKM FROZEN
          </text>
        </g>

        {/* destination pin */}
        <g>
          <circle className="pin-pulse" cx="252" cy="158" r="9" fill="#1769e8" opacity="0.3" />
          <circle cx="252" cy="158" r="10" fill="#1769e8" stroke="#ffffff" strokeWidth="3" />
          <circle cx="252" cy="158" r="3.2" fill="#ffffff" />
          <rect x="220" y="124" width="66" height="18" rx="9" fill="#ffffff" opacity="0.95" />
          <text x="253" y="136.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#244d70">
            PELANGGAN
          </text>
        </g>
      </svg>
    </div>
  );
}
