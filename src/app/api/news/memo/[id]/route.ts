import { NextResponse } from 'next/server';
import { updateMemo } from '@/lib/server/newsRepository';

type Body = { memo?: string };

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as Body;
    const memo = body.memo ?? '';
    const result = await updateMemo(id, memo);
    return NextResponse.json({
      message: 'Memo updated',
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
