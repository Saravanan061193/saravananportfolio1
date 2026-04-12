import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { content } = await request.json();
    
    // Create the content string
    const stringifiedContent = JSON.stringify(content, null, 2);
    const fileContent = `export const portfolioData = ${stringifiedContent};\n`;
    
    // Write directly to content.ts
    const filePath = path.join(process.cwd(), 'src/data/content.ts');
    fs.writeFileSync(filePath, fileContent, 'utf-8');

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save' }, { status: 500 });
  }
}
