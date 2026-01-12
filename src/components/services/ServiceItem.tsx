import "./ServiceItem.css";

type IconName = "wrench" | "shower" | "heater" | "leak";

function Icon({ name }: { name: IconName }) {
  const common = { width: 60, height: 60, viewBox: "0 0 64 64", fill: "none" };

  if (name === "wrench") {
    return (
      <svg {...common}>
        <path
          d="M39 12a14 14 0 0 0-9 24L14 52a4 4 0 0 0 6 6l16-16a14 14 0 0 0 24-9l-9 3-6-6 3-9A14 14 0 0 0 39 12Z"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "shower") {
    return (
      <svg {...common}>
        <path
          d="M18 28c0-9 7-16 16-16h6"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M40 12h10v10"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 28h26"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M30 38l-2 4M38 38l-2 4M46 38l-2 4M54 38l-2 4"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (name === "heater") {
    return (
      <svg {...common}>
        <rect
          x="20"
          y="10"
          width="24"
          height="44"
          rx="10"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle cx="32" cy="34" r="3" fill="currentColor" />
        <path
          d="M32 18v6"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // leak
  return (
    <svg {...common}>
      <path d="M14 18h36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M22 18v10c0 6 5 11 11 11s11-5 11-11V18"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M32 46s4 4 4 7a4 4 0 1 1-8 0c0-3 4-7 4-7Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ServiceItem({
  title,
  icon,
}: {
  title: string;
  icon: IconName;
}) {
  return (
    <div className="service">
      <div className="serviceIcon" aria-hidden="true">
        <Icon name={icon} />
      </div>
      <div className="serviceTitle">{title}</div>
    </div>
  );
}
