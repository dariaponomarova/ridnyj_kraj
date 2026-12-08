// Набір простих лінійних іконок. Колір береться з currentColor або з параметра color.
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function ArrowIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg {...base} width={size} height={size} stroke={color} strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function PinIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg {...base} width={size} height={size} stroke={color} strokeWidth="2">
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

export function MapIcon({ size = 26, color = 'currentColor' }) {
  return (
    <svg {...base} width={size} height={size} stroke={color} strokeWidth="1.8">
      <path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" />
      <path d="M9 4v14M15 6v14" />
    </svg>
  );
}

export function MailIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg {...base} width={size} height={size} stroke={color} strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function PhoneIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg {...base} width={size} height={size} stroke={color} strokeWidth="2">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function CloseIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg {...base} width={size} height={size} stroke={color} strokeWidth="2">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function MenuIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg {...base} width={size} height={size} stroke={color} strokeWidth="2">
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  );
}
