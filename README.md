# 🌌 CelestIQ - Because Code Deserves Intelligence

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)
![Deployment](https://img.shields.io/badge/Deployed-Vercel-black?style=for-the-badge&logo=vercel)

> **CelestIQ** is a responsive and lightning-fast web app built with **React** and **Vite**. Designed for speed, simplicity, and scalability, it's the perfect starter template or production-ready foundation.

---

## 🚀 Live Demo

🔗 [Live Demo](https://codis-gules.vercel.app/)
_(Replace this link with your actual deployed project URL)_

---

## ✨ Key Features

- ⚡ Ultra-fast bundling and hot-reload via Vite
- 🎨 Fully responsive layout for all screen sizes
- 📱 Mobile-first, lightweight, and modern design
- 💡 Optimized for performance and SEO
- 🧩 Clean, maintainable code architecture
- 🌐 Easy deployment via Vercel

---

---

## 🛠️ Tech Stack

- **Frontend**: React + Vite
- **Styling**: CSS / TailwindCSS (optional)
- **Package Manager**: NPM
- **Hosting**: Vercel

---

## 📦 Getting Started

### Prerequisites

- Node.js installed on your machine
- npm installed globally

### Installation

# 1. Clone the repository
git clone https://github.com/lakshaygupta2004/CelestIQ.git
cd CelestIQ

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

Open your browser at http://localhost:5173 to view the app.

### 🔧 Scripts
# Script Description
npm run dev	Start local development server
npm run build	Build production assets
npm run preview	Preview built app locally
npm run lint	Run ESLint for code quality

### ⚙️ Deployment Guide (Vercel)
To deploy this project using Vercel:

Push your code to GitHub.

Go to https://vercel.com and sign in with GitHub.

Click “Add New Project” → Import your GitHub repo.

During setup:

Framework Preset: Vite

Build Command: npm run build

Output Directory: dist

Click Deploy 🎉

### 🐞 Known Issues
Some npm warnings regarding deprecated packages

Build error with rollup on Vercel (fix: delete node_modules & package-lock.json, then reinstall)

### 🙏 Acknowledgements
Vite

React

Vercel

Sheryians Coding School (if part of your journey)

### 💡 Author
Built with 💙 by Lakshay Gupta
### Backend deployment configuration

Set `GOOGLE_GEMINI_KEY` and `GOOGLE_GEMINI_MODEL` to a key and model enabled for your Google project. The server uses the hosting platform's `PORT` (3000 locally). Set `VITE_API_URL` on the frontend if using a different backend than the existing Render service. Run `npm test` in BackEnd to verify validation and provider failure handling without making live Gemini calls.
