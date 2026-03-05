# 🛍️ ShopWave — Modern E-Commerce Frontend

A complete, fully responsive e-commerce website built with **pure HTML, CSS, and Vanilla JavaScript** — no frameworks, no dependencies beyond Google Fonts and Font Awesome.

🔗 **Live Demo:** `https://<your-username>.github.io/shopwave`

---

## ✨ Features

- 🏠 **Home Page** — Hero section, featured products, promo banner, category quick-links, trust badges
- 🛒 **Products Page** — 16 products with live search, category filter, and price range filter
- 🛍️ **Cart Page** — Add/remove items, quantity controls, real-time totals, localStorage persistence
- 💳 **Checkout Page** — Validated shipping form, order summary, confirmation screen
- 🔔 **Toast Notifications** — Animated pop-ups on every cart action
- 📱 **Fully Responsive** — Mobile, tablet, and desktop layouts
- ♿ **Accessible** — ARIA labels, semantic HTML, keyboard-navigable

---

## 📁 Project Structure

```
shopwave/
├── index.html        # Home page
├── products.html     # All products with filters
├── cart.html         # Shopping cart
├── checkout.html     # Checkout form + order confirmation
├── styles.css        # All styles (CSS variables, Flexbox, Grid)
├── script.js         # All JS logic (products, cart, filters, toasts)
└── README.md
```

---

## 🚀 Deploy to GitHub Pages (Step-by-Step)

### Option A — GitHub Website (Easiest)

1. Go to [github.com](https://github.com) and log in
2. Click **"New repository"** (green button, top right)
3. Name it `shopwave` (or anything you like)
4. Set visibility to **Public**
5. Click **"Create repository"**
6. On the next screen, click **"uploading an existing file"**
7. Drag and drop **all 7 files** from this folder
8. Click **"Commit changes"**
9. Go to **Settings → Pages**
10. Under **"Source"**, select `Deploy from a branch`
11. Choose branch: `main`, folder: `/ (root)`
12. Click **Save**
13. Wait ~60 seconds, then visit: `https://<your-username>.github.io/shopwave`

---

### Option B — Git CLI

```bash
# 1. Clone your new empty GitHub repo
git clone https://github.com/<your-username>/shopwave.git
cd shopwave

# 2. Copy all project files into this folder

# 3. Commit and push
git add .
git commit -m "🚀 Initial commit — ShopWave e-commerce site"
git push origin main

# 4. Enable GitHub Pages in repo Settings → Pages
```

---

### Option C — GitHub CLI (`gh`)

```bash
# Install gh: https://cli.github.com
gh repo create shopwave --public --source=. --remote=origin --push
# Then enable Pages in Settings → Pages
```

---

## 🎨 Customisation Guide

### Change Store Name
In every `.html` file, find `ShopWave` and replace with your store name.

### Change Colours
Open `styles.css` and edit the CSS variables at the top:
```css
:root {
  --clr-accent:  #E8572A;  /* Main accent colour */
  --clr-primary: #1A1A2E;  /* Dark text/backgrounds */
  --clr-bg:      #F9F7F4;  /* Page background */
}
```

### Add / Edit Products
Open `script.js` and edit the `PRODUCTS` array:
```js
{
  id: 17,
  name: "Your Product Name",
  category: "Electronics",      // Electronics | Fashion | Sports | Home & Living
  price: 49.99,
  originalPrice: 69.99,         // null if no sale
  rating: 4.5,
  reviewCount: 120,
  badge: "New",                 // "New" | "Sale" | "Best Seller" | null
  image: "https://your-image-url.jpg",
  featured: true                // Shows on home page
}
```

### Change Hero Image
In `index.html`, find the `<img>` inside `.hero-img-wrap` and replace the `src` URL.

---

## 🛠️ Tech Stack

| Tech | Usage |
|------|-------|
| HTML5 | Semantic structure, accessibility |
| CSS3 | Variables, Flexbox, Grid, animations |
| Vanilla JS | Cart logic, filters, localStorage |
| Google Fonts | DM Serif Display + Outfit |
| Font Awesome 6 | Icons |

---

## 📸 Pages Overview

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, featured products, promo |
| Products | `products.html` | Full catalogue with search & filters |
| Cart | `cart.html` | Cart management with localStorage |
| Checkout | `checkout.html` | Form validation + order confirmation |

---

## 📜 License

MIT — free to use, modify, and deploy.

---

> Built with ❤️ using pure HTML, CSS & JavaScript.
