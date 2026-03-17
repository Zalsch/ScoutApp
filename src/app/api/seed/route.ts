import { getDb } from '@/lib/db';
import { TEAMS } from '@/data/teams';
import { NextResponse } from 'next/server';

export async function POST() {
  const sql = getDb();

  try {
    await sql`
      CREATE TABLE IF NOT EXISTS teams (
        team_number INTEGER PRIMARY KEY,
        team_name VARCHAR(255) NOT NULL,
        balls_stored INTEGER DEFAULT 0,
        auto_points INTEGER DEFAULT 0,
        balls_per_second DECIMAL(4,1) DEFAULT 0.0
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS matches (
        id SERIAL PRIMARY KEY,
        match_number INTEGER NOT NULL UNIQUE,
        red_score INTEGER NOT NULL DEFAULT 0,
        blue_score INTEGER NOT NULL DEFAULT 0,
        winner VARCHAR(4) NOT NULL CHECK (winner IN ('red', 'blue')),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS match_teams (
        id SERIAL PRIMARY KEY,
        match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
        team_number INTEGER NOT NULL REFERENCES teams(team_number),
        alliance VARCHAR(4) NOT NULL CHECK (alliance IN ('red', 'blue')),
        full_shot INTEGER NOT NULL DEFAULT 0,
        mid_shot INTEGER NOT NULL DEFAULT 0,
        low_shot INTEGER NOT NULL DEFAULT 0
      )
    `;

    await sql`CREATE INDEX IF NOT EXISTS idx_match_teams_team ON match_teams(team_number)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_match_teams_match ON match_teams(match_id)`;

    for (const team of TEAMS) {
      await sql`
        INSERT INTO teams (team_number, team_name)
        VALUES (${team.team_number}, ${team.team_name})
        ON CONFLICT (team_number) DO NOTHING
      `;
    }

    return NextResponse.json({ success: true, message: `${TEAMS.length} teams seeded` });
  } catch (error: unknown) {
    console.error('Seed error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: 'Seed failed', detail: message }, { status: 500 });
  }
}
