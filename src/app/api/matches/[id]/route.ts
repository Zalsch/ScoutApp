import { getDb } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const sql = getDb();
  const { id } = await params;

  try {
    await sql`DELETE FROM matches WHERE id = ${parseInt(id)}`;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Match delete error:', error);
    return NextResponse.json({ error: 'Failed to delete match' }, { status: 500 });
  }
}
