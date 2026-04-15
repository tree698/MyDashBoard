import { NextResponse } from 'next/server';
import { updateKeyword } from '@/lib/server/newsRepository';

type Body = { keyword?: string };

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as Body;
    const keyword = body.keyword ?? '';
    const result = await updateKeyword(id, keyword);
    return NextResponse.json({
      message: 'Keyword updated',
      affectedRows: result.affectedRows,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
