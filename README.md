# Abimanyu Erwantama — Personal Portfolio V2.0

Production-quality bilingual (**English** / **Bahasa Indonesia**) personal portfolio website for **Abimanyu Erwantama (`@abeexe`)** — Automation Engineering student at **Politeknik Negeri Madiun**, originally from **Ponorogo, East Java, Indonesia**.

---

## Project Structure

```text
my portofolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── profile.webp                  # Integrated personal Hero portrait
    │   └── projects/
    │       ├── smart-charger.jpg         # Project 01 thumbnail
    │       ├── smart-watering.jpg        # Project 02 thumbnail
    │       ├── rs485-project.jpg         # Project 03 thumbnail
    │       ├── hand-bionics.jpg          # Project 04 thumbnail
    │       ├── vending-machine.jpg       # Project 05 thumbnail
    │       └── automatic-trolley.jpg     # Project 06 thumbnail
    ├── logos/
    │   ├── applications/                 # Local SVG logos (Haiwell, CX-One, E-TAP, Proteus, PSIM)
    │   └── ai-tools/                     # Local SVG logos (Antigravity, Midjourney, GPAI)
    ├── documents/
    │   └── cv.pdf                        # Place your CV PDF here
    └── sounds/                           # Optional (auto-falls back to Web Audio API)
        ├── hover.mp3
        └── click.mp3
```

---

## Key Features Implemented

- **Bilingual Switch (`EN / ID`)**: Instant client-side switching across navigation labels, section titles, biographies, `I DO.` categories, `MY BEST TEAM.` tooltips, `WHAT I DO.` domains, `SELECTED WORK.` cards & modal details, timeline items, and toast notifications.
- **Dark / Light Theme Toggle**: `#0A0A0A` + `#B7FF5A` (Dark) and `#F5F5F2` + `#607D35` (Light) with smooth CSS variable transitions.
- **Hero Section**: Integrated `assets/images/profile.webp`, oversized continuous background marquee (`ABIMANYU ERWANTAMA`), GSAP entrance choreography, `Explore My Work`, `Download CV`, and social links.
- **`I DO.` Application Logo Gallery**: Categorized software grid with verified CDN/local logos, fallback monograms, and desktop hover + mobile tap tooltips.
- **`MY BEST TEAM.` AI Logo Gallery**: Minimalist logo-only showcase for Claude AI, Antigravity, Midjourney, ChatGPT, DeepSeek, Qwen, GPAI, and Gemini.
- **`WHAT I DO.`**: All 9 core engineering areas in a balanced 3×3 grid.
- **`SELECTED WORK.`**: 6 engineering projects with interactive bilingual detail modal (`Overview`, `Objectives`, `System Architecture`, `Hardware`, `Software`, `My Contribution`, `Project Documentation`, `Gallery`).
- **Contact & Footer**: Direct email (`abiroots22@gmail.com`), **Contact via Email**, **Copy Email** button, LinkedIn, GitHub, Instagram, and TikTok links.
- **Desktop Custom Cursor & Optional UI Sound Effects** (Sound OFF by default).

---

## Remaining Optional Assets & `[TODO]` Items

1. **Project Thumbnails (`assets/images/projects/*.jpg`)**: Add project photos matching the filenames above (SVG technical schematics display cleanly until photos are added).
2. **CV PDF (`assets/documents/cv.pdf`)**: Add your CV file so the **Download CV** button downloads it directly.
3. **Timeline & Project `[TODO]` fields**: Update active years/periods and details for **Project 05 (Vending Machine)** and **Project 06 (Automatic Trolley)** in `script.js`.

---

## Running Locally in VS Code (Live Server)

1. Open `d:\semester 5\vscode\my portofolio` in **Visual Studio Code**.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`).
3. Right-click `index.html` and choose **Open with Live Server**.
