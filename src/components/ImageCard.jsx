// ImageCard.jsx
// Each photo in my gallery uses this component.
// It displays one image card with its thumbnail, title, and caption.
// When clicked, it tells the Gallery which photo to open in a larger lightbox.

import React from "react";

export default function ImageCard({ item, onOpen }) {
  return (
    // The 'article' element makes each card more accessible for screen readers
    <article className="card" aria-label={`Photo titled ${item.title}`}>
      {/*  The image thumbnail */}
      <img 
        src={item.src} 
        alt={item.title} 
        loading="lazy" // 'lazy' makes the page faster by only loading images when visible
      />

      {/*  The photo’s title and caption */}
      <div className="meta">
        <div className="title">{item.title}</div>
        <div className="caption">{item.caption}</div>
      </div>

      {/*  A simple button to view the image in the lightbox modal */}
      <button 
        onClick={() => onOpen(item)} // When clicked, pass this image back to the Gallery
        aria-label={`Open ${item.title} in viewer`}
      >
        View
      </button>
    </article>
  );
}
