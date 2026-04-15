import { NextResponse } from 'next/server';
import { deleteArticlesByIds } from '@/lib/server/newsRepository';

type Body = { ids?: string[] };

export async function DELETE(request: Request) {
  try {
    const body = (await request.json()) as Body;
    const ids = body.ids;

    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ message: 'Invalid IDs' }, { status: 400 });
    }

    const affectedRows = await deleteArticlesByIds(ids);
    return NextResponse.json({
      message: 'Articles deleted',
      affectedRows,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
