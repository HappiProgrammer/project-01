
import { useEffect, useState } from "react";
import "./Hero.css";

import discoveriesImage from "../../assets/images/backgrounds/discoveries.jpg";
import dockImage from "../../assets/images/backgrounds/dock.jpg";
import downloadImage from "../../assets/images/backgrounds/download.jpg";

const backgroundImages = [
  discoveriesImage,
  dockImage,
  downloadImage,
];

function Hero() {
  const [activeBackground, setActiveBackground] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBackground((current) => 
        (current + 1) % backgroundImages.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" aria-label="Featured background">
      {backgroundImages.map((image, index) => (
        <div
          key={image}
          className={`hero__background ${
            activeBackground === index ? "hero__background--active" : ""
          }`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}

      <div className="hero__overlay"></div>
    </section>
  );
}

export default Hero;
