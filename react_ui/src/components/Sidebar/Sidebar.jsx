
import { useState } from "react";
import "./Sidebar.css";

const navigationItems = [
  { id: "profile", label: "Profile" },
  { id: "search", label: "Search" },
  { id: "games", label: "Games" },
  { id: "notifications", label: "Notifications" },
  { id: "settings", label: "Settings" },
];

function SidebarIcon({ name }) {
  const commonProps = {
    width: 25,
    height: 25,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "profile":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="7" r="3.5" />
          <path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2" />
        </svg>
      );

    case "search":
      return (
        <svg {...commonProps}>
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 5 5" />
        </svg>
      );

    case "games":
      return (
        <svg {...commonProps}>
          <path d="M6.5 8h11a4 4 0 0 1 3.8 5.2l-1.1 3.7a2.5 2.5 0 0 1-4.1 1.1l-2.2-2h-3.8l-2.2 2a2.5 2.5 0 0 1-4.1-1.1l-1.1-3.7A4 4 0 0 1 6.5 8Z" />
          <path d="M7 11v4M5 13h4" />
          <circle cx="16.5" cy="12" r=".8" fill="currentColor" />
          <circle cx="18.5" cy="14.5" r=".8" fill="currentColor" />
        </svg>
      );

    case "notifications":
      return (
        <svg {...commonProps}>
          <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" />
          <path d="M10 21h4" />
        </svg>
      );

    case "settings":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="3" />
          <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 1.9Z" />
        </svg>
      );

    default:
      return null;
  }
}

function Sidebar() {
  const [activeItem, setActiveItem] = useState("profile");

  return (
    <aside className="sidebar" aria-label="Main navigation">
      <nav className="sidebar__navigation">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar__item ${
              activeItem === item.id ? "sidebar__item--active" : ""
            }`}
            onClick={() => setActiveItem(item.id)}
            aria-label={item.label}
            aria-pressed={activeItem === item.id}
          >
            <span className="sidebar__icon">
              <SidebarIcon name={item.id} />
            </span>

            <span className="sidebar__label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
