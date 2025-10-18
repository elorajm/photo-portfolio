// ContactForm.jsx
// This is my stretch challenge component.
// It lets users fill out their name, email, and a short message.
// I added validation so they can't submit empty fields or invalid emails.

import React, { useState } from "react";

export default function ContactForm() {
  // Form data: name, email, and message (all stored in one object)
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // Validation errors will be stored here
  const [errors, setErrors] = useState({});

  // If the form was successfully "sent", this becomes true
  const [sent, setSent] = useState(false);

  //  Function to check if user filled everything correctly
  function validate() {
    const newErrors = {};

    // Check name
    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    // Simple email validation (checks for the @ and a dot)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }


    // Make sure message isn't too short
    if (form.message.trim().length < 10) {
      newErrors.message = "Message should be at least 10 characters long.";
    }

    // Save errors (if any) and return true/false
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  //  Function that runs when the user clicks "Send"
  async function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    if (!validate()) return; // if validation fails, don't continue

    // Pretend to send the form (this is where a real API call would go)
    await new Promise((resolve) => setTimeout(resolve, 600)); // fake delay
    setSent(true); // show the success message
  }

  //  If the form was sent successfully, show a thank-you message
  if (sent) {
    return (
      <section className="container">
        <h2>Thanks!</h2>
        <p className="caption">
          Your message has been sent (demo). I’ll reply soon. 😊
        </p>
      </section>
    );
  }

  //  Otherwise, show the actual contact form
  return (
    <section className="container">
      <h2>Contact</h2>
      <form className="form" onSubmit={handleSubmit} noValidate>
        {/*  Name Field */}
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            className="input"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        {/*  Email Field */}
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="input"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        {/*  Message Field */}
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            className="textarea"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Tell me about your project or shoot idea…"
          />
          {errors.message && <span className="error">{errors.message}</span>}
        </div>

        {/*  Submit Button */}
        <button className="btn btn-accent" type="submit">
          Send
        </button>
      </form>
    </section>
  );
}
