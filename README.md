Overview

This project is a responsive photography portfolio web application built with React. The goal of this project was to strengthen my understanding of React components, routing, and state management while creating a dynamic and visually appealing front-end experience. As a software developer, my purpose was to learn how to organize code into reusable components, manage user interaction with state, and apply styling for a clean, modern design.

This application runs locally using React’s built-in development server. To start the test server, open a terminal in the project folder and run the following command:

npm start


Once the server starts, open a web browser 


From there, the home page of the application will automatically appear.

The purpose of writing this software was to gain real experience developing a professional single-page web application (SPA). It allowed me to practice creating interactive pages that respond to user input, work with dynamic data, and implement routing between pages using React Router.

[Software Demo Video](https://www.youtube.com/watch?v=O4nspUHm-GQ)

Web Pages

This web application includes three main pages:

Home Page:
The home page introduces the photographer and includes a short description, a tagline, and a large hero image. It also contains two interactive buttons: one that navigates to the gallery page and another that takes the user to the contact page.

Gallery Page:
The gallery page dynamically displays photographs that are stored in a JavaScript data file. The user can filter images by category, such as nature, animals, or travel. Each photo is displayed as a card with a title and caption. When a user clicks “View,” a lightbox modal appears, showing a larger version of the image and its description.

Contact Page:
The contact page features a fully interactive form that allows visitors to submit their name, email, and message. The form includes validation for required fields and displays a thank-you message once the submission is successful. This form demonstrates user feedback and conditional rendering using React state.

Development Environment

This project was developed using Visual Studio Code as the primary editor. The development server runs through Node.js using the npm start command from React’s setup.

The main programming language used is JavaScript (ES6).
The framework used is React, along with the React Router Dom library for navigation and routing.
Styling was done using CSS with custom variables and responsive layouts.

Useful Websites

React Official Documentation

React Router Documentation

MDN Web Docs – JavaScript

W3Schools – CSS Reference

YouTube – React Tutorial for Beginners

Future Work

Add a real email service connection to the contact form using EmailJS or a backend API.

Add image upload functionality to allow adding new photos directly from the web interface.

Implement dark/light mode toggle for user customization.

Optimize image loading for faster performance on mobile devices.

Add animation transitions when changing between categories or opening the lightbox viewer.