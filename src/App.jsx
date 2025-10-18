// App.jsx
// This is the main structure of my website.
// It controls what appears on the screen based on which page the user visits.

import React from "react";
import { Routes, Route } from "react-router-dom"; // lets me switch between pages (routes)
import NavBar from "./components/NavBar"; // my navigation bar (top menu)
import HomeHero from "./components/HomeHero"; // the Home page content
import Gallery from "./components/Gallery"; // the Gallery page content
import ContactForm from "./components/ContactForm"; // my stretch challenge page (Contact form)

export default function App() {
  return (
    // I wrapped everything inside one big container for the whole app
    <div className="app-shell">
      {/* My navigation bar will appear on every page */}
      <NavBar />

      {/* Main area where pages (Home, Gallery, Contact) will show */}
      <main className="container">
        {/* The Routes section decides what to show depending on the URL */}
        <Routes>
          {/* The default route "/" shows the Home page */}
          <Route path="/" element={<HomeHero />} />

          {/* /gallery shows the photo gallery page */}
          <Route path="/gallery" element={<Gallery />} />

          {/* /contact shows the Contact form (stretch challenge) */}
          <Route path="/contact" element={<ContactForm />} />
        </Routes>
      </main>

      {/* Footer appears at the bottom of every page */}
      <footer className="footer">
        <p>
          {/* I used JavaScript here to automatically show the current year */}
          © {new Date().getFullYear()} Elora Mathias — React Photography Portfolio
        </p>
      </footer>
    </div>
  );
}
