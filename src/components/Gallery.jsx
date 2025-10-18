// Gallery.jsx
// This is my Gallery page. It shows all my photos and lets users filter them by category.
// Clicking a photo opens a larger version inside a modal window (lightbox).

import React, { useMemo, useState } from "react";
import { CATEGORIES, IMAGES } from "../data/images"; // import my image data from data/images.js
import ImageCard from "./ImageCard"; // each photo card component
import LightboxModal from "./LightboxModal"; // the pop-up viewer when a photo is clicked

export default function Gallery() {
  // "active" keeps track of which category is selected (e.g., nature, animals, etc.)
  const [active, setActive] = useState("all");

  // "openItem" stores which image is currently open in the modal (null means none are open)
  const [openItem, setOpenItem] = useState(null);

  //  useMemo prevents unnecessary re-filtering of images when not needed
  const items = useMemo(() => {
    if (active === "all") return IMAGES; // show all photos
    return IMAGES.filter((i) => i.category === active); // show only selected category
  }, [active]);

  return (
    <section className="container">
      {/*  Page title */}
      <h2>Gallery</h2>
      <p className="caption">
        Filter by category and click a photo to view it larger.{" "}
        {/* Interactive part of this app */}
      </p>

      {/*  Filter buttons for each category */}
      <div className="filters" role="tablist" aria-label="Categories">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`filter ${active === c ? "active" : ""}`}
            onClick={() => setActive(c)} // when clicked, update selected category
            role="tab"
            aria-selected={active === c}
          >
            {c}
          </button>
        ))}
      </div>

      {/*  Grid of photo cards */}
      <div className="grid">
        {items.map((item) => (
          <ImageCard key={item.src} item={item} onOpen={setOpenItem} />
        ))}
      </div>

      {/*  Lightbox modal appears when a photo is clicked */}
      <LightboxModal item={openItem} onClose={() => setOpenItem(null)} />
    </section>
  );
}
