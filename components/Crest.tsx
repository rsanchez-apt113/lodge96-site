/**
 * The Pythian emblem, as the lodge actually carries it on its sign:
 * an inverted triangle in the heraldry of the three ranks —
 * Friendship (Page, blue), Charity (Esquire, yellow), Benevolence (Knight, red)
 * — with the falcon and helm at the centre, crossed axe and spear behind.
 *
 * `mono` renders it as an engraved plate in currentColor, for the dark room.
 */
export default function Crest({
  size = 320,
  mono = false,
  className = "",
}: {
  size?: number;
  mono?: boolean;
  className?: string;
}) {
  const blue = mono ? "none" : "var(--blue)";
  const gold = mono ? "none" : "var(--gold)";
  const red = mono ? "none" : "var(--red)";

  return (
    <svg
      viewBox="0 0 260 250"
      width={size}
      height={(size * 250) / 260}
      className={className}
      role="img"
      aria-label="Knights of Pythias emblem: Friendship, Charity, Benevolence"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* crossed spear & battle-axe behind — the Pythian arms */}
        <g opacity="0.5">
          <line x1="34" y1="42" x2="226" y2="196" />
          <line x1="226" y1="42" x2="34" y2="196" />
          {/* spearhead, upper left */}
          <path d="M34 42 l-14 -12 l4 18 l12 6 z" />
          {/* axe head, upper right */}
          <path d="M226 42 c14 -10 26 -2 28 10 c-10 8 -22 8 -30 0 z" />
          <path d="M226 42 c4 -16 16 -20 26 -12 c-2 12 -12 20 -24 20 z" />
        </g>

        {/* the triangle, point down */}
        <path
          d="M28 44 L232 44 L130 224 Z"
          stroke="currentColor"
          strokeWidth="2"
        />

        {/* three fields */}
        <path d="M42 52 L124 52 L124 128 L86 128 Z" fill={blue} opacity="0.9" />
        <path d="M136 52 L218 52 L174 128 L136 128 Z" fill={gold} opacity="0.9" />
        <path d="M92 136 L168 136 L130 208 Z" fill={red} opacity="0.9" />

        {/* the inner ward that holds the falcon */}
        <path d="M124 52 L136 52 L136 128 L124 128 Z" opacity="0.35" />
        <path d="M86 128 L174 128 L168 136 L92 136 Z" opacity="0.35" />

        {/* falcon & helm, centre */}
        <g transform="translate(130 96)" strokeWidth="1.1">
          <path d="M-17 22 h34" opacity="0.6" />
          {/* helm */}
          <path d="M-13 18 c-5 -3 -8 -11 -8 -19 c0 -12 8 -20 21 -20 c13 0 21 8 21 20 c0 8 -3 16 -8 19 z" />
          <line x1="-19" y1="4" x2="19" y2="4" />
          <line x1="-17" y1="11" x2="17" y2="11" />
          {/* falcon rising from the crest of the helm */}
          <path d="M-2 -21 c-1 -8 4 -13 10 -13 c-2 5 -1 9 2 12" />
          <path d="M8 -34 c7 -4 15 0 16 7 c-6 4 -13 3 -18 -2" />
          <path d="M-2 -21 c-8 -6 -18 -4 -22 4 c7 5 16 4 22 -1" />
        </g>
      </g>

      {/* F · C · B */}
      <g
        fill="currentColor"
        fontFamily="var(--font-display)"
        fontSize="24"
        textAnchor="middle"
      >
        <text x="74" y="98" fill={mono ? "currentColor" : "var(--paper)"}>
          F
        </text>
        <text x="184" y="98" fill={mono ? "currentColor" : "var(--ink)"}>
          C
        </text>
        <text x="130" y="180" fill={mono ? "currentColor" : "var(--paper)"}>
          B
        </text>
      </g>
    </svg>
  );
}
