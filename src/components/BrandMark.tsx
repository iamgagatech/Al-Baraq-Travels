/**
 * Vector rendering of Al-Baraq Travels' winged-A emblem: antique brass seal
 * and shield with a calligraphic "A", flanked by oxblood wings.
 */
export function BrandMark({
  className,
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 220 110"
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Al-Baraq Travels winged-A emblem"}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="110" cy="55" r="41" fill="none" stroke="#B8934A" strokeWidth="1.6" />
      <g fill="#8B3A3F">
        <path d="M 143 45 L 212 43 C 198 54 174 58 143 58 Z" />
        <path d="M 143 61 L 198 58 C 186 68 166 72 143 71 Z" />
        <g transform="translate(220 0) scale(-1 1)">
          <path d="M 143 45 L 212 43 C 198 54 174 58 143 58 Z" />
          <path d="M 143 61 L 198 58 C 186 68 166 72 143 71 Z" />
        </g>
      </g>
      <path d="M 84 22 H 136 V 67 L 110 87 L 84 67 Z" fill="#B8934A" />
      <path d="M 84 22 H 136 V 67 L 110 87 L 84 67 Z" fill="none" stroke="#9E7B3D" strokeWidth="1" />
      <g fill="none" stroke="#FBF7EE" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 95 39 C 101 35 108 34 114 36 L 123 70" strokeWidth="4.2" />
        <path d="M 108 38 L 96 71" strokeWidth="4.2" />
        <path d="M 100 58 L 118 58" strokeWidth="3.2" />
      </g>
    </svg>
  );
}
