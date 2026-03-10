# 🚀 Deploy IdeaMiner to Vercel

Your app is ready to deploy! Follow these steps to get it live in 5 minutes.

## ✅ Pre-Deployment Checklist

- ✅ Git repository: `github.com/gentlyawesome/ideaminer`
- ✅ Code is pushed to GitHub
- ✅ Build tested locally (`npm run build` passed)
- ✅ Environment variables ready
- ✅ `.gitignore` configured properly

**You're ready to deploy!**

---

## 🎯 Step-by-Step Deployment

### **Step 1: Go to Vercel** (1 minute)

1. Open https://vercel.com
2. Click **"Sign Up"** or **"Log In"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel to access your GitHub account

---

### **Step 2: Import Your Project** (1 minute)

1. Click **"Add New..."** → **"Project"**
2. Find **"gentlyawesome/ideaminer"** in the list
3. Click **"Import"**

---

### **Step 3: Configure Project** (2 minutes)

Vercel will auto-detect Next.js settings. Verify:

- **Framework Preset:** Next.js ✅
- **Root Directory:** `./` ✅
- **Build Command:** `npm run build` ✅
- **Output Directory:** `.next` ✅
- **Install Command:** `npm install` ✅

**Don't click Deploy yet!** We need to add environment variables first.

---

### **Step 4: Add Environment Variables** ⚠️ **CRITICAL**

Click **"Environment Variables"** section and add these:

#### Variable 1: OpenRouter API Key
```
Name:  OPENROUTER_API_KEY
Value: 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
```

#### Variable 2: App URL (temporary)
```
Name:  NEXT_PUBLIC_APP_URL
Value: https://ideaminer.vercel.app
```

**Note:** We'll update the URL after deployment with your actual Vercel URL.

**Apply to:** All environments (Production, Preview, Development)

---

### **Step 5: Deploy!** (2-3 minutes)

1. Click **"Deploy"**
2. Watch the build logs (optional but cool!)
3. Wait for "Congratulations!" message
4. Click **"Visit"** to see your live app

Your app will be at: `https://ideaminer-[random].vercel.app`

---

### **Step 6: Update App URL** (1 minute)

1. Copy your actual Vercel URL (e.g., `https://ideaminer-abc123.vercel.app`)
2. Go to **Project Settings** → **Environment Variables**
3. Find `NEXT_PUBLIC_APP_URL`
4. Click **"Edit"**
5. Update with your actual URL
6. Click **"Save"**
7. Go to **Deployments** tab
8. Click **"Redeploy"** on the latest deployment

---

## 🎉 Your App is Live!

Visit your URL and test:
- ✅ Home page loads
- ✅ Enter "fitness" and generate ideas
- ✅ View landing pages
- ✅ Test waitlist form

---

## 🔒 Security Check

After deployment, verify:
- [ ] `.env.local` is NOT in GitHub (check repository)
- [ ] API key is only in Vercel dashboard
- [ ] App URL is updated in environment variables

---

## 🎨 Custom Domain (Optional)

Want a custom domain like `ideaminer.com`?

1. Buy domain (Namecheap, GoDaddy, etc.)
2. Go to Vercel Project Settings → **Domains**
3. Click **"Add"**
4. Enter your domain
5. Follow DNS configuration instructions
6. Wait 24-48 hours for DNS propagation

---

## 📊 Monitor Your App

### **Vercel Dashboard**
- View deployments
- Check build logs
- Monitor bandwidth usage
- See function invocations

### **Analytics** (Optional)
Add Vercel Analytics:
```bash
npm install @vercel/analytics
```

Then in `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

---

## 🐛 Troubleshooting

### **Build Failed**
**Error:** Module not found or Type error

**Fix:**
1. Check build logs in Vercel
2. Test locally: `npm run build`
3. Fix errors
4. Push to GitHub: `git push`
5. Vercel auto-redeploys

### **API Key Not Working**
**Error:** "Missing Authentication header"

**Fix:**
1. Go to Project Settings → Environment Variables
2. Verify `OPENROUTER_API_KEY` is set correctly
3. No extra spaces or quotes
4. Click "Redeploy"

### **App Loads But Ideas Don't Generate**
**Fix:**
1. Check browser console for errors
2. Verify OpenRouter has credits: https://openrouter.ai/credits
3. Check Vercel function logs

### **Waitlist Not Saving**
**Expected:** JSON files don't persist on Vercel (serverless)

**Fix for Production:**
- Use Vercel Postgres
- Or external database (Supabase, PlanetScale)
- For now: Waitlist works but resets on redeploy

---

## 💰 Costs

### **Vercel (Free Tier)**
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Automatic HTTPS
- ✅ Serverless functions
- **Cost:** $0/month

### **OpenRouter API**
- ~$0.10-0.20 per idea generation
- Your current credit: Check at https://openrouter.ai/
- **Estimated:** $5-10/month for moderate use

### **Total Monthly Cost**
- **MVP:** $0-10/month
- **With traffic:** $10-50/month

---

## 🚀 Post-Deployment Checklist

After deploying:
- [ ] Test idea generation on live site
- [ ] Share URL with friends for feedback
- [ ] Monitor OpenRouter API usage
- [ ] Set up analytics (optional)
- [ ] Add custom domain (optional)
- [ ] Plan next features based on feedback

---

## 📈 Next Steps

### **Week 1: Monitor & Fix**
- Watch for errors in Vercel logs
- Monitor OpenRouter costs
- Fix any bugs users report

### **Week 2: Enhance**
- Add database for persistent storage
- Implement rate limiting
- Add analytics
- Improve error handling

### **Week 3: Grow**
- Share on Twitter, Reddit, Product Hunt
- Collect user feedback
- Add requested features
- Consider monetization

---

## 🎯 Quick Reference

**Your GitHub:** https://github.com/gentlyawesome/ideaminer
**Vercel Dashboard:** https://vercel.com/dashboard
**OpenRouter Dashboard:** https://openrouter.ai/

**Environment Variables:**
```
OPENROUTER_API_KEY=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
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

---

## 🎉 You're Ready!

Go to https://vercel.com and click "Add New Project" to get started!

**Estimated time:** 5 minutes
**Difficulty:** Easy
**Result:** Live AI startup idea generator! 🚀

---

**Questions?** Check Vercel docs: https://vercel.com/docs
**Need help?** Vercel has great support and community forums.

Good luck with your launch! 🎊
