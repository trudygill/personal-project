# Trudy Gill — Personal Website

A personal portfolio website for **Trudy Gill**, a Design Strategist and Information Technology student from Grenada, showcasing design work, skills, a featured designer video, and a contact link.

## Summary of Redesign
- **Layout & Hierarchy:** Centered content containers, improved section spacing, and clear action buttons (`View Portfolio` and `Work With Me`) alongside the hero introduction.
- **Portfolio Alignment:** Separated individual portfolio pieces into distinct `.project` cards with `align-items: start` so tall multi-asset graphics no longer stretch neighboring rows unevenly on tablets.
- **Mobile Experience:** Added a horizontal scroll-snap carousel and a mobile-only swipe prompt on small screens (`< 768px`), plus fluid `16 / 9` scaling for the embedded YouTube video.
- **Color & Visual Polish:** Introduced warm editorial accents alongside the cream and charcoal palette, plus custom workspace and geometric visuals.

## Technologies Used
- **HTML5:** Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`) and accessible navigation landmarks.
- **CSS3:** CSS variables, Flexbox, CSS Grid, CSS Scroll Snap, media queries, and responsive layout rules.
- **Google Fonts:** `DM Sans` typography.
- **Git & GitHub / VS Code / GitHub Pages:** Version control, feature branching, Pull Requests, browser/desktop editing (`github.dev` / VS Code), and live static hosting via GitHub Pages.

## Directory Structure
```text
.
├── index.html
├── style.css
├── README.md
└── images/
    ├── trudy-new.jpg
    ├── project-one.png
    ├── project-two.png
    ├── project-three.jpg
    ├── project-four.jpg
    ├── project-five.jpg
    ├── strategy-workspace.jpg
    └── brand-visual.jpg
```

## Viewing or Running the Website
The website is live on **GitHub Pages**. Open `https://<your-username>.github.io/<repo-name>/` (or `https://<your-username>.github.io/`) in any browser on desktop, tablet, or phone to view it.


## Responsive Design Approach

The site uses a responsive stylesheet with breakpoints for phones, tablets, and desktops:

- **Mobile (`< 768px`):** Stacks the hero elements, turns `.portfolio-grid` into a horizontal scroll-snap carousel with `85%` card widths and a swipe hint, and keeps buttons easy to tap.
- **Tablet (`>= 768px`):** Switches the hero to a side-by-side row, aligns the contact callout horizontally, and arranges portfolio items in a 2-column grid with `align-items: start` so cards stay balanced.
- **Desktop (`>= 1024px`):** Expands the portfolio grid to 3 columns and scales hero spacing and portrait sizing for wider screens.

## Image Source Credits

- **Personal Portrait & Portfolio Work (`trudy-new.jpg`, `project-one.png` – `project-five.jpg`):** Original photography and graphic/branding work by Trudy Gill.
- **Embedded Video:** *"How to Become a Fully Booked Designer"* by Typefool on YouTube.

## Reflection

Redesigning this website helped me turn a simple single-column page into a more structured and adaptable portfolio for Trudy Gill. One of my biggest visual improvements was fixing the portfolio layout: separating grouped artwork into individual cards and using `align-items: start` resolved uneven row heights on tablets, while adding a scroll-snap carousel gave phone visitors an intuitive way to browse pieces horizontally. Making the embedded YouTube video fluid, adding clearer calls to action, and introducing warmer accents also improved readability and visual interest.

Along the way, I ran into practical layout and workflow challenges. Balancing different image proportions in a grid required careful styling so tall graphics would not distort neighboring cards, and testing across mobile, tablet, and desktop widths was essential before committing changes. On the version control side, working in VS Code taught me how to create a dedicated branch instead of editing `main` directly, stage and commit clear messages, and push the branch up to GitHub. Opening a Pull Request allowed me to review my changes cleanly in one place before merging them into the main branch and publishing through GitHub Pages. Using branches and Pull Requests made experimenting with responsive layout tweaks much safer and kept my project history organized.
