
# ⚙️ Detailed Installation & Setup Guide

Follow these steps one by one to set up the project locally.

### 1. Clone the Repository

Open your terminal (Command Prompt, PowerShell, or Git Bash) and run:

```bash
git clone https://github.com/yourusername/swarnkart.git
cd swarnkart

```

---

### 2. Database Setup (Supabase)

Before running the code, you need a database. We use **Supabase** (free tier).

1. Go to [Supabase](https://supabase.com/) and create a new project.
2. Go to **Project Settings** -> **Database**.
3. Scroll down to **Connection string** -> **URI**.
4. Copy the string. It looks like this:
`postgresql://postgres:[YOUR-PASSWORD]@db.xyz.supabase.co:5432/postgres`
*(Remember the password you set when creating the project!)*

---

### 3. Backend Setup (The API)

The backend runs on Port `3001`.

1. **Open Terminal #1** and navigate to the backend folder:
```bash
cd backend

```


2. **Install Libraries:**
```bash
npm install

```


3. **Configure Environment Variables:**
* Create a new file named `.env` inside the `backend` folder.
* Paste the following code into it:


```env
PORT=3001

# PASTE YOUR SUPABASE CONNECTION STRING HERE
DATABASE_URL="postgresql://postgres:password@db.supabase.co:5432/postgres"

# Secret key for signing login tokens (Make this random and long)
JWT_SECRET=super_secret_random_string_123
JWT_EXPIRY=7d

# Google OAuth (Optional for local dev, leave blank if not using)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

```


4. **Connect to Database:**
Run this command to create the tables in Supabase based on our schema:
```bash
npx prisma migrate dev --name init

```


5. **Start the Backend Server:**
```bash
npm run dev

```


✅ *You should see: `Server is running! URL: http://localhost:3001*`

---

### 4. Frontend Setup (The UI)

The frontend runs on Port `3000`.

1. **Open a NEW Terminal (#2)** (Keep the backend terminal running!).
2. Navigate to the frontend folder:
```bash
cd frontend

```


3. **Install Libraries:**
```bash
npm install

```


4. **Configure Environment Variables:**
* Create a new file named `.env.local` inside the `frontend` folder.
* Paste the following code (Note the IP `127.0.0.1` is crucial):


```env
# Points to your running backend
NEXT_PUBLIC_API_URL=http://127.0.0.1:3001/api/

# Optional: Get this from Google Cloud Console if testing Google Login
NEXT_PUBLIC_GOOGLE_CLIENT_ID=

```


5. **Start the Frontend:**
```bash
npm run dev

```


✅ *You should see: `Ready in ... ms*`

---

### 5. Verify It Works

1. Open your browser to `http://localhost:3000`.
2. **Test 1:** You should see the SwarnKart Homepage.
3. **Test 2:** Go to "Login" -> "Register". Create a new account.
* *If this works, your Database connection is perfect.*


4. **Test 3:** Go to the Dashboard.
* *If this loads, your JWT Authentication is working.*



---

### 🛑 Common Issues & Fixes

**Issue 1: "Connection refused" or API Errors**

* **Fix:** Ensure you have **TWO** terminals open. One running `backend` (port 3001) and one running `frontend` (port 3000). Both must stay open.

**Issue 2: Prisma Error "P1001: Can't reach database"**

* **Fix:** Check your `.env` file in the backend. Did you put the correct password in the `DATABASE_URL`? (Special characters in passwords sometimes need to be "URL encoded").

**Issue 3: Google Login "Access Blocked: This app's request is invalid"**

* **Fix:** In Google Cloud Console, ensure `http://localhost:3000` is added to **Authorized JavaScript Origins**.