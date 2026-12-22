export default function Buddy() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 380 355"
      fill="none"
      stroke="#24213e"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <path
          id="spark"
          d="M0 -22 Q3 -3 17 0 Q3 3 0 22 Q-3 3 -17 0 Q-3 -3 0 -22Z"
          fill="#ffda62"
        />
      </defs>
      <ellipse
        cx="194"
        cy="316"
        rx="137"
        ry="14"
        fill="#dfdafa"
        stroke="none"
      />
      <use href="#spark" x="47" y="121" />
      <use href="#spark" x="325" y="85" />
      <use href="#spark" transform="translate(334 257) scale(.75)" />
      <path d="M66 53l13 15m8-36 5 22M27 218l19-7m-9 26 13-10" />
      <g transform="rotate(5 190 190)">
        <path d="M83 170l41-43h154l26 43" fill="#8268dc" />
        <path
          d="M100 168Q82 144 99 107L105 51Q107 29 125 43L166 70Q190 64 213 70L254 40Q272 28 274 51L280 107Q300 149 274 177Z"
          fill="#90e5cd"
        />
        <path
          d="M120 84l2-22 20 15m95 0 20-15 2 22"
          fill="#ffaaa0"
          strokeWidth="3"
        />
        <path
          d="M174 72l3 13m13-15v17m16-15-3 13"
          stroke="#419e91"
          strokeWidth="7"
        />
        {[147, 233].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="122" rx="7" ry="10" fill="#24213e" />
            <circle cx={x + 2} cy="118" r="2.7" stroke="none" fill="white" />
          </g>
        ))}
        <path d="M184 125h12l-6 5z" fill="#24213e" />
        <path d="M174 135q7 11 16-5 9 16 17 5" />
        <path d="M117 135h13m120 0h13" stroke="#ff9e91" strokeWidth="10" />
        <path
          d="M104 132l-24-6m24 16-23 4m194-14 24-6m-24 16 23 4"
          strokeWidth="3"
        />
        <path d="M80 166h222l-14 134q-1 9-10 9H102q-9 0-10-9Z" fill="#b6a1ff" />
        <path d="M80 166l33 143H99q-7 0-8-14Z" fill="#8669de" strokeWidth="3" />
        <path d="M143 197v9a47 47 0 0 0 94 0v-9" strokeWidth="7" />
        {[143, 237].map((x) => (
          <g key={x}>
            <circle cx={x} cy="197" r="5" fill="#24213e" />
            <path
              d={`M${x - 23} 165c0-27 46-27 46 0v6c0 19-46 19-46 0Z`}
              fill="#a5f1da"
            />
            <path d={`M${x - 8} 176v7m16-7v7`} strokeWidth="3" />
          </g>
        ))}
        <path d="M238 196q49-16 47 29" />
        <g transform="translate(280 256) rotate(-19)">
          <path
            d="M-38-22L-8-48Q0-54 8-48L38-22V39Q38 46 30 46H-30Q-38 46-38 39Z"
            fill="#ffcb57"
          />
          <circle cy="-32" r="4" fill="#24213e" />
          <path d="M-17 28L17 -10" strokeWidth="7" />
          <g strokeWidth="6">
            <circle cx="-14" cy="-3" r="7" />
            <circle cx="14" cy="21" r="7" />
          </g>
        </g>
      </g>
    </svg>
  );
}
