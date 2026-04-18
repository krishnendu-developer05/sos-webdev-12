import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongoose';

export async function GET() {
  try {
    await dbConnect();
    return NextResponse.json({ status: 'connected', message: 'Database server is reachable' });
  } catch (error) {
    console.error('Database status error:', error);
    return NextResponse.json(
      { status: 'error', message: error instanceof Error ? error.message : 'Unable to connect to database' },
      { status: 500 }
    );
  }
}
