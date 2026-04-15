import { NextResponse } from 'next/server';
import { executeRawQuery } from '@/lib/server/newsRepository';

type Body = { query?: string };

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Body;
    const query = body.query;

    if (!query || typeof query !== 'string') {
      return NextResponse.json({ message: 'Invalid query' }, { status: 400 });
    }

    const rows = await executeRawQuery(query);
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
