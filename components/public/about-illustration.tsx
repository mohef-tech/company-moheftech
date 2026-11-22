export function AboutIllustration() {
  return (
    <div className="about-visual-card">
      <svg
        viewBox="0 0 420 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Ilustrasi alur kerja Mohef Tech: Konsultasi, Pengerjaan, dan Dukungan"
        className="about-svg"
      >
        <rect
          x="1"
          y="1"
          width="418"
          height="258"
          rx="12"
          fill="#132444"
          stroke="rgba(238,241,246,0.14)"
        />

        {/* Grid lines */}
        <path
          d="M0 65H420M0 130H420M0 195H420M105 0V260M210 0V260M315 0V260"
          stroke="rgba(238,241,246,0.04)"
        />

        {/* Connector line */}
        <path
          d="M90 112H330"
          stroke="#3B82F6"
          strokeWidth="2"
          strokeDasharray="6 6"
        />

        {/* Step 1: Diskusi */}
        <rect
          x="32"
          y="64"
          width="104"
          height="132"
          rx="10"
          fill="#0B162C"
          stroke="rgba(96,165,250,0.45)"
        />
        <rect x="48" y="80" width="32" height="32" rx="8" fill="rgba(59,130,246,0.18)" />
        <path
          d="M57 93H71M57 98H66"
          stroke="#60A5FA"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text x="48" y="136" fill="#EEF1F6" fontSize="13" fontWeight="600">
          01. Diskusi
        </text>
        <text x="48" y="156" fill="#98A4B8" fontSize="11">
          Cek kebutuhan
        </text>
        <text x="48" y="172" fill="#98A4B8" fontSize="11">
          &amp; estimasi biaya
        </text>

        {/* Step 2: Pengerjaan */}
        <rect
          x="158"
          y="48"
          width="104"
          height="148"
          rx="10"
          fill="#1A315B"
          stroke="#60A5FA"
          strokeWidth="1.5"
        />
        <rect x="174" y="64" width="32" height="32" rx="8" fill="#2563EB" />
        <path
          d="M184 80L188 84L196 76"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="174" y="120" fill="#EEF1F6" fontSize="13" fontWeight="600">
          02. Kerjakan
        </text>
        <text x="174" y="140" fill="#CBD5E1" fontSize="11">
          Proses terukur
        </text>
        <text x="174" y="156" fill="#CBD5E1" fontSize="11">
          &amp; update rutin
        </text>
        <rect x="174" y="170" width="72" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
        <rect x="174" y="170" width="52" height="6" rx="3" fill="#60A5FA" />

        {/* Step 3: Dukungan */}
        <rect
          x="284"
          y="64"
          width="104"
          height="132"
          rx="10"
          fill="#0B162C"
          stroke="rgba(96,165,250,0.45)"
        />
        <rect x="300" y="80" width="32" height="32" rx="8" fill="rgba(21,128,61,0.22)" />
        <circle cx="316" cy="96" r="7" stroke="#4ADE80" strokeWidth="2" />
        <text x="300" y="136" fill="#EEF1F6" fontSize="13" fontWeight="600">
          03. Dampingi
        </text>
        <text x="300" y="156" fill="#98A4B8" fontSize="11">
          Siap pakai &amp;
        </text>
        <text x="300" y="172" fill="#98A4B8" fontSize="11">
          rawat berkala
        </text>
      </svg>
    </div>
  );
}
