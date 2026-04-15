import { NextResponse } from 'next/server';
import { updateSummary } from '@/lib/server/newsRepository';

type Body = { summary?: string };

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as Body;
    const summary = body.summary ?? '';
    const result = await updateSummary(id, summary);
    return NextResponse.json({
      message: 'Summary updated',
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
