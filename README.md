# 🧠 javascript-smart-notes

**SmartNotes Ultra**: a small three-page notes web app in plain HTML, CSS and JavaScript. Write a note with a title, a tag and some text, and it is saved in your browser's `localStorage`. A dark/light theme switch follows you across every page.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![No build](https://img.shields.io/badge/build-none-brightgreen)
![License](https://img.shields.io/badge/License-MIT-green)

![SmartNotes home page](screenshots/01-home-dark.webp)

## 📑 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🕹 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [💾 Data Format](#-data-format)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 📝 **Notes with a title, tag and content**: each note appears as a card in a responsive grid on the Notes page.
- 💾 **Saved in the browser**: notes live in `localStorage` under the `notes` key, so they survive a reload with no server or account.
- ⌨️ **Keyboard shortcut**: <kbd>Ctrl</kbd> + <kbd>Enter</kbd> (<kbd>Cmd</kbd> + <kbd>Enter</kbd> on macOS) adds the note.
- 🚫 **Empty-note check**: a note needs a title or some content; otherwise both fields are outlined in red.
- 🌙 **Dark / ☀️ light theme**: one button in the header, remembered in `localStorage` and applied on every page.
- 🧭 **Three pages**: Home (hero), Notes (the app itself) and About (features), with the current page highlighted in the menu.
- 📱 **Responsive**: the header, hero and form stack into one column on phones.
- 🧊 **Glassmorphism look**: translucent cards, soft borders and a green accent colour.
- ⚡ **No dependencies**: three HTML files, one stylesheet and one script. Nothing to install or build.

## 📸 Screenshots

### 🏠 Home

| Dark | Light |
|---|---|
| ![Home, dark theme](screenshots/01-home-dark.webp) | ![Home, light theme](screenshots/02-home-light.webp) |

### 📝 Notes

| Dark | Light |
|---|---|
| ![Notes page, dark theme](screenshots/03-notes-dark.webp) | ![Notes page, light theme](screenshots/04-notes-light.webp) |

| Empty list | Empty note rejected |
|---|---|
| ![Empty notes page](screenshots/05-notes-empty.webp) | ![Empty note outlined in red](screenshots/06-notes-empty-error.webp) |

| Form filled in | Note added |
|---|---|
| ![Form filled in](screenshots/07-notes-form-filled.webp) | ![New note card](screenshots/08-notes-added.webp) |

### 🚀 About

| Dark | Light |
|---|---|
| ![About page, dark theme](screenshots/09-about-dark.webp) | ![About page, light theme](screenshots/10-about-light.webp) |

### 📱 Mobile (390 px)

| Home, dark | Home, light | Notes, dark | Notes, light | About |
|---|---|---|---|---|
| ![Home on mobile, dark](screenshots/11-home-mobile-dark.webp) | ![Home on mobile, light](screenshots/12-home-mobile-light.webp) | ![Notes on mobile, dark](screenshots/14-notes-mobile-dark.webp) | ![Notes on mobile, light](screenshots/15-notes-mobile-light.webp) | ![About on mobile](screenshots/17-about-mobile.webp) |

<details>
<summary>📜 Full-length mobile pages</summary>

| Home | Notes | About |
|---|---|---|
| ![Home, top](screenshots/13-home-mobile-full-1.webp) | ![Notes, top](screenshots/16-notes-mobile-full-1.webp) | ![About, top](screenshots/18-about-mobile-full-1.webp) |
| ![Home, bottom](screenshots/13-home-mobile-full-2.webp) | ![Notes, bottom](screenshots/16-notes-mobile-full-2.webp) | ![About, bottom](screenshots/18-about-mobile-full-2.webp) |

</details>

## 🕹 How to Use

1. 🏠 Open the Home page and click **Start Writing**, or go to **Notes** in the menu.
2. ✍️ Type a **Title**, an optional **Tag** (for example `#work`) and the **Content**.
3. ➕ Click **Add Note** or press <kbd>Ctrl</kbd> + <kbd>Enter</kbd>. The card appears below the form.
4. 🧹 **Clear** empties the form without saving.
5. 🌗 Click the 🌙 / ☀️ button in the header to switch themes. Your choice is kept on every page.

> ℹ️ Notes are stored only in this browser. Clearing the site data removes them, and they do not sync between devices.

## 🚀 Getting Started

No installation is needed.

```bash
git clone https://github.com/Iqbolshoh/javascript-smart-notes.git
cd javascript-smart-notes
```

Then either open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## 🗂 Structure

```
javascript-smart-notes/
├── index.html      # 🏠 Home: hero, call to action and stats
├── notes.html      # 📝 Notes: the form and the notes grid
├── about.html      # 🚀 About: description, stats and feature cards
├── style.css       # 🎨 Layout, glass cards, dark/light variables, mobile rules
├── script.js       # ⚙️ Notes storage and rendering, theme toggle, active menu link
├── screenshots/    # 📸 Images used in this README
├── LICENSE
└── README.md
```

## 💾 Data Format

Notes are saved as a JSON array in `localStorage["notes"]`:

```js
[
  {
    title: "Project idea",
    tag: "#idea",
    content: "A notes app that syncs the theme across every page."
  }
]
```

The theme is saved as `localStorage["theme"]`, either `"dark"` or `"light"`.

## 🛠 Tech Stack

- 🧱 **HTML5**: three static pages sharing one header and footer.
- 🎨 **CSS3**: custom properties for the two themes, flexbox and grid, `backdrop-filter` glass effect, the Inter font from Google Fonts.
- ⚙️ **Vanilla JavaScript (ES6)**: DOM rendering and the Web Storage API (`localStorage`).

## 🤝 Contributing

Contributions are welcome. 🎯

1. 🍴 Fork the repository.
2. 🌿 Create a branch: `git checkout -b feature/my-idea`.
3. ✅ Check all three pages in both themes and at phone width.
4. 📬 Open a pull request.

💡 Ideas: edit and delete buttons on note cards, search and tag filters, pinned notes, export/import as JSON, and wiring up the **Watch Demo** button and the footer links, which are placeholders today.

## 📄 License

This project is released under the [MIT License](LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me here:

<div align="center">
  <table>
    <tr>
      <td>
        <a href="https://iqbolshoh.uz" target="_blank">
          <img src="https://img.icons8.com/color/48/domain.png"
               height="40" width="40" alt="Website" title="Website" />
        </a>
      </td>
      <td>
        <a href="mailto:iilhomjonov777@gmail.com" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/gmail.svg"
               height="40" width="40" alt="Email" title="Email" />
        </a>
      </td>
      <td>
        <a href="https://github.com/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/github.svg"
               height="40" width="40" alt="GitHub" title="GitHub" />
        </a>
      </td>
      <td>
        <a href="https://linkedin.com/in/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/linkedin.svg"
               height="40" width="40" alt="LinkedIn" title="LinkedIn" />
        </a>
      </td>
      <td>
        <a href="https://t.me/+998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/telegram.svg"
               height="40" width="40" alt="Telegram" title="Telegram" />
        </a>
      </td>
      <td>
        <a href="https://wa.me/998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/whatsapp.svg"
               height="40" width="40" alt="WhatsApp" title="WhatsApp" />
        </a>
      </td>
      <td>
        <a href="https://instagram.com/iqbolshoh.dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/instagram.svg"
               height="40" width="40" alt="Instagram" title="Instagram" />
        </a>
      </td>
      <td>
        <a href="https://x.com/iqbolshoh_dev" target="_blank">
          <img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white"
               height="40" width="40" alt="X" title="X (Twitter)" />
        </a>
      </td>
      <td>
        <a href="https://www.youtube.com/@iqbolshoh_dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/youtube.svg"
               height="40" width="40" alt="YouTube" title="YouTube" />
        </a>
      </td>
    </tr>
  </table>
</div>
