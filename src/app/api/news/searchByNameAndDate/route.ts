import { NextResponse } from 'next/server';
import { getArticlesByNameAndDate } from '@/lib/server/newsRepository';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const name = (searchParams.get('name') ?? '').trim();
    const startDate = (searchParams.get('startDate') ?? '').trim();
    const endDate = (searchParams.get('endDate') ?? '').trim();

    if (!name || !startDate || !endDate) {
      return NextResponse.json({ message: 'Invalid query' }, { status: 400 });
    }

    const rows = await getArticlesByNameAndDate(name, startDate, endDate);
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
