// LightboxModal.jsx
// This is the pop-up window (modal) that shows a larger version of a photo.
// It appears when someone clicks "View" on a photo card in the gallery.

import React, { useEffect } from "react";

export default function LightboxModal({ item, onClose }) {
  // This effect listens for the Escape key — it closes the modal when pressed.
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") {
        onClose(); // call the onClose function from Gallery.jsx
      }
    }

    // add the key listener when modal opens
    window.addEventListener("keydown", handleKey);

    // remove listener when modal closes (cleanup)
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // If no image is open, don't show anything
  if (!item) return null;

  return (
    //  The dark background that fills the screen
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose} // clicking outside the modal closes it
    >
      {/* The actual modal window */}
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()} // stop click from closing modal if user clicks inside it
      >
        {/* The main image */}
        <img src={item.src} alt={item.title} />

        {/* Bar at the bottom with the photo info and close button */}
        <div className="bar">
          <div className="info">
            <strong>{item.title}</strong> — {item.caption}
          </div>
          <button
            className="close"
            onClick={onClose}
            aria-label="Close viewer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
