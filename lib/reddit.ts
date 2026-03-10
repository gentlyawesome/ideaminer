import axios from 'axios';
import * as cheerio from 'cheerio';

export async function scrapeRedditPainPoints(niche: string): Promise<string[]> {
  try {
    // Search Google for Reddit threads about the niche
    const searchQuery = `site:reddit.com ${niche} (problem OR struggle OR issue OR frustrated OR wish OR need)`;
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;

    // For MVP, we'll use AI to generate realistic pain points based on the niche
    // In production, you'd implement actual Reddit scraping here
    const painPoints = await generatePainPointsFromNiche(niche);
    
    return painPoints;
  } catch (error) {
    console.error('Reddit scraping error:', error);
    // Fallback to generic pain points
    return [
      `Finding reliable solutions in the ${niche} space is difficult`,
      `Current ${niche} options are too expensive or complicated`,
      `Lack of personalized recommendations for ${niche}`,
      `Time-consuming to research and compare ${niche} options`,
      `No centralized platform for ${niche} needs`,
    ];
  }
}

async function generatePainPointsFromNiche(niche: string): Promise<string[]> {
  // Import here to avoid circular dependency
  const { callOpenRouter } = await import('./openrouter');
  
  const prompt = `You are analyzing the "${niche}" market. Based on common user complaints and frustrations in this space, list 5-7 specific pain points that people experience.

Format each pain point as a clear, concise statement (one sentence each). Focus on real problems people face.

Return ONLY a JSON array of strings (no markdown, no code blocks):
["pain point 1", "pain point 2", "pain point 3", "pain point 4", "pain point 5"]`;

  try {
    const response = await callOpenRouter(prompt);
    
    // Clean up response
    let cleanedResponse = response.trim();
    if (cleanedResponse.startsWith('```json')) {
      cleanedResponse = cleanedResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (cleanedResponse.startsWith('```')) {
      cleanedResponse = cleanedResponse.replace(/```\n?/g, '');
    }
    
    const painPoints = JSON.parse(cleanedResponse);
    return Array.isArray(painPoints) ? painPoints : painPoints.painPoints || [];
  } catch (error) {
    console.error('Error generating pain points:', error);
    // Fallback
    return [
      `Finding reliable solutions in the ${niche} space is difficult`,
      `Current ${niche} options are too expensive or complicated`,
      `Lack of personalized recommendations for ${niche}`,
      `Time-consuming to research and compare ${niche} options`,
      `No centralized platform for ${niche} needs`,
    ];
  }
}
