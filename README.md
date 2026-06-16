<div align="center">

# 🚀 Mohit Saxena — Developer Portfolio

### *Senior Software Engineer L1 @ Gemini Solutions*

[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055ff?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS Modules](https://img.shields.io/badge/CSS_Modules-✓-1572b6?style=for-the-badge&logo=css3&logoColor=white)](https://github.com/css-modules/css-modules)

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Portfolio-6c63ff?style=for-the-badge)](https://github.com/mohitsaxena2981)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mohit_Saxena-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mohit-saxena-b0a91b226/)
[![GitHub](https://img.shields.io/badge/GitHub-mohitsaxena2981-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mohitsaxena2981)

<br/>

> **A modern, premium, fully responsive developer portfolio** built with React 18, Vite, and Framer Motion.  
> Designed to impress recruiters and reflect real-world frontend engineering expertise.

<br/>

![Portfolio Preview](https://img.shields.io/badge/Build-Passing-22c55e?style=flat-square&logo=vite) ![MIT License](https://img.shields.io/badge/License-MIT-6c63ff?style=flat-square) ![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-00d4aa?style=flat-square)

</div>

---

## ✨ Features

| Feature | Details |
|---|---|
| 🌙 **Dark / Light Mode** | Persists across sessions via `localStorage` |
| ⚡ **Framer Motion Animations** | Scroll-reveal, stagger, spring, exit transitions |
| ⌨️ **Custom Typewriter** | Zero-dependency hook replacing `typed.js` |
| 📱 **Fully Responsive** | Mobile, tablet, desktop — all breakpoints covered |
| 🎨 **CSS Modules** | Scoped, collision-free styles per component |
| 🔍 **SEO Optimised** | Meta tags, OG tags, semantic HTML5 |
| ♿ **Accessible** | ARIA labels, keyboard navigation, `sr-only` utilities |
| 🗂️ **Filter Projects** | Category filter tabs with animated indicator |
| 📄 **Resume Download** | Direct PDF download from hero & about section |
| 🔝 **Scroll To Top** | Animated FAB button with enter/exit transitions |

---

## 🛠️ Tech Stack

### Core
- **[React 18](https://react.dev)** — Component-driven UI
- **[Vite 8](https://vitejs.dev)** — Lightning-fast dev server & build tool
- **[Framer Motion 11](https://www.framer.com/motion/)** — Production-grade animations

### Styling
- **CSS Modules** — Scoped component styles, zero global pollution
- **CSS Custom Properties** — Full dark/light theme via `[data-theme]`
- **Google Fonts** — Space Grotesk (headings) + Inter (body)

### Icons & Assets
- **[React Icons](https://react-icons.github.io/react-icons/)** — `react-icons/fi` + `react-icons/si`
- Custom SVG favicon

### No Dependencies For
- Typewriter effect (custom hook `useTypingEffect`)
- Scroll reveal (custom hook `useScrollReveal` via `IntersectionObserver`)
- Active nav highlight (native `IntersectionObserver`)

---

## 📂 Project Structure

```
mohit-portfolio-react/
├── public/
│   ├── mohit-pic.jpg              # Profile photo
│   ├── Mohit_Saxena_Resume.pdf    # Downloadable resume
│   └── hackerrank-icon.png        # HackerRank cert icon
│
├── src/
│   ├── context/
│   │   └── ThemeContext.jsx       # Dark/light mode provider
│   │
│   ├── data/
│   │   └── portfolioData.js       # ✏️ All content lives here
│   │
│   ├── hooks/
│   │   ├── useTypingEffect.js     # Custom typewriter hook
│   │   └── useScrollReveal.js     # IntersectionObserver hook
│   │
│   ├── components/
│   │   ├── Navbar/                # Glassmorphism navbar + mobile menu
│   │   ├── Hero/                  # Animated hero + floating badges
│   │   ├── About/                 # Profile photo + info + stats
│   │   ├── Skills/                # Tech icon card grid
│   │   ├── Projects/              # Filterable project cards
│   │   ├── Experience/            # Two-section timeline (work + education)
│   │   ├── Certifications/        # IBM + HackerRank cert cards
│   │   ├── Contact/               # Contact info + mailto form
│   │   ├── Footer/                # Social + coding profiles
│   │   └── shared/
│   │       ├── SectionTitle.jsx   # Reusable animated heading
│   │       └── ScrollToTop.jsx    # Animated FAB
│   │
│   ├── styles/
│   │   └── global.css             # Design tokens + CSS variables
│   │
│   ├── App.jsx                    # Root layout
│   └── main.jsx                   # React entry point
│
├── index.html                     # SEO meta tags
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `>=18`
- **npm** `>=9`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/mohitsaxena2981/mohit-portfolio-react.git

# 2. Navigate into the project
cd mohit-portfolio-react

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### Build for Production

```bash
npm run build
```

Output is generated in `dist/` — ready to deploy on **Netlify**, **Vercel**, or **GitHub Pages**.

---

## ✏️ Personalisation Guide

All content is centralised in a **single file** — no need to touch any component:

```
src/data/portfolioData.js
```

| Export | What to edit |
|---|---|
| `personalInfo` | Name, bio, role, email, tagline, stats |
| `socialLinks` | GitHub, LinkedIn, LeetCode, HackerRank, etc. |
| `skills` | Frontend, tools & language skill cards |
| `projects` | Title, description, tech stack, live/GitHub URLs |
| `experience` | Work history + education timeline entries |
| `certifications` | Cert title, issuer, date, verification URL |
| `navLinks` | Navigation items and anchor targets |

### Updating your profile photo

Replace `public/mohit-pic.jpg` with your own image (keep the same filename, or update the `src` in `Hero.jsx` and `About.jsx`).

### Updating your resume

Replace `public/Mohit_Saxena_Resume.pdf` with your latest resume PDF.

---

## 🎨 Design System

The portfolio uses a **CSS variable-based design system** defined in `src/styles/global.css`:

```css
/* Dark mode (default) */
--accent-primary:   #6c63ff;   /* Indigo-purple */
--accent-secondary: #00d4aa;   /* Electric teal */
--bg-primary:       #0a0a0f;
--bg-surface:       #111827;
--bg-card:          #1e2533;
--text-primary:     #f0f4ff;
--text-muted:       #8892a4;
```

Toggle between **dark** and **light** using the sun/moon button in the navbar.  
Theme preference is saved to `localStorage` and restored on next visit.

---

## 📸 Portfolio Sections

| # | Section | Highlights |
|---|---|---|
| 1 | **Hero** | Animated gradient blobs, rotating photo ring, typewriter, floating tech badges |
| 2 | **About** | Two-column layout, info grid, animated stats, resume download |
| 3 | **Skills** | Grouped icon cards — Frontend, Tools, Languages |
| 4 | **Projects** | Filter by category, GitHub + live demo links, hover glow |
| 5 | **Experience** | Split timeline — Work (Gemini Solutions) + Education (GLA University) |
| 6 | **Certifications** | IBM Credly + HackerRank verified cert cards |
| 7 | **Contact** | Info panel + mailto contact form |
| 8 | **Footer** | Coding profiles + social links |

---

## 🏗️ Build Output

```
dist/index.html             1.53 kB  │ gzip:   0.63 kB
dist/assets/index.css      28.92 kB  │ gzip:   6.03 kB
dist/assets/index.js      385.42 kB  │ gzip: 123.40 kB

✓ Built in 859ms
```

---

## 📜 Certifications Showcased

| Certificate | Issuer | Date |
|---|---|---|
| Cloud Computing & Virtualization Graduate | **IBM** (Credly) | Nov 2024 |
| React (Basic) | HackerRank | Apr 2024 |
| Python (Basic) | HackerRank | — |
| Problem Solving (Basic) | HackerRank | — |
| Java (Basic) | HackerRank | — |
| CSS | HackerRank | — |

---

## 🤝 Connect With Me

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mohit-saxena-b0a91b226/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mohitsaxena2981)
[![LeetCode](https://img.shields.io/badge/LeetCode-ffa116?style=for-the-badge&logo=leetcode&logoColor=black)](https://leetcode.com/Mohit_Saxena/)
[![HackerRank](https://img.shields.io/badge/HackerRank-00ea64?style=for-the-badge&logo=hackerrank&logoColor=black)](https://www.hackerrank.com/_201510011)
[![CodeChef](https://img.shields.io/badge/CodeChef-5b4638?style=for-the-badge&logo=codechef&logoColor=white)](https://www.codechef.com/users/mohitsaxena29)

📧 **mohitsaxena2981@gmail.com**

</div>

---

<div align="center">

Made with ❤️ and React by **[Mohit Saxena](https://www.linkedin.com/in/mohit-saxena-b0a91b226/)**

⭐ **Star this repo** if you found it helpful or inspiring!

</div>
