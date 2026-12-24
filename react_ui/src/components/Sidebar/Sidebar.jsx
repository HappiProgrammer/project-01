
import { useState } from "react";
import "./Sidebar.css";

const navigationItems = [
  { id: "profile", label: "Profile", symbol: "◉" },
  { id: "search", label: "Search", symbol: "⌕" },
  { id: "games", label: "Games", symbol: "▣" },
  { id: "notifications", label: "Notifications", symbol: "♧" },
  { id: "settings", label: "Settings", symbol: "⚙" },
  { id: "input", label: "Input", symbol: "▤" },
];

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
            aria-current={activeItem === item.id ? "page" : undefined}
            aria-label={item.label}
          >
            <span className="sidebar__icon" aria-hidden="true">
              {item.symbol}
            </span>

            <span className="sidebar__label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
