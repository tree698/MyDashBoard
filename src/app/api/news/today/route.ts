import { NextResponse } from 'next/server';
import { getTodayNews } from '@/lib/server/newsRepository';

export async function GET() {
  try {
    const rows = await getTodayNews();
    return NextResponse.json(rows);
  } catch (error) {
    console.error('[GET /api/news/today]', error);
    const message =
      error instanceof Error ? error.message : 'Internal Server Error';

    return NextResponse.json(
      {
        message:
          process.env.NODE_ENV === 'development'
            ? message || 'Internal Server Error'
            : 'Internal Server Error',
      },
      { status: 500 }
    );
  }
}
