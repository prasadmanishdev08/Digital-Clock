# 🕒 World Clock & Alarm Web App

A minimalist web application that lets users view multiple world clocks and set alarms. Built using HTML, CSS, and JavaScript.

---

## 🌍 Features

### ✅ World Clock
- View the current time in multiple time zones.
- Automatically updates every second.
- Responsive design with light and dark theme support.

### ⏰ Alarm
- Set custom alarms for your local time.
- Alerts via sound and/or browser notification.
- Easy UI to add, view, and delete alarms.

---

## 🧰 Technologies Used

- **HTML5** — semantic markup
- **CSS3** — custom properties (`:root`), responsive layout
- **JavaScript (ES6)** — time calculations, alarms, DOM manipulation

---

## 🎨 Theme Support

Supports **Light** and **Dark** modes using CSS variables:

```css
:root {
  --bg: #f8fafc;
  --text: #0f172a;
  /* ...other vars */
}

html[data-theme="dark"] {
  --bg: #0b1323;
  --text: #e2e8f0;
  /* ...other vars */
}
