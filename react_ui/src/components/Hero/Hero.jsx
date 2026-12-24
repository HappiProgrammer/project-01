
import { useEffect, useState } from "react";
import "./Hero.css";

import discoveriesImage from "../../assets/images/backgrounds/discoveries.jpg";
import dockImage from "../../assets/images/backgrounds/dock.jpg";
import downloadImage from "../../assets/images/backgrounds/download.jpg";

const backgrounds = [
  discoveriesImage,
  dockImage,
  downloadImage,
];

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((previousIndex) => previousIndex + 1);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const slides = [...backgrounds, backgrounds[0]];

  return (
    <section className="hero" aria-label="Featured background">
      <div
        className="hero__track"
        style={{
          transform: `translateX(-${currentIndex * 25}%)`,
        }}
      >
        {slides.map((image, index) => (
          <div className="hero__slide" key={index}>
            <img
              src={image}
              alt=""
              className="hero__image"
            />
          </div>
        ))}
      </div>

      <div className="hero__overlay" />
    </section>
  );
}

export default Hero;
