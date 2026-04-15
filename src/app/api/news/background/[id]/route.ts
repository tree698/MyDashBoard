import { NextResponse } from 'next/server';
import { updateBackground } from '@/lib/server/newsRepository';

type Body = { background?: string };

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as Body;
    const background = body.background ?? '';
    const result = await updateBackground(id, background);
    return NextResponse.json({
      message: 'Background updated',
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
