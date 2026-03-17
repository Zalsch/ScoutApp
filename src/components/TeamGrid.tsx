'use client';

import { TeamWithAverages } from '@/types';
import TeamCard from './TeamCard';

interface TeamGridProps {
  teams: TeamWithAverages[];
  onUpdate: () => void;
}

export default function TeamGrid({ teams, onUpdate }: TeamGridProps) {
  if (teams.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        <p className="text-lg">Takim bulunamadi.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {teams.map((team) => (
        <TeamCard key={team.team_number} team={team} onUpdate={onUpdate} />
      ))}
    </div>
  );
}
