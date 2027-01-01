export default function Art() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      width="100%"
      fill="#24213e"
      stroke="#24213e"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <path id="spark" d="M0-24Q2-3 19 0Q2 3 0 24Q-2 3-19 0Q-2-3 0-24Z" />
        <path
          id="star"
          d="M0-50Q5-50 19-20L51-15Q56-12 29 12L32 46Q31 51 0 35L-33 46Q-37 42-29 12L-54-13Q-56-18-19-20Q-6-50 0-50Z"
        />
      </defs>
      <g fill="none" stroke="#fff" strokeWidth="3" opacity=".75">
        {[0, 11, 22, 33, 44].map((y) => (
          <path
            key={y}
            transform={`translate(0 ${y})`}
            d="M-90 160 Q65 49 190 190 T510 120"
          />
        ))}
      </g>
      <g transform="translate(203 199) rotate(-16)">
        <circle r="138" cy="8" />
        <circle fill="#38334e" r="138" stroke="#fff" strokeWidth="10" />
        <circle r="132" fill="#2e2948" />
        <path
          fill="#534b70"
          stroke="none"
          d="M0 0L-44-122A130 130 0 0 1 32-126ZM0 0L44 122A130 130 0 0 1-32 126Z"
        />
        {[77, 84, 96, 104, 109, 121].map((r) => (
          <circle
            key={r}
            r={r}
            fill="none"
            stroke="#72668d"
            strokeWidth="1.5"
          />
        ))}
        <circle r="68" fill="#ff91ba" />
        <circle r="58" stroke="#ffe1f1" fill="none" strokeWidth="2" />
        <use href="#star" fill="#ffe16e" transform="scale(.92)" />
        <path d="M-13-3v6M13-3v6M-6 12q6 7 12 0" fill="none" />
      </g>
      <g transform="translate(94 278) rotate(-15)">
        <circle r="58" cy="6" />
        <circle r="57" fill="#84edd3" stroke="white" strokeWidth="7" />
        <circle r="52" fill="#84edd3" />
        <path
          d="M-40 0Q-34-32-8-39"
          stroke="white"
          fill="none"
          strokeWidth="6"
        />
        <path d="M-14 14v-31l38-6v29M-14-8l38-6" fill="none" strokeWidth="7" />
        <ellipse cx="-24" cy="16" rx="11" ry="8" />
        <ellipse cx="14" cy="10" rx="11" ry="8" />
      </g>
      <g transform="translate(302 95) rotate(15)">
        <circle r="49" cy="5" />
        <circle r="48" fill="#ff96bd" stroke="white" strokeWidth="7" />
        <circle r="43" fill="#ff96bd" />
        <path fill="#fff" d="M0 24C-55-8-15-37 0-16C16-37 54-8 0 24Z" />
      </g>
      <use href="#spark" x="75" y="101" fill="#ffdb61" />
      <use href="#spark" x="328" y="296" fill="#ffe379" />
      <use
        href="#spark"
        fill="white"
        transform="translate(102 62) scale(.56)"
      />
      <use
        href="#spark"
        fill="white"
        transform="translate(295 332) scale(.6)"
      />
      <path fill="none" d="M46 182l-17-8M42 198H19M356 224l20-9M359 239l14 1" />
    </svg>
  );
}
