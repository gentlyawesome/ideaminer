# 🚀 IdeaMiner - AI-Powered Startup Idea Generator

Turn any market into 3 validated startup ideas in 60 seconds. Powered by AI.

## ✨ Features

- **AI-Powered Idea Generation**: Uses OpenRouter API to generate unique startup ideas
- **Pain Point Analysis**: Automatically identifies market pain points
- **Landing Page Generator**: Creates beautiful landing pages for each idea
- **Waitlist System**: Collect emails from interested users
- **Simple MVP**: No database required - uses JSON file storage

## 🛠️ Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **OpenRouter API** (AI)
- **Axios** (HTTP client)
- **Cheerio** (Web scraping)

## 📦 Installation

### Prerequisites

- Node.js 18+ installed
- OpenRouter API key ([Get one here](https://openrouter.ai/))

### Setup Steps

1. **Clone the repository**
   ```bash
   cd ideaminer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Edit `.env.local` and add your OpenRouter API key:
   ```env
   OPENROUTER_API_KEY=your_actual_api_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 How It Works

### User Flow

1. **Enter a Market/Niche** - User inputs a market (e.g., "fitness", "remote work")
2. **AI Processing** - System analyzes the market and identifies pain points
3. **Idea Generation** - AI generates 3 unique startup ideas with features
4. **Landing Pages** - Each idea gets a complete landing page preview
5. **Waitlist** - Users can join the waitlist for ideas they like

### Technical Flow

```
User Input → Pain Point Extraction → Idea Generation → Landing Page Creation → Results Display
```

## 📁 Project Structure

```
ideaminer/
├── app/
│   ├── api/
│   │   ├── generate/route.ts      # Main idea generation endpoint
│   │   └── waitlist/route.ts      # Waitlist management
│   ├── results/page.tsx           # Results display page
│   ├── preview/[id]/page.tsx      # Landing page preview
│   ├── page.tsx                   # Home page
│   └── layout.tsx                 # Root layout
├── lib/
│   ├── openrouter.ts              # OpenRouter API client
│   └── reddit.ts                  # Pain point extraction
├── types/
│   └── index.ts                   # TypeScript interfaces
├── data/                          # JSON storage (auto-created)
│   ├── results-*.json             # Generated ideas
│   └── waitlist.json              # Waitlist entries
└── components/                    # React components (future)
```

## 🔑 API Endpoints

### POST `/api/generate`

Generate startup ideas for a niche.

**Request:**
```json
{
  "niche": "fitness"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "niche": "fitness",
    "ideas": [...],
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
```

### POST `/api/waitlist`

Add email to waitlist.

**Request:**
```json
{
  "email": "user@example.com",
  "ideaId": "123456-0",
  "ideaName": "FitTrack AI"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully added to waitlist"
}
```

### GET `/api/waitlist`

Get all waitlist entries.

**Response:**
```json
{
  "waitlist": [...],
  "count": 42
}
```

## 🎨 Customization

### Change AI Model

Edit `lib/openrouter.ts`:

```typescript
export async function callOpenRouter(
  prompt: string, 
  model: string = 'anthropic/claude-3.5-sonnet' // Change this
) {
  // ...
}
```

Available models:
- `anthropic/claude-3.5-sonnet` (default)
- `openai/gpt-4`
- `openai/gpt-4-turbo`
- `meta-llama/llama-3.1-70b-instruct`

### Modify Prompts

Edit the prompts in `lib/openrouter.ts` and `lib/reddit.ts` to customize the AI output.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your repository
   - Add environment variables:
     - `OPENROUTER_API_KEY`
     - `NEXT_PUBLIC_APP_URL` (your Vercel URL)

3. **Deploy**
   - Click "Deploy"
   - Done! 🎉

### Environment Variables for Production

```env
OPENROUTER_API_KEY=your_production_api_key
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

## 📊 Data Storage

This MVP uses JSON file storage in the `data/` directory:

- `results-{timestamp}.json` - Generated ideas
- `waitlist.json` - Waitlist entries

**Note:** For production, consider migrating to a database (PostgreSQL, MongoDB, etc.)

## 🔧 Troubleshooting

### "OPENROUTER_API_KEY is not set"

Make sure you've created `.env.local` and added your API key.

### "Failed to generate ideas"

Check your OpenRouter API key and account credits at [openrouter.ai](https://openrouter.ai)

### Ideas taking too long

The AI generation typically takes 30-60 seconds. If it's slower:
- Check your internet connection
- Try a faster model (e.g., `openai/gpt-3.5-turbo`)

## 🎯 Future Enhancements

- [ ] Add database (Prisma + PostgreSQL)
- [ ] Real Reddit scraping
- [ ] Demand validation (SerpAPI)
- [ ] Export ideas as PDF
- [ ] MVP code generator
- [ ] User authentication
- [ ] Idea history
- [ ] Share ideas via URL

## 📝 License

MIT License - feel free to use this for your own projects!

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit PRs.

## 💡 Example Use Cases

- **Entrepreneurs**: Validate market ideas quickly
- **Developers**: Generate SaaS ideas to build
- **Marketers**: Understand market pain points
- **Investors**: Discover emerging opportunities

## 🌟 Credits

Built with:
- [Next.js](https://nextjs.org/)
- [OpenRouter](https://openrouter.ai/)
- [TailwindCSS](https://tailwindcss.com/)

---

**Made with ❤️ by the IdeaMiner team**

Need help? Open an issue or reach out!
