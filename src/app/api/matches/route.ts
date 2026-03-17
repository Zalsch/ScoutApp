import { getDb } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  const sql = getDb();

  try {
    const matches = await sql`
      SELECT * FROM matches ORDER BY match_number DESC
    `;

    const matchTeams = await sql`
      SELECT * FROM match_teams ORDER BY match_id
    `;

    const matchesWithTeams = matches.map((match) => ({
      ...match,
      teams: matchTeams.filter((mt) => mt.match_id === match.id),
    }));

    return NextResponse.json(matchesWithTeams);
  } catch (error) {
    console.error('Matches fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch matches' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const sql = getDb();

  try {
    const body = await request.json();
    const { match_number, red_score, blue_score, winner, teams } = body;

    const matchResult = await sql`
      INSERT INTO matches (match_number, red_score, blue_score, winner)
      VALUES (${match_number}, ${red_score}, ${blue_score}, ${winner})
      RETURNING id
    `;

    const matchId = matchResult[0].id;

    for (const team of teams) {
      await sql`
        INSERT INTO match_teams (match_id, team_number, alliance, full_shot, mid_shot, low_shot)
        VALUES (${matchId}, ${team.team_number}, ${team.alliance}, ${team.full_shot}, ${team.mid_shot}, ${team.low_shot})
      `;
    }

    return NextResponse.json({ success: true, matchId });
  } catch (error) {
    console.error('Match create error:', error);
    return NextResponse.json({ error: 'Failed to create match' }, { status: 500 });
  }
}
