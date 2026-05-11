# Porveeran Desingu — Portfolio

A modern, high-performance personal portfolio built with **React 18**.

## ✨ Features

- **Custom animated cursor** with lag effect
- **Smooth page animations** with CSS keyframes & staggered reveals
- **Interactive sections**: Skills (tabbed), Projects (filtered), Experience (tabbed)
- **Responsive** — mobile-first, works on all screen sizes
- **Dark aesthetic** with a bold orange/teal accent palette
- **Contact form** with simulated submission flow
- **Performance-first** — lightweight, no heavy animation libraries

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 16
- npm or yarn

### Install & Run

```bash
# Install dependencies
npm install

# Start dev server
npm start

# Build for production
npm run build
```

The app will open at [http://localhost:3000](http://localhost:3000).

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js / .css      — Fixed navigation bar
│   ├── Hero.js / .css        — Landing section with name & CTA
│   ├── About.js / .css       — Bio, facts, social links
│   ├── Skills.js / .css      — Tabbed skill bars
│   ├── Projects.js / .css    — Filterable project cards
│   ├── Experience.js / .css  — Work history timeline
│   ├── Contact.js / .css     — Contact form
│   ├── Footer.js / .css      — Footer with links
│   └── Cursor.js / .css      — Custom mouse cursor
├── App.js / .css             — Root component & shared utilities
├── index.js                  — Entry point
└── index.css                 — Global reset & CSS variables
```

## 🎨 Design Tokens (CSS Variables)

| Variable       | Value       | Usage                  |
|----------------|-------------|------------------------|
| `--bg`         | `#060608`   | Main background        |
| `--accent`     | `#ff5c3a`   | Primary accent (orange)|
| `--teal`       | `#3af0c8`   | Secondary accent       |
| `--font-display`| Syne       | Headings & UI          |
| `--font-mono`  | DM Mono     | Labels, tags, code     |

## 🛠️ Customisation

1. **Personal info** — Edit name, bio, links in `About.js`
2. **Projects** — Update the `projects` array in `Projects.js`
3. **Experience** — Update the `jobs` array in `Experience.js`
4. **Skills** — Update the `categories` array in `Skills.js`
5. **Colors** — Change CSS variables in `index.css`

## 📦 Deployment

```bash
npm run build
```

Deploy the `build/` folder to **Vercel**, **Netlify**, or any static host.

---

Built with ❤️ by Porveeran Desingu
