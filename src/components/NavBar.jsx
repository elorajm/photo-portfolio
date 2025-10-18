// NavBar.jsx
// This is my website’s top navigation bar.
// It shows the site name (brand) on the left and links to different pages on the right.

import React from "react";
import { NavLink } from "react-router-dom"; // NavLink automatically adds an “active” class to the current page link

export default function NavBar() {
  return (
    // The nav element holds all of my navigation links
    <nav className="nav container">
      {/*  My site’s brand or title — I can change this to my name or logo */}
      <div className="brand">Elora • PhotoLab</div>

      {/*  Navigation links to move between pages */}
      <div>
        {/* The “isActive” check adds the 'active' class when that page is showing */}
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          Home
        </NavLink>

        <NavLink
          to="/gallery"
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          Gallery
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          Contact
        </NavLink>
      </div>
    </nav>
  );
}
