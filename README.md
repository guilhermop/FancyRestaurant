[README.md](https://github.com/user-attachments/files/27721200/README.md)# Bella Italia 🍝

A restaurant website built with vanilla JavaScript and Webpack, featuring tabbed navigation and a dynamic DOM.

🌐 **[Live Preview](https://guilhermop.github.io/FancyRestaurant/)**

---

## About

Bella Italia is a single-page application for a fictional Italian restaurant. The site uses JavaScript modules to dynamically render content for each tab — no page reloads required.

## Features

- Dynamic DOM — all content is created and injected via JavaScript
- Tabbed navigation (Home, Menu, About)
- Hero image with gradient overlay
- Responsive layout with custom fonts via Google Fonts
- Built and bundled with Webpack

## Tech Stack

- Vanilla JavaScript (ES Modules)
- CSS3
- Webpack 5
- html-webpack-plugin
- style-loader / css-loader

## Project Structure

```
my-project/
├── src/
│   ├── index.js        # Entry point + tab switching logic
│   ├── home.js         # Home tab module
│   ├── menu.js         # Menu tab module
│   ├── contact.js      # About/Contact tab module
│   ├── styles.css      # Global styles
│   ├── template.html   # HTML template
│   └── restaurant.jpg  # Hero image
├── dist/               # Bundled output (auto-generated)
├── webpack.config.js
├── package.json
└── .gitignore
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deployment

This project is deployed to GitHub Pages from the `gh-pages` branch using Webpack's `dist` output.

To redeploy after changes:

```bash
git add .
git commit -m "Your changes"
git push
git checkout gh-pages
git merge main --no-edit
npx webpack
git add dist -f && git commit -m "Deployment commit"
git subtree push --prefix dist origin gh-pages
git checkout main
```

