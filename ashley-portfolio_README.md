# Ashley Mwelesa — Portfolio Website

A warm, earthy personal portfolio site built with plain HTML, CSS, and JavaScript.
No frameworks. No build tools. Just open and go.

---

## 📁 Project Structure

```
ashley-portfolio/
├── index.html          ← Main page (all content lives here)
├── assets/
│   ├── style.css       ← All styles & responsive design
│   ├── script.js       ← Animations, nav, scroll behaviour
│   └── ashley.jpg      ← Profile photo (replace with a real photo)
└── README.md           ← This file
```

---

## 🚀 Getting Started in VS Code

### Step 1 — Open the project
1. Unzip the downloaded file (`ashley-portfolio.zip`)
2. Open **VS Code**
3. Go to **File → Open Folder** and select the `ashley-portfolio` folder

### Step 2 — Install Live Server (one time only)
1. In VS Code, click the **Extensions** icon in the left sidebar (looks like 4 squares)
2. Search for **"Live Server"** by Ritwick Dey
3. Click **Install**

### Step 3 — Launch your site
1. Right-click `index.html` in the file explorer panel
2. Click **"Open with Live Server"**
3. Your browser will open at `http://127.0.0.1:5500` — your site is live! 🎉
4. Any time you save a file, the browser refreshes automatically.

---

## ✏️ How to Edit Content

### Add your Notion project links
Open `index.html` and find the 4 project cards (search for `proj-link`).
Replace each `href="#"` with your actual Notion URL:

```html
<!-- Before -->
<a href="#" class="proj-link" target="_blank">View Project →</a>

<!-- After -->
<a href="https://www.notion.so/your-page-id" class="proj-link" target="_blank">View Project →</a>
```

### Update your photo
1. Save your photo as `ashley.jpg` (or any name you like)
2. Drop it in the `assets/` folder
3. In `index.html`, find `<img src="assets/ashley.jpg" ...>` and update the filename if needed

### Change any text
Everything is in `index.html`. Use **Ctrl+F** (Windows) or **Cmd+F** (Mac) to search for the text you want to change.

### Change colours
Open `assets/style.css`. At the top you'll find the colour variables — change these to restyle the whole site:

```css
:root {
  --clay:       #B87352;   /* main accent (terracotta) */
  --clay-light: #DDB89A;   /* lighter accent */
  --clay-dark:  #7A4A2E;   /* darker accent */
  --sand:       #F2E8DC;   /* section backgrounds */
  --bark:       #2E1F14;   /* main dark text / dark sections */
  --cream:      #FAF5EF;   /* page background */
}
```

---

## 🌐 Publishing Your Site (Free)

### Option A — Netlify (easiest, recommended)
1. Go to [netlify.com](https://netlify.com) and create a free account
2. Drag and drop your **`ashley-portfolio`** folder onto the Netlify dashboard
3. You'll get a live URL instantly (e.g. `ashley-mwelesa.netlify.app`)
4. You can set a custom domain in Netlify settings

### Option B — GitHub Pages (free)
1. Create a free account at [github.com](https://github.com)
2. Create a new repository named `portfolio`
3. Upload all your files
4. Go to **Settings → Pages → Source → main branch**
5. Your site goes live at `yourusername.github.io/portfolio`

### Option C — Vercel (free)
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Import your repository
3. Click Deploy — done!

---

## 📱 Responsive Design
The site is fully responsive:
- **Desktop** — two-column hero, full nav
- **Tablet** — stacked layout, simplified nav  
- **Mobile** — hamburger menu, single column

---

## 🔧 Customisation Tips

| What you want to change | Where to look |
|------------------------|---------------|
| Name, title, bio text  | `index.html` — hero and about sections |
| Project cards          | `index.html` — search for `proj-card` |
| Skill bar percentages  | `index.html` — search for `bar-fill` and update `style="width:XX%"` |
| Font styles            | `assets/style.css` — search for `font-family` |
| Colours                | `assets/style.css` — `:root` variables at the top |
| Animations speed       | `assets/style.css` — search for `transition` or `animation` |
| Nav behaviour          | `assets/script.js` |

---

Built with ♥ for Ashley Mbinya Mwelesa
