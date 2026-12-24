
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

const TRANSITION_DURATION = 1200;
const SLIDE_INTERVAL = 4000;

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((previousIndex) => previousIndex + 1);
    }, SLIDE_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (currentIndex !== backgrounds.length) return;

    const resetTimer = setTimeout(() => {
      setTransitionEnabled(false);
      setCurrentIndex(0);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
        });
      });
    }, TRANSITION_DURATION);

    return () => clearTimeout(resetTimer);
  }, [currentIndex]);

  const slides = [...backgrounds, backgrounds[0]];

  return (
    <section className="hero" aria-label="Featured background">
      <div
        className={`hero__track ${
          transitionEnabled ? "" : "hero__track--no-transition"
        }`}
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
