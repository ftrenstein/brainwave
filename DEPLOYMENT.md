# Brainwave - Deployment Guide

## 🚀 Deploy to Vercel

### Prerequisites
- GitHub account
- Vercel account (free tier available at [vercel.com](https://vercel.com))

### Step 1: Push to GitHub

1. **Create a new repository on GitHub:**
   - Go to [github.com/new](https://github.com/new)
   - Name: `brainwave-app` (or any name you prefer)
   - Keep it public or private
   - Don't initialize with README (we already have one)

2. **Add all files and commit:**
   ```bash
   cd brainwave
   git add .
   git commit -m "Initial commit: Brainwave learning app"
   ```

3. **Connect to GitHub and push:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/brainwave-app.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy on Vercel

#### Option A: Using Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New" → "Project"
3. Import your GitHub repository (`brainwave-app`)
4. Vercel will auto-detect Vite configuration
5. Click "Deploy"
6. Wait 1-2 minutes for deployment
7. Your app will be live at `https://your-project.vercel.app`

#### Option B: Using Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   cd brainwave
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? `Y`
   - Which scope? (select your account)
   - Link to existing project? `N`
   - Project name? `brainwave-app`
   - Directory? `./`
   - Override settings? `N`

5. **Deploy to production:**
   ```bash
   vercel --prod
   ```

### Step 3: Configure Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## 🔧 Environment Variables

Currently, this app doesn't require environment variables. If you add backend integration later:

1. Go to Vercel dashboard → Your Project → Settings → Environment Variables
2. Add variables like:
   - `VITE_API_URL`
   - `VITE_SUPABASE_URL`
   - etc.

## 📦 Build Configuration

The app uses Vite with the following configuration:

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`
- **Dev Command:** `npm run dev`

These are configured in `vercel.json` and will be auto-detected.

## 🔄 Automatic Deployments

Once connected to GitHub:
- Every push to `main` branch triggers a production deployment
- Pull requests create preview deployments
- You can see deployment status in GitHub commits

## 🐛 Troubleshooting

### Build Fails
- Check Node.js version (should be 18.x or higher)
- Verify all dependencies are in `package.json`
- Check build logs in Vercel dashboard

### Routing Issues
- Ensure `vercel.json` has the rewrite rule for SPA routing
- All routes should redirect to `/index.html`

### Styling Issues
- Verify Tailwind CSS is properly configured
- Check if PostCSS config is correct
- Ensure all CSS files are imported

## 📱 Testing Deployment

After deployment, test:
1. ✅ Home page loads
2. ✅ Navigation works (Sidebar)
3. ✅ Syllabus page displays cards
4. ✅ Dashboard page loads with data
5. ✅ Flashcards work with swipe gestures
6. ✅ Mobile responsive design
7. ✅ All routes work (no 404 errors)

## 🎉 Success!

Your Brainwave app is now live! Share the URL:
`https://your-project.vercel.app`

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Router on Vercel](https://vercel.com/guides/deploying-react-with-vercel)
