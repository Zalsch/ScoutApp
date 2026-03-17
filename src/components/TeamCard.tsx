'use client';

import { useState } from 'react';
import { TeamWithAverages } from '@/types';

interface TeamCardProps {
  team: TeamWithAverages;
  onUpdate: () => void;
}

export default function TeamCard({ team, onUpdate }: TeamCardProps) {
  const [ballsStored, setBallsStored] = useState(team.balls_stored || 0);
  const [autoPoints, setAutoPoints] = useState(team.auto_points || 0);
  const [ballsPerSecond, setBallsPerSecond] = useState(team.balls_per_second || 0);
  const [saving, setSaving] = useState(false);

  const handleUpdate = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/teams/${team.team_number}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          balls_stored: ballsStored,
          auto_points: autoPoints,
          balls_per_second: ballsPerSecond,
        }),
      });
      if (res.ok) {
        onUpdate();
      }
    } catch (err) {
      console.error('Update failed:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 custom-card-shadow hover:border-brand-blue/50 transition-colors">
      <div className="h-20 w-full bg-slate-700 relative flex items-end">
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 p-4">
          <h2 className="text-lg font-bold text-white">
            Team {team.team_number} - {team.team_name}
          </h2>
        </div>
      </div>

      <div className="p-5 space-y-6">
        <div className="grid grid-cols-1 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase text-slate-400">Balls Stored</label>
            <input
              type="number"
              value={ballsStored}
              onChange={(e) => setBallsStored(Number(e.target.value))}
              className="bg-slate-900 border border-slate-700 rounded p-2 text-slate-200 focus:ring-brand-blue focus:border-brand-blue"
              placeholder="0"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase text-slate-400">Auto Points</label>
            <input
              type="number"
              value={autoPoints}
              onChange={(e) => setAutoPoints(Number(e.target.value))}
              className="bg-slate-900 border border-slate-700 rounded p-2 text-slate-200 focus:ring-brand-blue focus:border-brand-blue"
              placeholder="0"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase text-slate-400">Balls per Second</label>
            <input
              type="number"
              step="0.1"
              value={ballsPerSecond}
              onChange={(e) => setBallsPerSecond(Number(e.target.value))}
              className="bg-slate-900 border border-slate-700 rounded p-2 text-slate-200 focus:ring-brand-blue focus:border-brand-blue"
              placeholder="0.0"
            />
          </div>
        </div>

        <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
          <h3 className="text-xs font-bold text-brand-blue mb-3 flex items-center gap-2">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            MATCH ORTALAMALARI
            {team.match_count > 0 && (
              <span className="text-slate-500 font-normal">({team.match_count} mac)</span>
            )}
          </h3>
          <div className="grid grid-cols-3 text-center gap-2">
            <div className="flex flex-col">
              <span className="text-slate-500 text-[10px] uppercase">Full Shot</span>
              <span className="text-lg font-mono font-semibold text-slate-200">
                {Number(team.avg_full_shot).toFixed(1)}
              </span>
            </div>
            <div className="flex flex-col border-x border-slate-700">
              <span className="text-slate-500 text-[10px] uppercase">Mid Shot</span>
              <span className="text-lg font-mono font-semibold text-slate-200">
                {Number(team.avg_mid_shot).toFixed(1)}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-500 text-[10px] uppercase">Low Shot</span>
              <span className="text-lg font-mono font-semibold text-slate-200">
                {Number(team.avg_low_shot).toFixed(1)}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleUpdate}
          disabled={saving}
          className="w-full bg-slate-700 hover:bg-brand-blue text-white font-medium py-2 rounded transition-colors text-sm disabled:opacity-50"
        >
          {saving ? 'Kaydediliyor...' : 'Veriyi Guncelle'}
        </button>
      </div>
    </section>
  );
}
