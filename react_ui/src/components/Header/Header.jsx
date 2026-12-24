
import { useEffect, useState } from "react";
import "./Header.css";

function WifiIcon({ connected }) {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {connected ? (
        <>
          <path d="M5 12.55a11 11 0 0 1 14.08 0" />
          <path d="M1.42 9a16 16 0 0 1 21.16 0" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <circle cx="12" cy="20" r="1" />
        </>
      ) : (
        <>
          <path d="M1 1l22 22" />
          <path d="M5 12.55a11 11 0 0 1 5.17-2.34" />
          <path d="M19 12.55a11 11 0 0 0-2.5-1.7" />
          <path d="M8.53 16.11a6 6 0 0 1 3.47-1" />
        </>
      )}
    </svg>
  );
}

function Header({
  backgroundImage = "/images/tv-background.jpg",
  wifiConnected = true,
}) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formattedTime = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(currentTime);

  return (
    <header
      className="tv-header"
      style={{
        backgroundImage: `url("${backgroundImage}")`,
      }}
    >
      <div className="tv-header__status">
        <WifiIcon connected={wifiConnected} />

        <span className="tv-header__time">
          {formattedTime}
        </span>
      </div>
    </header>
  );
}

export default Header;
