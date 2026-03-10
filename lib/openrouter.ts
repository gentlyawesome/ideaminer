import axios from 'axios';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export async function callOpenRouter(prompt: string, model: string = 'anthropic/claude-3.5-sonnet') {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not set in environment variables');
  }

  try {
    const response = await axios.post(
      OPENROUTER_API_URL,
      {
        model: model,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
          'X-Title': 'IdeaMiner',
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error: any) {
    console.error('OpenRouter API Error:', error.response?.data || error.message);
    throw new Error(`OpenRouter API failed: ${error.response?.data?.error?.message || error.message}`);
  }
}

export async function generateIdeas(niche: string, painPoints: string[]) {
  const prompt = `You are a startup idea generator. Given the niche "${niche}" and these pain points:

${painPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}

Generate 3 unique startup ideas that solve these pain points. For each idea, create:
- A catchy name
- A compelling tagline (one sentence)
- A detailed description (2-3 sentences)
- 5 key features
- Which pain points it addresses
- Complete landing page content including:
  * Hero section (headline, subheadline, CTA text)
  * Problem section (title, description, list of pain points)
  * Solution section (title, description, how it works in 3-4 steps)
  * Features section (4-5 features with icons, titles, descriptions)
  * FAQ section (5-7 common questions with answers)
  * Final CTA text

Return ONLY valid JSON in this exact format (no markdown, no code blocks):
{
  "ideas": [
    {
      "name": "string",
      "tagline": "string",
      "description": "string",
      "features": ["string"],
      "painPoints": ["string"],
      "landingPage": {
        "hero": {
          "headline": "string",
          "subheadline": "string",
          "cta": "string"
        },
        "problem": {
          "title": "string",
          "description": "string",
          "painPoints": ["string"]
        },
        "solution": {
          "title": "string",
          "description": "string",
          "howItWorks": ["string"]
        },
        "features": [
          {
            "icon": "emoji",
            "title": "string",
            "description": "string"
          }
        ],
        "faq": [
          {
            "question": "string",
            "answer": "string"
          }
        ],
        "cta": "string"
      }
    }
  ]
}`;

  const response = await callOpenRouter(prompt);
  
  // Clean up response - remove markdown code blocks if present
  let cleanedResponse = response.trim();
  if (cleanedResponse.startsWith('```json')) {
    cleanedResponse = cleanedResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '');
  } else if (cleanedResponse.startsWith('```')) {
    cleanedResponse = cleanedResponse.replace(/```\n?/g, '');
  }
  
  return JSON.parse(cleanedResponse);
}
