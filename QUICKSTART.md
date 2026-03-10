# 🚀 Quick Start Guide

Get IdeaMiner running in 3 minutes!

## Step 1: Get Your OpenRouter API Key

1. Go to [https://openrouter.ai/](https://openrouter.ai/)
2. Sign up for a free account
3. Add credits ($5 minimum recommended)
4. Go to "Keys" section
5. Create a new API key
6. Copy the key (starts with `sk-or-...`)

## Step 2: Configure Environment

Open `.env.local` and replace the placeholder:

```env
OPENROUTER_API_KEY=sk-or-v1-your-actual-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Step 3: Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Step 4: Generate Your First Idea

1. Enter a market (e.g., "fitness", "remote work", "pet care")
2. Click "Generate Startup Ideas"
3. Wait ~60 seconds
4. View your 3 startup ideas!
5. Click "View Landing Page" to see the full preview
6. Join the waitlist to test the form

## 🎉 That's It!

You now have a working AI-powered startup idea generator!

## 💡 Tips

- **Try different markets**: "meal planning", "productivity", "education"
- **Check the console**: See the AI generation process in real-time
- **View generated data**: Check the `data/` folder for JSON files
- **Customize prompts**: Edit `lib/openrouter.ts` to change AI behavior

## 🐛 Troubleshooting

### Error: "OPENROUTER_API_KEY is not set"
- Make sure `.env.local` exists
- Check that the API key is correct
- Restart the dev server (`npm run dev`)

### Ideas taking too long
- Normal generation time is 30-60 seconds
- Check your internet connection
- Verify OpenRouter has credits

### "Failed to generate ideas"
- Check OpenRouter account has credits
- Try a different model in `lib/openrouter.ts`
- Check the terminal for detailed error messages

## 📊 What Gets Generated

For each market, you get:

✅ 5-7 pain points identified
✅ 3 unique startup ideas
✅ Complete landing page for each idea
✅ Features, FAQ, and CTA sections
✅ Waitlist functionality

## 🚀 Next Steps

1. **Customize the UI**: Edit components in `app/`
2. **Change AI prompts**: Modify `lib/openrouter.ts`
3. **Add features**: Check README for enhancement ideas
4. **Deploy**: Push to Vercel for free hosting

## 💰 Cost Estimate

Using Claude 3.5 Sonnet (default):
- ~$0.10-0.20 per idea generation
- $5 credit = ~25-50 generations

## 🎯 Example Markets to Try

- fitness
- remote work
- pet care
- meal planning
- productivity
- education
- mental health
- sustainable living
- freelancing
- parenting

Happy idea mining! 🎉
