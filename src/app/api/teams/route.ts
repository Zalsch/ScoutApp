import { getDb } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  const sql = getDb();

  try {
    const teams = await sql`
      SELECT
        t.team_number,
        t.team_name,
        t.balls_stored,
        t.auto_points,
        t.balls_per_second,
        COALESCE(ROUND(AVG(mt.full_shot)::numeric, 1), 0) as avg_full_shot,
        COALESCE(ROUND(AVG(mt.mid_shot)::numeric, 1), 0) as avg_mid_shot,
        COALESCE(ROUND(AVG(mt.low_shot)::numeric, 1), 0) as avg_low_shot,
        COUNT(mt.id)::int as match_count
      FROM teams t
      LEFT JOIN match_teams mt ON t.team_number = mt.team_number
      GROUP BY t.team_number, t.team_name, t.balls_stored, t.auto_points, t.balls_per_second
      ORDER BY t.team_number
    `;

    return NextResponse.json(teams);
  } catch (error: unknown) {
    console.error('Teams fetch error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: 'Failed to fetch teams', detail: message }, { status: 500 });
  }
}
