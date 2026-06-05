# UKI School — Student Registration

Flask + MySQL student registration app, ready to deploy on Railway.

---

## Repo Structure

```
uki-school/
├── app.py                 ← Flask app (API + serves frontend)
├── requirements.txt       ← Python dependencies
├── Procfile               ← Railway start command
├── railway.toml           ← Railway build config
├── templates/
│   └── index.html
├── static/
│   ├── style.css
│   └── main.js
└── .gitignore
```

---

## Deploy to Railway (Step by Step)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/uki-school.git
git branch -M main
git push -u origin main
```

### 2. Create Railway Project

1. Go to [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub Repo**
2. Select your `uki-school` repo — Railway auto-detects the Procfile and starts deploying

### 3. Add MySQL Database (REQUIRED before app works)

1. Inside your Railway project dashboard click **+ New** → **Database** → **Add MySQL**
2. Wait for MySQL to provision (about 30 seconds)
3. Click your **Flask service** → go to **Variables** tab
4. Click **+ Add Variable Reference** and link all MySQL variables from the MySQL service:
   - `MYSQLHOST`
   - `MYSQLUSER`
   - `MYSQLPASSWORD`
   - `MYSQLPORT`
5. Railway will redeploy automatically — the app will now connect successfully

### 4. Done

Railway gives you a public URL like `https://uki-school.up.railway.app`.
The database (`uki_school`) and table (`check1`) are created automatically on first request.

---

## Why it failed before

`init_db()` was called at module load time. On Railway, the Flask app and MySQL run as
separate services. MySQL isn't reachable on `localhost` — it has its own internal hostname
injected via `MYSQLHOST`. The app now initialises the DB lazily on the first request
(`@app.before_request`) so startup never fails even if env vars take a moment to load.

---

## Local Development

Set env vars first:
```bash
export MYSQLHOST=localhost
export MYSQLUSER=root
export MYSQLPASSWORD=root123
export MYSQLPORT=3306

pip install -r requirements.txt
python app.py
```

Open `http://localhost:5000`.

---

## API

| Method | Route     | Description          |
|--------|-----------|----------------------|
| GET    | `/`       | Serves the HTML form |
| POST   | `/submit` | Register a student   |

**POST `/submit` body:**
```json
{ "name": "Amal Perera", "age": 14, "gmail": "amal@gmail.com" }
```

**Responses:** `201` success · `400` missing fields · `409` duplicate Gmail · `500` server error
