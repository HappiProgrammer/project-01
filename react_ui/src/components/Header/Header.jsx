import './Header.css';

function Header({
    backgroundImage,
    time = "12:07",
    wifiConnected = true,
}) {
    return (
        <header
          className="tv-header"
          style={{
            backgroundImage: `url(${backgroundImage})`
          }}
        >
          <div className="tv-status">
            <span
              className={`wifi-icon ${wifiConnected ? "connected" : "diconnected"}`}
              aria-label={wifiConnected ? "Wi-Fi connected" : "Wi-Fi disconnected"}
            >
              {wifiConnected ? "🛜" : "x"}
            </span>

            <span className="tv-time">{time}</span>
          </div>
        </header>
    );
}

export default Header;