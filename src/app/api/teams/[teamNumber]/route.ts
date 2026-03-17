import { getDb } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ teamNumber: string }> }
) {
  const sql = getDb();
  const { teamNumber } = await params;
  const body = await request.json();

  try {
    await sql`
      UPDATE teams
      SET balls_stored = ${body.balls_stored},
          auto_points = ${body.auto_points},
          balls_per_second = ${body.balls_per_second}
      WHERE team_number = ${parseInt(teamNumber)}
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Team update error:', error);
    return NextResponse.json({ error: 'Failed to update team' }, { status: 500 });
  }
}
