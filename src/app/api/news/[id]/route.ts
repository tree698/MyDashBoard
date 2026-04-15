import { NextResponse } from 'next/server';
import { getArticleById } from '@/lib/server/newsRepository';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const row = await getArticleById(id);
    return NextResponse.json(row);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
