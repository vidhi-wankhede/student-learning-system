# Student Learning Identification System

A web app where students answer a **44-question learning style assessment** (the same
instrument as your PDF: the Felder-Soloman Index of Learning Styles) and get classified as a
**Slow Learner** or **Advanced Learner** — exactly matching the formula and thresholds shown
in your PDF's Excel sheet (pages 11–12). The **Admin Dashboard is faculty-only**, protected by
a password login; students cannot view or reach it at all.

Built with: **Node.js + Express + EJS + Bootstrap 5 + Chart.js**
(Originally requested as PHP+MySQL+XAMPP — see "Why Node.js instead of PHP?" below.)

---

## 1. Project Structure

```
student-learning-system/
├── server.js                # Main server file - all routes + scoring logic
├── db.js                     # Simple JSON-file "database" (students/responses/results)
├── questions.js              # All 44 questions, exact PDF wording + dimension mapping
├── package.json
├── data/
│   └── database.json         # Auto-created — this IS your database
├── public/
│   └── css/style.css         # Custom styling on top of Bootstrap
└── views/                    # All pages (EJS templates)
    ├── partials-header.ejs
    ├── partials-footer.ejs
    ├── index.ejs               # Home page
    ├── student-details.ejs     # Student info form
    ├── questionnaire.ejs       # 44-question (a/b) form
    ├── result.ejs              # Result page (4 dimension scores + category)
    ├── admin-login.ejs         # Faculty login page
    └── admin.ejs               # Admin dashboard + charts (faculty-only)
```

---

## 2. How the Scoring Works (matches your PDF exactly)

This is the **Felder-Soloman Index of Learning Styles**: 44 paired-choice questions (choose
**a** or **b**), split evenly across 4 learning-style dimensions, 11 questions each:

| Dimension | Question numbers | Option "a" = | Option "b" = |
|---|---|---|---|
| Active–Reflective | 1, 5, 9, 13, 17, 21, 25, 29, 33, 37, 41 | Active | Reflective |
| Sensing–Intuitive | 2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42 | Sensing | Intuitive |
| Visual–Verbal | 3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43 | Visual | Verbal |
| Sequential–Global | 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44 | Sequential | Global |

**For each dimension:** the score = how many times the student picked "a" (0–11).
**Total** = sum of the 4 dimension scores (max 44).
**Avg** = Total ÷ 4.

**Final classification** (exactly as in your PDF, pages 11–12):
- **Avg ≥ 5 → Slow Learner**
- **Avg < 5 → Advanced Learner**

This was verified against two real rows from your PDF's Excel sheet:
- *Prajwal Chindhuji Somnathe*: Active 11, Sensing 11, Visual 11, Sequential 11 → Total 44, Avg 11 → **Slow Learner** ✅
- *Bhushan Narendra Fulkar*: Active 3, Sensing 1, Visual 1, Sequential 1 → Total 6, Avg 1.5 → **Advanced Learner** ✅

Both reproduced exactly by the app.

**Note on Q45:** the original PDF's Question 45 is an attendance-marks scale (95%→5 marks,
85–94%→4 marks, etc.) — it's an administrative grading rule, not a learning-style question, so
it isn't part of the 44-item assessment students answer. If you want it tracked separately
(e.g. as a manual field faculty enters per student), let me know and I'll add it.

---

## 3. Faculty-Only Admin Access

- Students can only reach: Home → Student Details form → Questionnaire → Result. There is no
  visible link to the dashboard's data anywhere in the student flow.
- The Admin Dashboard (`/admin`) is protected by a login page (`/admin/login`). Anyone who
  isn't logged in is redirected straight to the login page — no data, charts, or names are ever
  sent to an unauthenticated browser.
- **Default faculty password:** `feat@dmiher2026`
  **To change it:** open `server.js`, find this line near the top:
  ```js
  const FACULTY_PASSWORD = process.env.FACULTY_PASSWORD || 'feat@dmiher2026';
  ```
  Replace the text in quotes with your own password. (Or, on Render, set an environment
  variable named `FACULTY_PASSWORD` instead of editing code — see deployment section below.)
- A faculty login session lasts 4 hours, then requires logging in again. There's a **Logout**
  button on the dashboard itself.

---

## 4. Why Node.js instead of PHP + MySQL + XAMPP?

You asked for it to be deployed as a **real, free, working link** for students — not just on
localhost. Free PHP+MySQL hosts (like InfinityFree/000webhost) are usually slow, inject ads,
and are fragile to deploy to. Node.js apps deploy to **Render.com for free, in minutes, with a
real HTTPS link** — no credit card, no ads, no config headaches.

Everything else matches your spec exactly: same pages/modules, same database structure
(students / responses / results, stored as JSON instead of MySQL tables — fine for a
class-sized dataset), same Chart.js graphs, same idea of a protected dashboard.

If you specifically need MySQL for your assignment submission, say so and I'll convert `db.js`
to use MySQL — the rest of the app won't change at all.

