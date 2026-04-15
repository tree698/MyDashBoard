import { NextResponse } from 'next/server';
import { addArticle, type NewsRow } from '@/lib/server/newsRepository';

type AddArticleBody = Omit<NewsRow, 'id'>;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AddArticleBody;
    const insertId = await addArticle(body);

    return NextResponse.json(
      { message: 'Article added', insertId },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
