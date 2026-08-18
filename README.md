# 🚀 FRC Scout

**FRC Scout** is a full-stack scouting platform designed for **FIRST Robotics Competition (FRC)** teams to collect, manage, and analyze competition data.

The project was developed for **Team 7840 EMONER Robotics** to simplify team scouting and qualification match tracking during competitions.

🌐 **Live Demo:** [scout-app-brown.vercel.app](https://scout-app-brown.vercel.app)

## 📸 Preview

<img width="1512" height="752" alt="Screenshot 2026-08-18 at 15 49 40" src="https://github.com/user-attachments/assets/f4bf6152-031c-46f5-b6f1-0960412735e9" />

## ✨ Features

* 🔎 Search teams by team number or name
* 📊 View team performance and scouting statistics
* 🏆 Track qualification matches
* ➕ Add new match records
* 🗑️ Manage and delete existing match data
* 🔄 Automatically update team data
* ☁️ Persistent cloud database with Neon PostgreSQL
* 📱 Responsive interface for competition use

## 🛠️ Tech Stack

**Frontend**

* Next.js 16
* React 19
* TypeScript
* Tailwind CSS

**Backend**

* Next.js API Routes
* Neon Serverless PostgreSQL

**Deployment**

* Vercel
* Neon Database

## 🏗️ Architecture

```text
User Interface
      │
      ▼
 Next.js App
      │
      ▼
 API Routes
 ├── Teams
 ├── Matches
 └── Database Seed
      │
      ▼
Neon PostgreSQL
```

## 📁 Project Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── matches/
│   │   ├── teams/
│   │   └── seed/
│   ├── matches/
│   └── page.tsx
│
├── components/
├── data/
├── lib/
│   └── db.ts
└── types/
```

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/Zalsch/ScoutApp.git
cd ScoutApp
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file:

```env
DATABASE_URL=your_neon_postgresql_connection_string
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## 🎯 Project Goal

FRC competitions generate a large amount of match and team performance data.

FRC Scout was built to provide a simple interface for collecting scouting data and turning it into useful information for **match analysis and competition strategy**.

## 🔮 Future Improvements

* Advanced team comparison
* Match predictions
* Data visualization and charts
* Authentication and scout accounts
* Offline scouting support
* Automated FRC API integration

## 👨‍💻 Author

**Fatih Yörük**

Computer Engineering Student & Robotics Mentor

[LinkedIn](https://www.linkedin.com/in/yoruk/) • [GitHub](https://github.com/Zalsch)