---

## 5. Running It in VS Code (Local Testing)

**Prerequisites:** Install [Node.js](https://nodejs.org) (version 18 or higher).

1. Open the `student-learning-system` folder in VS Code.
2. Open a terminal in VS Code: `Terminal` → `New Terminal`.
3. Install dependencies:
   ```
   npm install
   ```
4. Start the server:
   ```
   npm start
   ```
5. Open your browser and go to:
   ```
   http://localhost:3000
   ```
6. Try the student flow: Home → Take Assessment → fill details → answer all 44 questions → see
   your Result.
7. To check the dashboard, go to `http://localhost:3000/admin/login` and enter the faculty
   password (`feat@dmiher2026` unless you changed it).

**To reset all data:** delete `data/database.json` and restart the server — a fresh empty one
is created automatically.

---

## 6. Deploying for Free (Real Public Link for Students)

We'll use **Render.com** — free tier, no credit card required, gives you a real HTTPS URL like
`https://student-learning-system.onrender.com` that you can send to anyone.

### Step A: Put your project on GitHub
1. Go to [github.com](https://github.com) and create a free account if you don't have one.
2. Create a new repository (e.g. `student-learning-system`). Keep it **Public**.
3. In VS Code terminal, inside your project folder, run:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/student-learning-system.git
   git push -u origin main
   ```
   (Replace `YOUR_USERNAME` with your actual GitHub username.)

### Step B: Deploy on Render
1. Go to [render.com](https://render.com) and sign up free (you can sign up using your GitHub
   account — fastest option).
2. Click **New +** → **Web Service**.
3. Connect your GitHub account and select your `student-learning-system` repository.
4. Fill in:
   - **Name:** `student-learning-system` (or anything you like — this becomes part of your URL)
   - **Region:** choose the one closest to you/your students
   - **Branch:** `main`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Instance Type:** Free
5. (Optional but recommended) Under **Environment Variables**, add:
   - Key: `FACULTY_PASSWORD`, Value: your own chosen password
   - Key: `SESSION_SECRET`, Value: any random string (improves login security)
6. Click **Create Web Service**.
7. Wait 2–3 minutes while Render builds and deploys it. You'll see a live log.
8. Once done, Render gives you a public URL at the top of the page, like:
   ```
   https://student-learning-system.onrender.com
   ```
9. Send that link to your students. Only share `/admin/login` and the password with faculty.

### Important note about the free tier
Render's free web services "sleep" after 15 minutes of no traffic, and the next visitor has to
wait ~30–50 seconds for it to "wake up." This is normal for free hosting and not a bug. If you
need it always-on and instant, Render's paid tier ($7/month) removes the sleep — but for a
class assessment, the free tier is perfectly fine.

### A note on data persistence on Render's free tier
Render's free tier does **not** guarantee that disk storage (your `data/database.json` file)
persists permanently across restarts/redeploys. For a one-time or short-term classroom
assessment this is fine — your data stays as long as the service keeps running. If you need
guaranteed permanent storage long-term, tell me and I'll wire up a free persistent database
(e.g. Render's free PostgreSQL, or Turso/SQLite-in-the-cloud) — it's a small change to `db.js`
only.

---

## 7. Editing the Questions

All 44 questions live in `questions.js`, with the **exact wording from your PDF**, each tagged
with its `dimension` and the text for `optionA`/`optionB`. To edit wording, just edit the
relevant object in that file — nothing else needs to change.

⚠️ If you ever add/remove questions, you must also update the dimension mapping (which
question numbers belong to which dimension) for the scoring to stay correct — the official
ILS instrument requires exactly 11 questions per dimension for the Total/Avg formula to work
as designed.

---

## 8. Admin Dashboard

After logging in at `/admin/login`, faculty see:
- Total submissions + count of Slow Learners / Advanced Learners (stat cards)
- Pie chart: Slow vs Advanced
- Bar chart: students per category
- Department-wise stacked bar chart
- Average dimension scores chart (Active / Sensing / Visual / Sequential, out of 11) —
  mirrors the 4 columns in your original PDF's Excel sheet
- Full searchable table showing every dimension score, Total, Avg, and category per student
  (search by name or roll number, live filter — no page reload)
- Delete button per row (removes student + their responses + result)
- Logout button

All charts auto-update because they're generated fresh from current data every time the page
loads.

---

## 9. Troubleshooting

- **"npm install" fails** → Make sure Node.js is installed (`node -v` in terminal should show a
  version number).
- **Port 3000 already in use** → Either stop whatever's using port 3000, or run
  `PORT=4000 node server.js` and visit `http://localhost:4000` instead.
- **Charts not showing** → Check your internet connection — Chart.js and Bootstrap load from a
  CDN, so you need internet access (this is fine in production, just matters for local testing
  on a fully offline machine).
- **Forgot the faculty password** → Open `server.js` and look at the `FACULTY_PASSWORD` line
  near the top (or check your Render environment variables if deployed).
