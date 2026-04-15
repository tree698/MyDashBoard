import { NextResponse } from 'next/server';
import { searchByTitle } from '@/lib/server/newsRepository';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const keyword = (searchParams.get('keyword') ?? '').trim();
    if (!keyword) {
      return NextResponse.json({ message: 'Invalid keyword' }, { status: 400 });
    }

    const rows = await searchByTitle(keyword);
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
