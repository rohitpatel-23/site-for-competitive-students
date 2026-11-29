# Vercel Deployment & Auto-Update Guide (फ्री होस्टिंग गाइड)

Aapka Sarkari Job Portal Vercel par 100% Free host hone ke liye ready hai!

---

## Method 1: GitHub se Deploy Karna (Sabse Best & Recommended) 🌟

Is method se aapki site **Daily Automatic Update** hoti rahegi:

1. **GitHub par Repo Banayein**:
   - [github.com](https://github.com) par jayein aur **"New repository"** par click karein.
   - Naam dein: `sarkari-job-portal` (Public ya Private dono chalega).

2. **Files Upload / Push Karein**:
   - Is folder (`sarkari-portal`) ki sabhi files ko apne GitHub repository me upload kar dein.

3. **Vercel se Connect Karein**:
   - [vercel.com](https://vercel.com) par jayein aur apne GitHub account se **Sign In** karein.
   - **"Add New..."** -> **"Project"** select karein.
   - Apni `sarkari-job-portal` repository ko **Import** karein.
   - Framework Preset me **Other** rehne dein aur **Deploy** button dabayein!

4. **Kamaal**:
   - 30 second me aapki website live ho jayegi (e.g. `https://sarkari-job-portal.vercel.app`).
   - Vercel ka Serverless Endpoint (`/api/jobs`) automatically live updates sync karta rahega!

---

## Method 2: Vercel CLI (Direct Terminal Se Deploy) ⚡

Agar aap direct apne computer se deploy karna chahte hain:

1. Terminal me is folder me jayein:
   ```bash
   cd "c:\Users\rohit\OneDrive\Pictures\Screenshots\sarkari-portal"
   ```
2. Deploy command chalayein:
   ```bash
   npx vercel
   ```
3. Email verify karein aur `Enter` dabate jayein. Site turant live ho jayegi!

---

## 🔐 Owner Access on Vercel Live Site:
- Live site par bhi koi Admin ya Owner Login button public ko nahi dikhega.
- Aap live URL par jaakar:
  - **Logo par 3 baar click karein**, ya
  - **`Ctrl + Shift + A`** dabayein, ya
  - URL ke aage **`#admin`** lagayein (e.g. `https://your-site.vercel.app#admin`).
- Login Credentials:
  - **Username:** `admin`
  - **Password:** `admin123`

---

## 📊 Live Visitor Traffic Kaise Dekhein? (Traffic Analytics):
1. **Built-in Portal Stats (Direct Website Par):**
   - Jab aap Owner Mode me login honge, header me **`📊 Stats`** button aa jayega.
   - Us par click karte hi Total Hits, Today's Visits, Bookmarks aur Active Posts ka detailed dashboard khul jayega.
2. **Vercel Web Analytics (100% Free & Real-Time):**
   - [vercel.com](https://vercel.com) Dashboard me apne project par click karein.
   - Top menu me **"Analytics"** tab par jayein aur **"Enable Web Analytics"** click karein.
   - Yahan aapko live real-time graph, active live users, state-wise map (UP, Bihar, MP, Delhi) aur mobile vs laptop breakdown bilkul free me dikhega.
3. **Footer Live Counter:**
   - Website ke footer me direct live visitor counter badge laga hua hai jo har visitor ko dikhega.
