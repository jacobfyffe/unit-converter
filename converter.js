// Unit definitions 
// Each category holds a label for display and a factor relative to a base unit.
// Base units: metres (distance), Kelvin (temp), grams (weight), m/s (speed).

const UNITS = {
  distance: {
    label: "Distance",
    units: {
      millimetre:  { label: "Millimeter (mm)",   factor: 0.001 },
      centimetre:  { label: "Centimeter (cm)",   factor: 0.01  },
      metre:       { label: "Meter (m)",          factor: 1     },
      kilometre:   { label: "Kilometer (km)",     factor: 1000  },
      inch:        { label: "Inch (in)",          factor: 0.0254 },
      foot:        { label: "Foot (ft)",          factor: 0.3048 },
      yard:        { label: "Yard (yd)",          factor: 0.9144 },
      mile:        { label: "Mile (mi)",          factor: 1609.344 },
      nautical_mile:{ label: "Nautical Mile (nmi)", factor: 1852 },
    }
  },
  temperature: {
    label: "Temperature",
    units: {
      celsius:    { label: "Celsius (°C)"    },
      fahrenheit: { label: "Fahrenheit (°F)" },
      kelvin:     { label: "Kelvin (K)"      },
    }
  },
  weight: {
    label: "Weight / Mass",
    units: {
      milligram:  { label: "Milligram (mg)",  factor: 0.001   },
      gram:       { label: "Gram (g)",        factor: 1       },
      kilogram:   { label: "Kilogram (kg)",   factor: 1000    },
      tonne:      { label: "Tonne (t)",       factor: 1e6     },
      ounce:      { label: "Ounce (oz)",      factor: 28.3495 },
      pound:      { label: "Pound (lb)",      factor: 453.592 },
      stone:      { label: "Stone (st)",      factor: 6350.29 },
    }
  },
  speed: {
    label: "Speed",
    units: {
      mps:   { label: "Meters / sec (m/s)", factor: 1          },
      kph:   { label: "Kilometers / hr (km/h)", factor: 1/3.6  },
      mph:   { label: "Miles / hr (mph)",   factor: 0.44704    },
      knot:  { label: "Knot (kn)",          factor: 0.514444   },
      fps:   { label: "Feet / sec (ft/s)",  factor: 0.3048     },
      mach:  { label: "Mach (at sea level)",factor: 340.29     },
    }
  }
};

// State
let activeCategory = "distance";

//  Ini
document.addEventListener("DOMContentLoaded", () => {
  setupTabs();
  populateSelects(activeCategory);
});

// Allow pressing Enter in the input to trigger conversion
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("inputValue").addEventListener("keydown", (e) => {
    if (e.key === "Enter") convert();
  });
});

//  Tab switching
function setupTabs() {
  document.getElementById("tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;

    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");

    activeCategory = btn.dataset.cat;
    populateSelects(activeCategory);
    clearResult();
  });
}

//  Populate select dropdowns
function populateSelects(category) {
  const units = UNITS[category].units;
  const keys  = Object.keys(units);

  const fromSel = document.getElementById("fromUnit");
  const toSel   = document.getElementById("toUnit");

  fromSel.innerHTML = "";
  toSel.innerHTML   = "";

  keys.forEach(key => {
    const label = units[key].label;

    const opt1 = new Option(label, key);
    const opt2 = new Option(label, key);

    fromSel.add(opt1);
    toSel.add(opt2);
  });

  // Default: first - second unit so the pair is different
  if (keys.length > 1) toSel.value = keys[1];
}

//  Core conversion
function convert() {
  const inputEl  = document.getElementById("inputValue");
  const fromKey  = document.getElementById("fromUnit").value;
  const toKey    = document.getElementById("toUnit").value;
  const resultEl = document.getElementById("resultText");
  const box      = document.getElementById("resultBox");

  const raw = inputEl.value.trim();

  // Validation
  if (raw === "") {
    showError("Please enter a value to convert.");
    return;
  }
  const value = parseFloat(raw);
  if (isNaN(value)) {
    showError("That doesn't look like a number. Try again.");
    return;
  }

  let result;

  if (activeCategory === "temperature") {
    result = convertTemperature(value, fromKey, toKey);
  } else {
    result = convertFactor(value, fromKey, toKey, activeCategory);
  }

  if (result === null || !isFinite(result)) {
    showError("Conversion not possible with those inputs.");
    return;
  }

  // Format: up to 6 significant figures, strip trailing zeros
  const formatted = parseFloat(result.toPrecision(7)).toString();
  const fromLabel = UNITS[activeCategory].units[fromKey].label;
  const toLabel   = UNITS[activeCategory].units[toKey].label;

  box.classList.remove("error");
  resultEl.textContent = `${value} ${fromLabel} = ${formatted} ${toLabel}`;
}

// Factor-based conversion (distance, weight, speed)
function convertFactor(value, fromKey, toKey, category) {
  const units = UNITS[category].units;
  const baseValue = value * units[fromKey].factor;   //  base unit
  return baseValue / units[toKey].factor;             //  target unit
}

// Temperature needs special formulas (not a simple ratio)
function convertTemperature(value, from, to) {
  if (from === to) return value;

  // Step 1 convert to Celsius as intermediate
  let celsius;
  switch (from) {
    case "celsius":    celsius = value;                  break;
    case "fahrenheit": celsius = (value - 32) * 5/9;    break;
    case "kelvin":     celsius = value - 273.15;         break;
    default: return null;
  }

  // Temperature sanity check below absolute zero is impossible
  const kelvin = celsius + 273.15;
  if (kelvin < 0) {
    return null;
  }

  // Step 2: convert from Celsius to target
  switch (to) {
    case "celsius":    return celsius;
    case "fahrenheit": return celsius * 9/5 + 32;
    case "kelvin":     return kelvin;
    default: return null;
  }
}

//  Helpers
function showError(msg) {
  const resultEl = document.getElementById("resultText");
  const box      = document.getElementById("resultBox");
  box.classList.add("error");
  resultEl.textContent = "⚠ " + msg;
}

function clearResult() {
  const resultEl = document.getElementById("resultText");
  const box      = document.getElementById("resultBox");
  box.classList.remove("error");
  resultEl.textContent = "–";
}