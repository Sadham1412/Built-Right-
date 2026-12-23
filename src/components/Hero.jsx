
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import "./Hero.css";

function Hero() {
  const slides = [
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
  ];
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="hero" id="home">
      <div className="hero-slides" aria-hidden="true">
        {slides.map((slide, index) => (
          <div
            key={slide}
            className={`hero-slide${index === activeSlide ? " active" : ""}`}
            style={{ backgroundImage: `url("${slide}")` }}
          />
        ))}
      </div>

      <div className="hero-content">

        <span className="hero-subtitle">
          WE BUILD YOUR VISION
        </span>

        <h1>
          Building Structures.
          <br />
          <span>Building Trust.</span>
        </h1>

        <p>
          Delivering exceptional construction solutions
          <br />
          with quality, safety and integrity at every step.
        </p>

        <div className="hero-buttons">

          <button
            type="button"
            className="primary-btn"
            onClick={() => {
              window.location.hash = "services";
            }}
          >
            Our Services
            <ArrowRight size={17} />
          </button>

          <button
            type="button"
            className="secondary-btn"
            onClick={() => {
              window.location.hash = "projects";
            }}
          >
            View Projects
            <ArrowRight size={17} />
          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;
