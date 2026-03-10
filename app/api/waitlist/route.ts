import { NextRequest, NextResponse } from 'next/server';
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { WaitlistEntry } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { email, ideaId, ideaName } = await request.json();

    if (!email || !ideaId || !ideaName) {
      return NextResponse.json(
        { error: 'Email, ideaId, and ideaName are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Create waitlist entry
    const entry: WaitlistEntry = {
      email,
      ideaId,
      ideaName,
      timestamp: new Date().toISOString(),
    };

    // Ensure data directory exists
    const dataDir = join(process.cwd(), 'data');
    if (!existsSync(dataDir)) {
      mkdirSync(dataDir, { recursive: true });
    }

    // Read existing waitlist or create new one
    const waitlistPath = join(dataDir, 'waitlist.json');
    let waitlist: WaitlistEntry[] = [];
    
    if (existsSync(waitlistPath)) {
      const data = readFileSync(waitlistPath, 'utf-8');
      waitlist = JSON.parse(data);
    }

    // Check if email already exists for this idea
    const exists = waitlist.some(
      (e) => e.email === email && e.ideaId === ideaId
    );

    if (exists) {
      return NextResponse.json(
        { error: 'Email already registered for this idea' },
        { status: 409 }
      );
    }

    // Add new entry
    waitlist.push(entry);

    // Save to file
    writeFileSync(waitlistPath, JSON.stringify(waitlist, null, 2));

    console.log(`✅ Added ${email} to waitlist for ${ideaName}`);

    return NextResponse.json({
      success: true,
      message: 'Successfully added to waitlist',
      entry,
    });
  } catch (error: any) {
    console.error('❌ Error adding to waitlist:', error);
    return NextResponse.json(
      { 
        error: 'Failed to add to waitlist', 
        details: error.message 
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const dataDir = join(process.cwd(), 'data');
    const waitlistPath = join(dataDir, 'waitlist.json');

    if (!existsSync(waitlistPath)) {
      return NextResponse.json({ waitlist: [] });
    }

    const data = readFileSync(waitlistPath, 'utf-8');
    const waitlist = JSON.parse(data);

    return NextResponse.json({ 
      waitlist,
      count: waitlist.length 
    });
  } catch (error: any) {
    console.error('❌ Error reading waitlist:', error);
    return NextResponse.json(
      { error: 'Failed to read waitlist' },
      { status: 500 }
    );
  }
}
