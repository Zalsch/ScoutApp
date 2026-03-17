'use client';

import { MatchWithTeams } from '@/types';

interface MatchCardProps {
  match: MatchWithTeams;
  onDelete: (id: number) => void;
}

export default function MatchCard({ match, onDelete }: MatchCardProps) {
  const redTeams = match.teams.filter((t) => t.alliance === 'red');
  const blueTeams = match.teams.filter((t) => t.alliance === 'blue');

  return (
    <article className="bg-bg-card rounded-xl border border-slate-700 overflow-hidden shadow-lg">
      <div className="flex justify-between items-center p-4 bg-slate-800/50 border-b border-slate-700">
        <span className="font-bold">Mac #{match.match_number}</span>
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              match.winner === 'blue'
                ? 'bg-alliance-blue text-white'
                : 'bg-alliance-red text-white'
            }`}
          >
            {match.winner === 'blue' ? 'Blue Alliance Win' : 'Red Alliance Win'}
          </span>
          <button
            onClick={() => onDelete(match.id)}
            className="text-slate-500 hover:text-red-400 transition-colors p-1"
            title="Maci sil"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <div className="p-4 flex justify-between items-center">
        <div className="flex flex-col items-center">
          <span className="text-3xl font-black text-alliance-red">{match.red_score}</span>
          <span className="text-[10px] uppercase text-slate-500 font-bold">Red Alliance</span>
        </div>

        <div className="flex gap-4">
          <div className="flex flex-col text-center">
            <span className="text-xs text-slate-500 mb-1">Red Teams</span>
            <span className="text-sm font-mono">
              {redTeams.map((t) => t.team_number).join(', ')}
            </span>
            <div className="mt-1 text-[10px] text-slate-500">
              {redTeams.map((t) => (
                <div key={t.id}>
                  #{t.team_number}: {t.full_shot}F / {t.mid_shot}M / {t.low_shot}L
                </div>
              ))}
            </div>
          </div>

          <div className="w-px bg-slate-700 h-16 self-center"></div>

          <div className="flex flex-col text-center">
            <span className="text-xs text-slate-500 mb-1">Blue Teams</span>
            <span className="text-sm font-mono">
              {blueTeams.map((t) => t.team_number).join(', ')}
            </span>
            <div className="mt-1 text-[10px] text-slate-500">
              {blueTeams.map((t) => (
                <div key={t.id}>
                  #{t.team_number}: {t.full_shot}F / {t.mid_shot}M / {t.low_shot}L
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-3xl font-black text-alliance-blue">{match.blue_score}</span>
          <span className="text-[10px] uppercase text-slate-500 font-bold">Blue Alliance</span>
        </div>
      </div>
    </article>
  );
}
