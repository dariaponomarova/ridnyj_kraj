export default function Wave({ height }) {
  return (
    <svg
      className="wave"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={height ? { height } : undefined}
    >
      <path d="M0 50 C240 0 480 90 720 50 S1200 10 1440 40 V90 H0Z" fill="#FFFFFF" />
    </svg>
  );
}
