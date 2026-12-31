# PERIPHELION

Periphelion is an interactive 3D space exploration experience built around one idea: exploring the solar system should feel like a journey, not reading through a webpage.

The project takes you from the Sun through all eight planets, combining 3D environments, custom shaders, animated camera movements and scroll-driven storytelling.

Rather than relying on traditional navigation and static content, the experience uses movement and interaction to guide you through space.

## Preview

<img width="1768" height="937" alt="image" src="https://github.com/user-attachments/assets/21dd6199-d6f0-4a15-a1d2-eb15f423bf48" />


## What's inside

**The Journey**

- A continuous 3D journey from the Sun to Neptune.
- All eight planets represented in a custom 3D environment.
- Procedurally generated planetary surfaces using GLSL shaders.
- Individual planetary atmospheres and lighting effects.
- An asteroid belt and surrounding starfield.
- Camera movement controlled by scroll progress.
- Individual planet exploration with close-up views.

**Missions**

A dedicated page featuring notable space exploration missions, including Voyager 1, Cassini, New Horizons, Perseverance, James Webb and Europa Clipper.

**Observatory**

An interactive planetary weight calculator that lets you select a planet and see how your weight would differ under its gravitational conditions.

It also displays the time sunlight takes to reach the selected planet.

## Interactions & Animation

- Smooth scrolling powered by Lenis.
- Scroll-driven animation timelines using GSAP and ScrollTrigger.
- Cinematic camera transitions.
- Interactive planetary selection.
- Custom cursor movement.
- Magnetic button interactions.
- Procedurally generated ambient audio using the Web Audio API.
- Keyboard support for exiting planetary exploration.

## Built with

| Technology | Purpose |
|---|---|
| Next.js 14 | Application framework |
| React | Interface and components |
| Three.js | 3D rendering |
| React Three Fiber | React-based 3D scenes |
| GLSL | Custom planetary shaders |
| GSAP | Animation and scroll choreography |
| Lenis | Smooth scrolling |

## Running locally

You'll need Node.js and npm installed.

Clone the repository:

```bash
git clone https://github.com/rjzxui/periphelion.git
cd periphelion
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

For a production build:

```bash
npm run build
npm start
```

## Project Structure

```text
perihelion/
-  app/
│    - missions/
│   │ ─ page.js
│   | ─ observatory/
│   │ - page.js
│   ├ -  globals.css
│   ├ - layout.js
│   | - page.js
| ─ components/
│   | -  Nav.js
│   | -  Scene.js
| ─ lib/
│   | - planets.js
│   | -  store.js
| -  package.json
| - README.md
```

## AI Disclosure

AI tools were used during parts of the development process, mainly as supporting tools for specific tasks rather than as a replacement for building the project.

Some of the ways AI was used:

- **3D asset research:** AI was used to help find and identify three 3D models that could be useful for the project.
- **Model creation:** AI tools were used to create a few 3D models for use in the experience.
- **Asset optimization:** Some generated or sourced models were too large for practical use. They had to be rebuilt and reworked to reduce their size and make them more suitable for the website.

AI was not used to generate the entire website or produce the complete project as a single output. It was used selectively for particular tasks, especially around 3D asset discovery and creation.

The website itself involved working with the application structure, React components, 3D rendering, shader implementation, animation systems, interactions and integration of the different parts into one experience.

The use of AI was limited to assisting with specific parts of the workflow. It was not intended to replace the actual development process.

---

**Periphelion**  
*Explore beyond the ordinary.*
