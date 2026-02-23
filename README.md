# Test App - Supabase + Vercel

A simple Next.js application with Supabase database connection, ready for deployment.

## 🚀 Features

- **Next.js 15** with App Router
- **TypeScript** + **Tailwind CSS**
- **Supabase** (PostgreSQL)
- **Vercel** deployment ready

## 📋 Setup Instructions

### 1. Setup Supabase Database

Go to [Supabase Dashboard](https://supabase.com/dashboard) and execute the SQL in `supabase-schema.sql`:

1. Navigate to **SQL Editor** in your Supabase project
2. Click **New Query**
3. Paste the content of `supabase-schema.sql`
4. Click **Run**

This will create the `users` and `sessions` tables with proper indexes and RLS policies.

### 2. GitHub Deployment (Manual)

If you don't have GitHub CLI configured:

1. **Create a new GitHub repository:**
   - Go to https://github.com/new
   - Name it `test-app`
   - Create it

2. **Push the code:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Next.js + Supabase"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/test-app.git
   git push -u origin main
   ```

### 3. Deploy to Vercel

1. Go to [Vercel](https://vercel.com/dashboard)
2. Click **Add New Project**
3. Import from **GitHub**
4. Select `test-app` repository
5. Configure environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`: `https://yyrsjvkducjbyuzhptjm.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl5cnNqdmtkdWNqYnl1emhwdGptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE4MTA5NDksImV4cCI6MjA4NzM4Njk0OX0.fdsr17FGKBAoay9fvPTEhisXg8fuiL5rR451r0a-2v4`
6. Click **Deploy**

## 🎯 What to Test

Once deployed, the app will:
- ✅ Connect to Supabase
- ✅ Show connection status (green/red indicator)
- ✅ Display users in the database
- ✅ Show error if tables don't exist

## 📝 Database Schema

**users** table:
- `id` (UUID, primary key)
- `email` (unique)
- `password` (optional)
- `name` (optional)
- `created_at`
- `updated_at`

**sessions** table:
- `id` (UUID, primary key)
- `user_id` (FK to users)
- `token` (unique)
- `expires_at`
- `created_at`

## 🔧 Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 📦 Project Structure

```
test-app/
├── src/
│   ├── app/
│   │   └── page.tsx      # Homepage with Supabase connection test
│   └── lib/
│       └── supabase.ts    # Supabase client configuration
├── supabase-schema.sql    # Database schema
├── .env.local             # Environment variables (local)
└── README.md
```

---

*Created by Nuru AI Assistant*
