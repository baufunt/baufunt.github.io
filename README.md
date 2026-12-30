# 🔗 My biolink

A custom one-page biolink, hosted free on GitHub Pages.

**Live:** https://baufunt.github.io

## ✨ Features
- Click-to-enter screen
- Typing bio text
- Falling particles and a card that tilts with your mouse
- Social links and one-click Discord username copy
- Optional profile picture, background and music

## 📁 Files
| Path | What it does |
|---|---|
| `index.html` | Page layout |
| `css/style.css` | Looks |
| `js/config.js` | **Name, links, color and files (edit this)** |
| `js/script.js` | Effects |
| `assets/` | Profile picture, background, music |

## 🎨 Customize
1. Open `js/config.js` and click the pencil.
2. Change the text inside the quotes.
3. Click **Commit changes** and wait a minute or two.

### Add a picture or song
1. Open the `assets` folder, then **Add file → Upload files**.
2. Set the path in `js/config.js`:

```js
pfp: "assets/pfp.png",
background: "assets/bg.jpg",
music: "assets/song.mp3",
```

File names are case-sensitive.

## 🛠️ Not updating?
- Check the **Actions** tab for a green check.
- Press **Ctrl+F5** to force a refresh.
