# ✅ Testing Checklist

## Before Testing

- [ ] OpenRouter API key added to `.env.local`
- [ ] Dev server running (`npm run dev`)
- [ ] Browser open at http://localhost:3000

## Test 1: Home Page ✅

1. Open http://localhost:3000
2. You should see:
   - ✅ "🚀 IdeaMiner" title
   - ✅ Input field for market/niche
   - ✅ "Generate Startup Ideas" button
   - ✅ Example buttons (fitness, remote work, etc.)
   - ✅ Three feature cards at bottom

## Test 2: Generate Ideas 🚀

1. Enter "fitness" in the input field
2. Click "Generate Startup Ideas"
3. Wait ~60 seconds (watch the loading spinner)
4. Check terminal for progress:
   ```
   🚀 Starting idea generation for niche: fitness
   📊 Step 1: Extracting pain points...
   ✅ Found 5 pain points
   💡 Step 2: Generating startup ideas...
   ✅ Generated 3 startup ideas
   ```
5. You should be redirected to `/results` page

## Test 3: Results Page 📊

On the results page, verify:
- [ ] Page title shows "💡 Your Startup Ideas"
- [ ] Shows "For the fitness market"
- [ ] Displays 3 idea cards
- [ ] Each card has:
  - [ ] Idea number
  - [ ] Name
  - [ ] Tagline
  - [ ] Description
  - [ ] Key features (3 shown)
  - [ ] "View Landing Page →" button
- [ ] Pain points section at bottom
- [ ] "Generate More Ideas" button

## Test 4: Landing Page Preview 🎨

1. Click "View Landing Page →" on any idea
2. Verify the landing page has:
   - [ ] Navigation bar with "Back to Results"
   - [ ] Hero section (gradient background)
   - [ ] Problem section (pain points)
   - [ ] Solution section (how it works)
   - [ ] Features section (4-5 features)
   - [ ] FAQ section (5-7 questions)
   - [ ] Waitlist form at bottom

## Test 5: Waitlist Form 📧

1. Scroll to bottom of landing page
2. Enter your email
3. Click "Join Waitlist"
4. You should see:
   - [ ] Success message "🎉 You're on the list!"
   - [ ] Confirmation text
5. Check `data/waitlist.json` file was created

## Test 6: Data Storage 💾

Check that files were created:
```bash
ls -la data/
```

You should see:
- [ ] `results-{timestamp}.json` - Generated ideas
- [ ] `waitlist.json` - Waitlist entries (if you tested form)

## Test 7: Different Markets 🔄

Try generating ideas for different markets:
- [ ] "remote work"
- [ ] "pet care"
- [ ] "meal planning"

Each should generate unique ideas!

## Common Issues & Fixes

### ❌ "Missing Authentication header"
**Fix:** Add real OpenRouter API key to `.env.local` and restart server

### ❌ "Insufficient credits"
**Fix:** Add credits at https://openrouter.ai/credits

### ❌ Ideas taking too long (>2 minutes)
**Fix:** Check internet connection, try again

### ❌ JSON parsing error
**Fix:** This is rare - the AI sometimes returns invalid JSON. Just try again.

### ❌ Waitlist form not working
**Fix:** Check browser console for errors, verify API endpoint

## Success Criteria ✅

Your app is working if:
- ✅ Can generate 3 ideas for any market
- ✅ Ideas have unique names and descriptions
- ✅ Landing pages look professional
- ✅ Waitlist form saves emails
- ✅ Data files are created in `data/` folder

## Performance Benchmarks

- **Home page load:** <1 second
- **Idea generation:** 30-90 seconds
- **Results page load:** <1 second
- **Landing page load:** <1 second
- **Waitlist submission:** <1 second

## Next Steps After Testing

1. ✅ **Customize prompts** - Edit `lib/openrouter.ts`
2. ✅ **Change colors** - Edit TailwindCSS classes
3. ✅ **Add features** - Check README for ideas
4. ✅ **Deploy** - Push to Vercel

---

**Happy testing! 🎉**

If all tests pass, you have a working AI startup idea generator!
