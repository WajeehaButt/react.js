# React Day 1 Assignment — TechTide Summer Internship 2026

![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 📌 Project Overview

This repository contains the Day 1 assignment submission for the **TechTide Corporation Summer Internship Program (2026)**. The objective of this project is to build a modern, responsive personal profile application while demonstrating foundational knowledge of **React.js**, **JSX**, **Component Architecture**, and **Dynamic Data Rendering** styled with **Tailwind CSS**.

---

## 🚀 Technologies Used

- **Framework / Library:** React.js (via Vite)
- **Language:** JavaScript (ES6+)
- **Styling:** Tailwind CSS
- **Version Control:** Git & GitHub

---

## 💡 Key React Concepts Learned & Implemented

1. **JSX (JavaScript XML):** Understood how React seamlessly combines HTML layout structures with inline JavaScript logic and dynamic variables.
2. **Component Breakdown & Reusability:** Divided the single-page web app into modular, standalone components (`Navbar`, `Profile`, `Skills`, `Footer`) managed by a parent `App.jsx` root layout.
3. **Dynamic Data Binding:** Embedded variables and JavaScript objects directly inside JSX using `{}` expressions to prevent redundant standard markup.
4. **Iterative Rendering (`.map()`):** Dynamically rendered lists from JavaScript arrays (e.g., technical skills badges and navigation items) using `.map()` with unique `key` props.
5. **Utility-First Styling:** Utilized Tailwind CSS utility classes to ensure a modern visual design that adjusts responsively across mobile, tablet, and desktop viewports.

---

## 📁 Project Structure

```text
react-internship-day1/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Sticky top navigation bar with dynamic navigation links
│   │   ├── Profile.jsx     # Personal profile details rendering dynamic objects
│   │   ├── Skills.jsx      # Skills showcase section utilizing array mapping
│   │   └── Footer.jsx      # Footer section with contact links & dynamic copyright year
│   │
│   ├── App.jsx             # Main parent layout component
│   ├── main.jsx            # React root DOM entry point
│   └── index.css           # Global stylesheet containing Tailwind CSS directives
│
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── README.md