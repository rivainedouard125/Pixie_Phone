export function GoogleG({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.5l6.3 5.3C39.2 37.3 44 32 44 24c0-1.3-.1-2.7-.4-3.5z"
      />
    </svg>
  );
}

export function Stars() {
  return (
    <span className="stars" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#F5B400"
            d="M12 2.6l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.5 6.6 19.4l1-6.1L3.2 9l6.1-.9L12 2.6z"
          />
        </svg>
      ))}
    </span>
  );
}

export function PerkIcon({ name }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (name === 'phone') {
    return (
      <svg {...common}>
        <rect x="7" y="3" width="10" height="18" rx="2" />
        <path d="M11 18h2" />
      </svg>
    );
  }
  if (name === 'home') {
    return (
      <svg {...common}>
        <path d="M4 11.5 12 5l8 6.5" />
        <path d="M7 10.5V19h10v-8.5" />
      </svg>
    );
  }
  if (name === 'card') {
    return (
      <svg {...common}>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

const deviceStroke = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function DeviceIcon({ name }) {
  if (name === 'tablet') {
    return (
      <svg {...deviceStroke}>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M11 18h2" />
      </svg>
    );
  }
  if (name === 'laptop') {
    return (
      <svg {...deviceStroke}>
        <rect x="4" y="5" width="16" height="11" rx="1.5" />
        <path d="M2 19h20" />
      </svg>
    );
  }
  if (name === 'console') {
    return (
      <svg {...deviceStroke}>
        <rect x="3" y="8" width="18" height="9" rx="3" />
        <path d="M8 12.5h3M9.5 11v3" />
        <circle cx="16" cy="11.5" r="0.7" fill="currentColor" />
        <circle cx="17.6" cy="13.4" r="0.7" fill="currentColor" />
      </svg>
    );
  }
  if (name === 'drone') {
    return (
      <svg {...deviceStroke}>
        <circle cx="6" cy="7" r="2.2" />
        <circle cx="18" cy="7" r="2.2" />
        <circle cx="6" cy="17" r="2.2" />
        <circle cx="18" cy="17" r="2.2" />
        <path d="M8 8.5 10.5 11M16 8.5 13.5 11M8 15.5 10.5 13M16 15.5 13.5 13" />
        <rect x="10" y="10.5" width="4" height="3" rx="0.8" />
      </svg>
    );
  }
  return (
    <svg {...deviceStroke}>
      <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
      <path d="M11 18.5h2" />
    </svg>
  );
}

export function PartIcon({ name }) {
  if (name === 'battery') {
    return (
      <svg {...deviceStroke}>
        <rect x="3" y="8" width="16" height="8" rx="1.6" />
        <path d="M19 10.5h2v3h-2" />
        <path d="M7 12h6" />
      </svg>
    );
  }
  if (name === 'camera') {
    return (
      <svg {...deviceStroke}>
        <path d="M4 8h3l1.4-2h7.2L17 8h3v11H4z" />
        <circle cx="12" cy="13.2" r="3.1" />
      </svg>
    );
  }
  if (name === 'shop') {
    return (
      <svg {...deviceStroke}>
        <path d="M4 10h16v9H4z" />
        <path d="M3 10 5 5h14l2 5" />
        <path d="M10 19v-5h4v5" />
      </svg>
    );
  }
  return (
    <svg {...deviceStroke}>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M9 7h6" />
    </svg>
  );
}

export function PillIcon({ name }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (name === 'star') {
    return (
      <svg {...common}>
        <path d="M12 3.5l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.8 7.2 18.4l.9-5.4L4.2 9.2l5.4-.8L12 3.5z" />
      </svg>
    );
  }
  if (name === 'badge') {
    return (
      <svg {...common}>
        <path d="M12 3l2.2 2.1 3-.4.8 2.9 2.6 1.6-1.6 2.6.4 3-2.9.8L12 21l-2.2-2.1-3 .4-.8-2.9L3.4 15l1.6-2.6-.4-3 2.9-.8L12 3z" />
        <path d="M9.2 12.2l1.8 1.8 3.8-3.8" />
      </svg>
    );
  }
  if (name === 'clock') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4.5l3 1.5" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M5 12.5l4.2 4.2L19 7" />
    </svg>
  );
}
