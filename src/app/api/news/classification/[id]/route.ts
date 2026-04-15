import { NextResponse } from 'next/server';
import { updateClassification } from '@/lib/server/newsRepository';

type Body = { classification?: string };

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as Body;
    const classification = body.classification ?? '';
    const result = await updateClassification(id, classification);
    return NextResponse.json({
      message: 'Classification updated',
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
