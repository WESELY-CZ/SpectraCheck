# SpectraCheck

A lightweight WCAG contrast auditor built with HTML, CSS, and JavaScript without external libraries.

## Features
- Live background and text color preview across the entire page (`document.body`)
- Reset button to restore default colors (`#FFFFFF` background, `#000000` text)
- Real-time WCAG relative luminance and contrast ratio calculation (`hexToRgb`, `getLuminance`, `getContrastRatio`)
- Accessibility verdict (`AAA`, `AA`, large text only, or not recommended)
- Recommended text color selection from a curated candidate palette based on the highest contrast ratio against the current background
- Sample text sizes (`big`, `medium`, `small`, `super-small`) for visual verification

## Project Structure
- `index.html` – Page structure, color pickers, sample text, and results container
- `style.css` – Flexbox layout, typography, and responsive centering
- `script.js` – Contrast math, DOM updates, event listeners, and recommendation logic

## AI Usage
AI was used lightly during development for:
- Brainstorming the initial concept for the SpectraCheck project
- Minor assistance with JavaScript implementation (contrast calculation structure and recommendation logic)
- Debugging and fixing typos/syntax errors in the code
- Helping write and finalize this `README.md` in English, since it is not my primary language

## Author
WESELY-CZ