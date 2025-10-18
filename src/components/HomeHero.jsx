// HomeHero.jsx
// This is my Home page. It introduces me and shows my main photo ("hero" image) at the top.

import React from "react";
import { useNavigate } from "react-router-dom"; // lets me navigate between pages when a button is clicked

export default function HomeHero() {
  // Hook from React Router that allows me to change pages with buttons
  const navigate = useNavigate();

  return (
    // The main container for my hero section
    <section className="hero container">
      {/* 🧑‍🎨 Left side: my introduction and buttons */}
      <div className="hero-card">
        {/* My headline — short and memorable */}
        <h1>Capturing tiny stories in big light</h1>

        {/* My personalized introduction paragraph */}
        <p>
          Hi, I’m <strong>Elora Mathias</strong> — a photographer who loves
          capturing emotion and natural beauty through the lens. My portfolio
          highlights moments of connection in nature, travel, and wildlife. Each
          image tells a story of wonder and light.
        </p>

        {/* Call-to-action buttons */}
        <div className="cta-row">
          {/* When clicked, this takes me to the Gallery page */}
          <button className="btn btn-accent" onClick={() => navigate("/gallery")}>
            Explore Gallery
          </button>

          {/* This button goes to my Contact page */}
          <button className="btn" onClick={() => navigate("/contact")}>
            Work Together
          </button>
        </div>
      </div>

      {/*  Right side: my hero image */}
      <div className="hero-image-frame">
        {/* This shows my image called eyes.jpg from the animals folder */}
        <img
          src="/images/animals/eyes.jpg"
          alt="Close-up animal eyes captured by Elora Mathias"
          className="hero-image"
        />
      </div>
    </section>
  );
}
