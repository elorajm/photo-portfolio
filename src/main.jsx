// main.jsx
// This is the entry point of my React app.
// It connects everything together and tells React what to show on the web page.

import React from "react"; // import React (needed for JSX)
import { createRoot } from "react-dom/client"; // lets me connect my app to the HTML <div id="root">
import { BrowserRouter } from "react-router-dom"; // allows me to use multiple pages (Home, Gallery, Contact)
import App from "./App"; // my main component (App.jsx)
import "./styles.css"; // my custom styles file

// Create a "root" connection to the <div id="root"> in index.html
const root = createRoot(document.getElementById("root"));

// Tell React to render (display) my App component inside that root div
root.render(
  // StrictMode helps catch small coding mistakes during development
  <React.StrictMode>
    {/* BrowserRouter lets me move between different pages using URLs */}
    <BrowserRouter>
      {/* App contains my full website layout and routes */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
