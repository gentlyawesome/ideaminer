import { NextRequest, NextResponse } from 'next/server';
import { scrapeRedditPainPoints } from '@/lib/reddit';
import { generateIdeas } from '@/lib/openrouter';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { StartupIdea } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { niche } = await request.json();

    if (!niche || typeof niche !== 'string') {
      return NextResponse.json(
        { error: 'Niche is required and must be a string' },
        { status: 400 }
      );
    }

    console.log(`🚀 Starting idea generation for niche: ${niche}`);

    // Step 1: Extract pain points (using AI for MVP)
    console.log('📊 Step 1: Extracting pain points...');
    const painPoints = await scrapeRedditPainPoints(niche);
    console.log(`✅ Found ${painPoints.length} pain points`);

    // Step 2: Generate startup ideas
    console.log('💡 Step 2: Generating startup ideas...');
    const ideasResponse = await generateIdeas(niche, painPoints);
    
    // Add unique IDs to each idea
    const ideas: StartupIdea[] = ideasResponse.ideas.map((idea: any, index: number) => ({
      ...idea,
      id: `${Date.now()}-${index}`,
    }));

    console.log(`✅ Generated ${ideas.length} startup ideas`);

    // Step 3: Save to JSON file
    const timestamp = new Date().toISOString();
    const result = {
      niche,
      ideas,
      timestamp,
    };

    // Ensure data directory exists
    const dataDir = join(process.cwd(), 'data');
    if (!existsSync(dataDir)) {
      mkdirSync(dataDir, { recursive: true });
    }

    // Save to file
    const filename = `results-${Date.now()}.json`;
    const filepath = join(dataDir, filename);
    writeFileSync(filepath, JSON.stringify(result, null, 2));

    console.log(`✅ Results saved to ${filename}`);

    return NextResponse.json({
      success: true,
      data: result,
      filename,
    });
  } catch (error: any) {
    console.error('❌ Error generating ideas:', error);
    return NextResponse.json(
      { 
        error: 'Failed to generate ideas', 
        details: error.message 
      },
      { status: 500 }
    );
  }
}
