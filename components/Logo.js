// Знак сайту: вишитий ромб з хрестиками та помаранчевим центром.
const crosses = [
  [35, 35], [35, 57], [57, 57], [68, 46], [57, 35], [24, 46], [46, 68], [46, 24],
];

export default function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" style={{ flex: '0 0 auto' }}>
      <rect x="18" y="18" width="64" height="64" rx="6" fill="#2C6E6A" transform="rotate(45 50 50)" />
      {crosses.map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y}L${x + 8} ${y + 8}M${x + 8} ${y}L${x} ${y + 8}`}
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ))}
      <rect x="44" y="44" width="12" height="12" fill="#E07A3F" transform="rotate(45 50 50)" />
    </svg>
  );
}
