
---

# 📚 Minimalist Bookshelf Bookmarks

A cozy, visual web bookmarking application that transforms web links into a tactile 3D library shelf. Built with a focus on geometric layout math, 3D CSS physics, and an elegant fallback experience for protected web content.

<img width="2191" height="1086" alt="image" src="https://github.com/user-attachments/assets/1f1741ac-acf2-4a50-a1a8-d31ef5eb8afc" />



![Alt text](image.png)
---

## 🛠️ Features

* **Dynamic Shelf Layout Engine:** Automatically calculates rotated bounding box geometry so leaning books nest cleanly without clipping neighbor titles.
* **3D Interactive Books:** Hovering and clicking books triggers custom 3D CSS transformations, pulling the book off the shelf and unfolding its pages to reveal link metadata.
* **Smart "Manual Entry" Fallback:** Elegant UX handling for websites protected by anti-bot shields (Cloudflare, Akamai), allowing users to hand-write custom book spine details instead of crashing or showing error states.
* **Cozy Minimalist Aesthetic:** Clean hand-drawn pencil line art and muted stone-colored palettes.

---

## 🧠 Architectural & Design Decisions

### 1. **Geometry-Based Margin Offsets (Solving Text Clipping)**

* **The Problem:** Standard flexbox layouts do not account for rotated bounding boxes. When a tall book ($h = 200\text{px}$) leans, its top corner swings dramatically outward, obscuring adjacent book spines and titles.
* **The Solution:** We implemented the rotated rectangle bounding box formula:

$$\text{Total Width} = (w \cdot \cos(\theta)) + (h \cdot \sin(\theta))$$


* By calculating the relative difference in intrusion between adjacent books, leaning books nest naturally inside one another (like stacked bowls) rather than leaving huge horizontal gaps or clipping text.

### 2. **State-Level Geometry Calculation (`computeShelfLayout`)**

* **Decision:** Perform all trigonometric math inside the state update engine (`computeShelfLayout`) when a book is created, rather than calculating it on every frame inside the React `.map()` render loop.
* **Why:** Re-rendering during keystrokes in form inputs shouldn't re-run canvas layout math. Storing pre-calculated `marginLeft` values directly on the book objects keeps the render loop lightweight and performant.

### 3. **Manual Entry Fallback vs. Scraper Wars**

* **Decision:** Rather than relying on expensive third-party proxy services or fighting anti-bot shields (Cloudflare / DataDome) via Playwright or Axios, we implemented a **Manual Fallback Entry** state.
* **Why:** Modern anti-bot security detects headless browser signatures and TLS fingerprints. Converting scraper failures into a "Hand-write your book details" UI preserves the cozy, deliberate theme of a personal physical journal without adding server maintenance overhead.

### 4. **Pure CSS 3D Transforms for Interactions**

* **Decision:** Leverage native CSS 3D context (`perspective`, `transform-style: preserve-3d`, `rotateY`) for book-opening animations instead of heavy JavaScript animation libraries.
* **Why:** Delivers hardware-accelerated 60fps animations while keeping the frontend bundle lightweight and dependency-free.

---

## 🚀 Getting Started

### 1. Prerequisites

* **Node.js** (v18 or higher)
* **npm** or **yarn**

### 2. Installation & Setup

#### **Backend Server**

```bash
cd server
npm install
node index.js

```

#### **Frontend Client**

```bash
cd client
npm install
npm run dev

```

---
