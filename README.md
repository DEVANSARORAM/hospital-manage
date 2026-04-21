# 🏥 MediCore — Hospital Management System

A clean, responsive **Patient Registration & Records** web app built with pure **HTML, CSS, and JavaScript**.  
Patient data is stored in the browser using `localStorage` — no backend required!

---

## 📁 Project Structure

```
hospital-mgmt/
├── index.html          → Dashboard (stats + recent patients)
├── register.html       → Register new patient form
├── records.html        → View, search, filter & delete patients
├── css/
│   └── style.css       → Full stylesheet (dark theme)
├── js/
│   ├── data.js         → Shared localStorage helpers
│   ├── dashboard.js    → Dashboard logic
│   ├── register.js     → Registration form logic
│   └── records.js      → Records table, search, modal, delete
└── README.md
```

---

## 🚀 Features

- ✅ Register patients with full personal & medical info
- 📋 View all patient records in a searchable table
- 🔍 Filter by name, condition, blood group, status
- 👁️ View detailed patient info in a modal popup
- 🗑️ Delete patient records
- 📊 Dashboard with live stats (total, today, critical, stable)
- 💾 Data persists in browser localStorage

---

## 🖥️ How to Run Locally

1. Download and unzip the project
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge)
3. That's it — no server needed!

> ⚠️ If you use Live Server (VS Code), make sure to open from the project root.

---

## 📤 How to Push to GitHub (Step-by-Step)

### Step 1 — Install Git
Download from https://git-scm.com/downloads and install.

### Step 2 — Create a GitHub Account
Go to https://github.com and sign up (free).

### Step 3 — Create a New Repository on GitHub
1. Click the **+** icon → **New repository**
2. Name it: `hospital-management-system`
3. Set it to **Public** (or Private)
4. ✅ Check "Add a README file" → NO (we have our own)
5. Click **Create repository**

### Step 4 — Open Terminal / Command Prompt
Navigate to your project folder:

```bash
cd path/to/hospital-mgmt
```

### Step 5 — Initialize Git & Push

```bash
# Initialize git in the project folder
git init

# Add all files
git add .

# Create your first commit
git commit -m "Initial commit: MediCore Hospital Management System"

# Link to your GitHub repo (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/hospital-management-system.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 6 — Enter GitHub Credentials
When prompted, enter your GitHub username and a **Personal Access Token** (PAT).

To create a PAT:
1. GitHub → Settings → Developer Settings → Personal Access Tokens → Tokens (classic)
2. Click **Generate new token**
3. Select scope: `repo`
4. Copy the token and use it as your password

### Step 7 — Done! 🎉
Your project is now live at:
`https://github.com/YOUR_USERNAME/hospital-management-system`

---

## 🌐 Deploy for Free (Optional)

You can host this live using **GitHub Pages**:
1. Go to your repo → **Settings** → **Pages**
2. Source: `Deploy from branch` → `main` → `/ (root)`
3. Click **Save**
4. Your site goes live at: `https://YOUR_USERNAME.github.io/hospital-management-system`

---

## 🛠️ Future Improvements

- [ ] Doctor & appointment management module
- [ ] Billing & pharmacy module
- [ ] Export records as CSV/PDF
- [ ] Backend with Node.js + MongoDB

---

Made with ❤️ using HTML, CSS & JavaScript
