export interface Team {
  team_number: number;
  team_name: string;
  balls_stored: number;
  auto_points: number;
  balls_per_second: number;
}

export interface TeamWithAverages extends Team {
  avg_full_shot: number;
  avg_mid_shot: number;
  avg_low_shot: number;
  match_count: number;
}

export interface Match {
  id: number;
  match_number: number;
  red_score: number;
  blue_score: number;
  winner: 'red' | 'blue';
  created_at: string;
}

export interface MatchTeam {
  id: number;
  match_id: number;
  team_number: number;
  alliance: 'red' | 'blue';
  full_shot: number;
  mid_shot: number;
  low_shot: number;
}

export interface MatchWithTeams extends Match {
  teams: MatchTeam[];
}

export interface MatchFormTeam {
  team_number: number | '';
  full_shot: number;
  mid_shot: number;
  low_shot: number;
}

export interface MatchFormData {
  match_number: number | '';
  red_teams: [MatchFormTeam, MatchFormTeam, MatchFormTeam];
  blue_teams: [MatchFormTeam, MatchFormTeam, MatchFormTeam];
  red_score: number | '';
  blue_score: number | '';
  winner: 'red' | 'blue' | '';
}
