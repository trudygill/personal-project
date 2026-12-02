# Trudy Gill — Personal Website

A personal portfolio website for **Trudy Gill**, a Design Strategist and Information Technology student from Grenada, showcasing design work, skills, a featured designer video, interactive JavaScript enhancements, and a contact link.

## Summary of JavaScript Enhancements

- **Real-Time Clock & Date Display:** Displays the current weekday, date, and ticking time in a bold monospace font, updating every second.
- **Dark / Light Mode Toggle:** Switches the page between light and dark themes using a custom pill toggle in the navigation bar.
- **Portfolio Image Zoom:** Scales portfolio images smoothly when clicked, with responsive sizing and automatic reset when swiping the mobile carousel.
- **Bold Text Highlighter on Hover:** Highlights `<b>` and `<strong>` elements with a marker-style background when hovered over.
- **Mobile Hamburger Menu:** Collapses navigation links behind a toggle button on small screens and closes automatically after selecting a link.

## Implemented Features & How They Work

1. **Real-Time Clock & Date Display (`#time-greeting`):** Uses JavaScript's `Date` object and `setInterval` to refresh the current day, month, ordinal date, year, and live clock every second without reloading the page.
2. **Dark / Light Mode Toggle (`#theme-toggle`):** Listens for changes on the header switch to toggle a `.dark-mode` state across the site so visitors can switch themes easily.
3. **Portfolio Image Zoom (`.is-zoomed`):** Attaches click listeners to portfolio images so tapping or clicking a graphic zooms it in or out, while clearing zoom on carousel scroll on mobile screens.
4. **Bold Text Highlighter on Hover (`<b>`, `<strong>`):** Selects bold elements via `querySelectorAll` and applies a soft highlight background on `mouseover`, restoring default styling on `mouseout`.
5. **Mobile Hamburger Menu (`#menu-toggle`):** Opens and closes the navigation list on narrow screens and hides the menu when a user clicks a section link.

## Technologies Used

- **HTML5:** Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<figure>`, `<table>`) and accessible landmarks.
- **CSS3:** Flexbox, CSS Grid, CSS Scroll Snap, transitions, theme styles, and responsive media queries.
- **JavaScript:** DOM selection, event listeners, class toggling, and interval-based UI updates.
- **GitHub:** Version control, feature branching, Pull Requests, VS Code / browser editing, and GitHub Pages hosting.
- **Google Fonts:** `DM Sans` typography.

## Directory Structure

```text
.
├── index.html
├── style.css
├── README.md
├── images/
│   ├── trudy-new.jpg
│   ├── project-one.jpg
│   ├── project-two.png
│   ├── project-three.jpg
│   ├── project-four.jpg
│   ├── project-five.jpg
│   └── project-six.jpg
└── js/
    └── script.js
```
Viewing or Running the Website

The website is live on GitHub Pages. Open https://<your-username>.github.io/<repo-name>/ (or https://<your-username>.github.io/) in any browser on desktop, tablet, or phone to view it.
