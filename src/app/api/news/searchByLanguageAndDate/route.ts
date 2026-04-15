import { NextResponse } from 'next/server';
import { getArticlesByLanguageAndDate } from '@/lib/server/newsRepository';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const language = (searchParams.get('language') ?? '').trim();
    const startDate = (searchParams.get('startDate') ?? '').trim();
    const endDate = (searchParams.get('endDate') ?? '').trim();

    if (!language || !startDate || !endDate) {
      return NextResponse.json({ message: 'Invalid query' }, { status: 400 });
    }

    const rows = await getArticlesByLanguageAndDate(language, startDate, endDate);
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
