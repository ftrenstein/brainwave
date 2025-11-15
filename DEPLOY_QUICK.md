# 🚀 Quick Deploy to Vercel

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `brainwave-app`
3. Keep it **Public** (or Private if you prefer)
4. **Don't** initialize with README
5. Click "Create repository"

## Step 2: Push Code to GitHub

Copy and paste these commands (replace YOUR_USERNAME with your GitHub username):

```bash
cd brainwave
git remote add origin https://github.com/YOUR_USERNAME/brainwave-app.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy on Vercel

### Option A: Vercel Dashboard (Easiest)

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New" → "Project"
4. Select `brainwave-app` repository
5. Click "Deploy"
6. Wait 1-2 minutes ⏳
7. Done! 🎉 Your app is live at `https://your-project.vercel.app`

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
cd brainwave
vercel

# Deploy to production
vercel --prod
```

## ✅ That's it!

Your Brainwave app is now live and will auto-deploy on every push to main branch.

## 📱 Test Your Deployment

Visit your Vercel URL and test:
- ✅ Home page
- ✅ Syllabus page
- ✅ Dashboard
- ✅ Flashcards with swipe
- ✅ Mobile responsive

## 🔗 Share Your App

Your live URL: `https://your-project.vercel.app`

---

For detailed instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)
