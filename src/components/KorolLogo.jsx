export function KorolLogo({ height = 34 }) {
  return (
    <svg
      height={height}
      viewBox="0 0 210 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="KOROL — Reign Every Road"
      style={{ display: 'block', width: 'auto' }}
    >
      {/* K */}
      <path
        d="M6 6H14V21L28 6H38L23 22L39 40H29L16 25L14 27V40H6V6Z"
        fill="currentColor"
      />
      {/* Stylized O with road swoosh into R */}
      <path
        d="M57 5C46.5 5 39 12.5 39 23C39 33.5 46.5 41 57 41C67.5 41 75 33.5 75 23C75 12.5 67.5 5 57 5ZM57 12.5C63 12.5 67 17 67 23C67 29 63 33.5 57 33.5C51 33.5 47 29 47 23C47 17 51 12.5 57 12.5Z"
        fill="currentColor"
      />
      <path
        d="M44 26C52 17 64 17 77 25C82 28 87 28 92 25"
        stroke="var(--lime, #a855f7)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      {/* R */}
      <path
        d="M84 6H101C109 6 114 10.5 114 17C114 22 111 25.5 106 27L115 40H106L98 28H92V40H84V6ZM92 13V21.5H100C104 21.5 106 19.8 106 17.2C106 14.7 104 13 100 13H92Z"
        fill="currentColor"
      />
      {/* O */}
      <path
        d="M137 5C126.5 5 119 12.5 119 23C119 33.5 126.5 41 137 41C147.5 41 155 33.5 155 23C155 12.5 147.5 5 137 5ZM137 12.5C143 12.5 147 17 147 23C147 29 143 33.5 137 33.5C131 33.5 127 29 127 23C127 17 131 12.5 137 12.5Z"
        fill="currentColor"
      />
      {/* L */}
      <path
        d="M162 6H170V32.5H189V40H162V6Z"
        fill="currentColor"
      />
      {/* Divider lines + REIGN EVERY ROAD */}
      <line x1="6" y1="50" x2="28" y2="50" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
      <text
        x="97"
        y="53"
        textAnchor="middle"
        fill="currentColor"
        fillOpacity="0.88"
        fontSize="7.5"
        fontWeight="600"
        letterSpacing="3.4"
        fontFamily="var(--display), sans-serif"
      >
        REIGN EVERY ROAD
      </text>
      <line x1="166" y1="50" x2="189" y2="50" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
    </svg>
  );
}
