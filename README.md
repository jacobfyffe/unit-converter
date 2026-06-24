# Unit Converter

A clean, responsive unit converter for distance, temperature, weight, and speed. Built with vanilla HTML, CSS, and JavaScript, no frameworks or build step.

**Live demo:** https://jacobfyffe.github.io/unit-converter/

## Features

- Four conversion categories: distance, temperature, weight, and speed
- Factor-based conversion through a common base unit for distance, weight, and speed
- Dedicated temperature formulas (Celsius, Fahrenheit, Kelvin) with an absolute-zero sanity check
- Input validation with clear inline error messages
- Results formatted to significant figures with trailing zeros stripped
- Keyboard support (press Enter to convert)
- Responsive layout that collapses cleanly on mobile

## Tech

- HTML5
- CSS3 (custom properties, flexbox, responsive media queries)
- Vanilla JavaScript (no dependencies)

## Running locally

No build step required. Clone the repo and open `index.html` in any browser:

```
git clone https://github.com/jacobfyffe/unit-converter.git
cd unit-converter
```

Then open `index.html`, or serve it with any static file server.

## Structure

```
unit-converter/
  index.html      Markup and layout
  styles.css      Styling and responsive rules
  converter.js    Unit definitions and conversion logic
```

## Author

Jacob Fyffe
