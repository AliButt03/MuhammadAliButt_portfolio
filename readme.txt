* Personal Portfolio Website
 Overview

This project is a responsive, multi-page personal portfolio website built using HTML, CSS, and JavaScript. 
It showcases the my skills, projects, biography, and contact information in a structured and interactive layout. 
The design combines a modern neon-themed interface with an optional light mode, providing a clean, futuristic user experience.

🏗️ Project Structure
├── index.html         # Homepage
├── about.html         # Biography and education
├── projects.html      # Project showcase
├── contact.html       # Contact form
├── alibutt.jpg        # Image Asset 
├── styles.css         # Main stylesheet
└── script.js          # Core JavaScript functionality

* HTML STRUCTURE

Each HTML page follows a consistent layout:

Header (<header>)

Displays the page title.
Includes optional widgets like the live clock and time-on-page tracker.
Contains a theme toggle button (on the homepage).

Navigation Bar (<nav>)

Contains links to all pages.
The active page link is highlighted automatically via JavaScript.

Main Content Section (<section>)

Varies by page:

Home: Introduction with image and description.
Projects: Table showcasing project details.
About: Biography, education, hobbies, and embedded video.
Contact: Form with validation.

Footer (<footer>)

Social links and copyright.

* STYLING (styles.css)

The website’s design is powered by a custom CSS theme system using CSS variables.

Key Style Features

Custom Color Variables:
Defined under :root for the dark theme, and overridden for the .light-theme mode.

Animated Neon Gradient Background:
A smooth, single-layer dark-to-deep-blue gradient (--bg-grad) creates a futuristic TRON-style backdrop that subtly shifts and animates across the screen.
The animation is performance-friendly, seamless, and fully compatible with both dark and light themes—adding depth without visible lines or layout issues.

Responsive Layout:
The .intro-grid section switches from a side-by-side layout to a stacked view on smaller screens.

Typography:
Uses the Orbitron font from Google Fonts for a bold, tech-inspired appearance.

Interactive Elements:

Navigation links: Glow on hover with a neon effect.
Buttons: Smooth hover animation and glowing shadows.
Cards & Panels: Rounded corners, glowing edges, and soft light reflections.

Contact Form Styling:

Clean input fields with soft neon borders.
Error messages styled in red.
A primary button with hover lift and glow.

Light Theme Support:
A complete inverted color palette ensures readability while maintaining a cohesive aesthetic with the animated background.

* JAVASCRIPT FUNCTIONALITY (script.js)

The JavaScript file adds interactivity and dynamic behavior across pages.

1. Navigation Highlight

Detects the current page using location.pathname and automatically applies an active class to the corresponding navigation link.

2. Live Clock & Time-on-Page Tracker

Displays real-time clock (🕒 HH:MM:SS) in the header.
Tracks how long the user has been on the page (⏱ minutes:seconds).

3. Theme Toggle (Dark/Light)

A toggle button on the homepage allows switching between dark and light themes.
The chosen mode is stored in localStorage so it persists across visits.

4. Contact Form Validation

Performs client-side validation before form submission:
Ensures name and message length requirements.
Validates email format using a regex pattern.
Displays custom error messages below invalid fields.
If valid, shows a success alert and resets the form (demo purpose).

* TECHNOLOGIES USED

Category	            Technologies
Frontend	        HTML5, CSS3, JavaScript (ES6)
Design	            Responsive layout, Flexbox, CSS Variables
Fonts & Icons	    Google Fonts (Orbitron), Emojis
Media	            Images (alibutt.jpg), Video (intro.mp4)
Version Control	    Git & GitHub
Hosting 	        Vercel

* Key Features Summary

 Dark / Light theme switcher with local storage memory.

 Live digital clock and session timer.

 Dynamic navigation highlighting for current page.

 Client-side form validation with custom error messages.

 Fully responsive layout for all screen sizes.

 Modern neon aesthetic with smooth gradients and glowing effects.