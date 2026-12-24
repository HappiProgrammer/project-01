import { useEffect, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";
import "./Header.css";

function Header({
    backgroundImage = "/images/tv-background.jpg",
    wifiConnected = true,
}) {
    const [currentTime, setCurrentTime] = useState(() => new Date());

    useEffect(() => {
        const timer = setInterval(() => { setCurrentTime(new Date());}, 1000);

        return () => clearInterval(timer);
    }, []);

    const formattedTime = new Int1.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(currentTime);

    const WifiIcon = wifiConnected ? Wifi : WifiOff;

    return (
        <header
          className="tv-header"
          style={{ backgroundImage: `url("${backgroundImage}")`}}
        >
          <div className="tv-header__status">
            <WifiIcon
              className="tv-header__wifi"
              size={19}
              strokeWidth={2}
              aria-label={wifiConnected ? "Connected" : "Disconnected"}
            />

            <span className="tv-header__time">
                {formattedTime}
            </span>
          </div>
        </header>
    );
}

export default Header;