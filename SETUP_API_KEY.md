# 🔑 Setting Up Your OpenRouter API Key

## The Error You're Seeing

```
Error: OpenRouter API failed: Missing Authentication header
```

This means the app can't find your OpenRouter API key.

## Quick Fix (2 minutes)

### Step 1: Get Your API Key

1. Go to **https://openrouter.ai/**
2. Click "Sign In" (top right)
3. Sign up with Google/GitHub (it's free!)
4. Click "Keys" in the sidebar
5. Click "Create Key"
6. Copy the key (starts with `sk-or-v1-...`)

### Step 2: Add Credits

1. Click "Credits" in sidebar
2. Add $5 minimum (recommended $10)
3. This gives you ~25-50 idea generations

### Step 3: Update .env.local

Open the file `.env.local` in the ideaminer folder and replace:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

With your actual key:

```env
OPENROUTER_API_KEY=sk-or-v1-abc123your-actual-key-here
```

**Important:** 
- Keep the `sk-or-v1-` prefix
- No quotes needed
- No spaces

### Step 4: Restart the Server

In your terminal:
1. Press `Ctrl+C` to stop the server
2. Run `npm run dev` again
3. Refresh your browser

## ✅ How to Test It Works

1. Go to http://localhost:3000
2. Enter "fitness" in the input
3. Click "Generate Startup Ideas"
4. Wait ~60 seconds
5. You should see 3 ideas!

## 💰 Cost Breakdown

- Each generation costs ~$0.10-0.20
- $5 credit = ~25-50 generations
- $10 credit = ~50-100 generations

## 🐛 Still Having Issues?

### Error: "Missing Authentication header"
- ✅ Check `.env.local` has your real API key
- ✅ Restart the dev server (`Ctrl+C` then `npm run dev`)
- ✅ Make sure there are no extra spaces in the key

### Error: "Insufficient credits"
- ✅ Add credits at https://openrouter.ai/credits

### Error: "Invalid API key"
- ✅ Generate a new key at https://openrouter.ai/keys
- ✅ Copy the entire key including `sk-or-v1-`

## 🎯 Example .env.local File

```env
# OpenRouter API Key (REPLACE THIS!)
OPENROUTER_API_KEY=sk-or-v1-1234567890abcdefghijklmnopqrstuvwxyz

# App URL (leave as is)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🚀 Once It's Working

You'll see in the terminal:
```
🚀 Starting idea generation for niche: fitness
📊 Step 1: Extracting pain points...
✅ Found 5 pain points
💡 Step 2: Generating startup ideas...
✅ Generated 3 startup ideas
✅ Results saved to results-1234567890.json
```

Then your browser will show 3 complete startup ideas!

---

**Need help?** The key must be valid and have credits. Check https://openrouter.ai/
