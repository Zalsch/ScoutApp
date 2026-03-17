'use client';

import { useState } from 'react';
import { Team, MatchFormData, MatchFormTeam } from '@/types';

interface MatchModalProps {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  teams: Team[];
}

const emptyTeam = (): MatchFormTeam => ({
  team_number: '',
  full_shot: 0,
  mid_shot: 0,
  low_shot: 0,
});

const initialForm = (): MatchFormData => ({
  match_number: '',
  red_teams: [emptyTeam(), emptyTeam(), emptyTeam()],
  blue_teams: [emptyTeam(), emptyTeam(), emptyTeam()],
  red_score: '',
  blue_score: '',
  winner: '',
});

export default function MatchModal({ open, onClose, onSaved, teams }: MatchModalProps) {
  const [form, setForm] = useState<MatchFormData>(initialForm());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const updateAllianceTeam = (
    alliance: 'red' | 'blue',
    index: number,
    field: keyof MatchFormTeam,
    value: number | string
  ) => {
    setForm((prev) => {
      const key = alliance === 'red' ? 'red_teams' : 'blue_teams';
      const updated = [...prev[key]] as [MatchFormTeam, MatchFormTeam, MatchFormTeam];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, [key]: updated };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.match_number || !form.winner || form.red_score === '' || form.blue_score === '') {
      setError('Mac numarasi, skorlar ve kazanan secilmeli.');
      return;
    }

    const allTeams = [
      ...form.red_teams.map((t) => ({ ...t, alliance: 'red' as const })),
      ...form.blue_teams.map((t) => ({ ...t, alliance: 'blue' as const })),
    ];

    if (allTeams.some((t) => !t.team_number)) {
      setError('Tum takim numaralari girilmeli.');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/matches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          match_number: form.match_number,
          red_score: form.red_score,
          blue_score: form.blue_score,
          winner: form.winner,
          teams: allTeams.map((t) => ({
            team_number: Number(t.team_number),
            alliance: t.alliance,
            full_shot: t.full_shot,
            mid_shot: t.mid_shot,
            low_shot: t.low_shot,
          })),
        }),
      });

      if (res.ok) {
        setForm(initialForm());
        onSaved();
        onClose();
      } else {
        const data = await res.json();
        setError(data.error || 'Kayit basarisiz.');
      }
    } catch {
      setError('Bir hata olustu.');
    } finally {
      setSaving(false);
    }
  };

  const renderTeamInputs = (alliance: 'red' | 'blue', index: number) => {
    const key = alliance === 'red' ? 'red_teams' : 'blue_teams';
    const team = form[key][index];
    const borderColor = alliance === 'red' ? 'border-red-900/30' : 'border-blue-900/30';
    const textColor = alliance === 'red' ? 'text-alliance-red' : 'text-alliance-blue';

    return (
      <div key={`${alliance}-${index}`} className={`bg-slate-800/40 p-4 rounded-xl border ${borderColor}`}>
        <select
          value={team.team_number}
          onChange={(e) => updateAllianceTeam(alliance, index, 'team_number', e.target.value ? Number(e.target.value) : '')}
          className={`w-full mb-3 bg-slate-900 border border-slate-700 rounded-md p-2 font-bold ${textColor}`}
        >
          <option value="">Takim Sec...</option>
          {teams.map((t) => (
            <option key={t.team_number} value={t.team_number}>
              #{t.team_number} - {t.team_name}
            </option>
          ))}
        </select>
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center">
            <label className="text-[10px] text-slate-400 uppercase font-bold">Full</label>
            <input
              type="number"
              value={team.full_shot}
              onChange={(e) => updateAllianceTeam(alliance, index, 'full_shot', Number(e.target.value))}
              className="w-full text-center bg-slate-900 border border-slate-700 rounded-md py-2 text-slate-200"
            />
          </div>
          <div className="text-center">
            <label className="text-[10px] text-slate-400 uppercase font-bold">Mid</label>
            <input
              type="number"
              value={team.mid_shot}
              onChange={(e) => updateAllianceTeam(alliance, index, 'mid_shot', Number(e.target.value))}
              className="w-full text-center bg-slate-900 border border-slate-700 rounded-md py-2 text-slate-200"
            />
          </div>
          <div className="text-center">
            <label className="text-[10px] text-slate-400 uppercase font-bold">Low</label>
            <input
              type="number"
              value={team.low_shot}
              onChange={(e) => updateAllianceTeam(alliance, index, 'low_shot', Number(e.target.value))}
              className="w-full text-center bg-slate-900 border border-slate-700 rounded-md py-2 text-slate-200"
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto">
      <div className="flex items-end sm:items-center justify-center min-h-full p-4 text-center sm:p-0">
        <div className="fixed inset-0 bg-black/75 modal-overlay" onClick={onClose}></div>
        <div className="relative bg-bg-card rounded-t-2xl sm:rounded-2xl text-left shadow-2xl transform sm:my-8 sm:max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-700">
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-center sticky top-0 bg-bg-card z-10">
            <h3 className="text-xl font-bold text-white">Yeni Mac Girisi</h3>
            <button className="text-slate-400 hover:text-white" onClick={onClose}>
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form className="p-6 space-y-8" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-900/30 border border-red-700 rounded-lg p-3 text-red-300 text-sm">
                {error}
              </div>
            )}

            {/* Match Number */}
            <section>
              <label className="block text-sm font-medium text-slate-400 mb-2">Mac Numarasi</label>
              <input
                type="number"
                value={form.match_number}
                onChange={(e) => setForm({ ...form, match_number: e.target.value ? Number(e.target.value) : '' })}
                className="w-full md:w-1/2 bg-slate-800 border border-slate-600 rounded-lg py-3 px-4 text-slate-200 focus:ring-2 focus:ring-brand-blue"
                placeholder="ornek: 42"
              />
            </section>

            {/* Alliance Teams */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* RED */}
              <section className="space-y-4">
                <h4 className="text-lg font-bold text-alliance-red flex items-center gap-2">
                  <span className="w-3 h-3 bg-alliance-red rounded-full"></span>
                  Red Alliance
                </h4>
                <div className="space-y-6">
                  {[0, 1, 2].map((i) => renderTeamInputs('red', i))}
                </div>
              </section>

              {/* BLUE */}
              <section className="space-y-4">
                <h4 className="text-lg font-bold text-alliance-blue flex items-center gap-2">
                  <span className="w-3 h-3 bg-alliance-blue rounded-full"></span>
                  Blue Alliance
                </h4>
                <div className="space-y-6">
                  {[0, 1, 2].map((i) => renderTeamInputs('blue', i))}
                </div>
              </section>
            </div>

            {/* Match Result */}
            <section className="border-t border-slate-700 pt-8">
              <h4 className="text-lg font-bold mb-4 text-center">Mac Sonucu</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                <div>
                  <label className="block text-sm font-medium text-alliance-red mb-2 text-center">Red Alliance Skor</label>
                  <input
                    type="number"
                    value={form.red_score}
                    onChange={(e) => setForm({ ...form, red_score: e.target.value ? Number(e.target.value) : '' })}
                    className="w-full text-3xl font-bold text-center bg-slate-800 border border-slate-600 rounded-xl py-4 text-slate-200"
                    placeholder="0"
                  />
                </div>
                <div className="flex flex-col items-center">
                  <label className="block text-sm font-medium text-slate-400 mb-2">Kazanan</label>
                  <div className="inline-flex p-1 bg-slate-800 rounded-xl border border-slate-700 w-full">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, winner: 'red' })}
                      className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all duration-200 uppercase tracking-tighter ${
                        form.winner === 'red'
                          ? 'bg-alliance-red text-white shadow-inner'
                          : 'text-slate-500'
                      }`}
                    >
                      Red
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, winner: 'blue' })}
                      className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all duration-200 uppercase tracking-tighter ${
                        form.winner === 'blue'
                          ? 'bg-alliance-blue text-white shadow-inner'
                          : 'text-slate-500'
                      }`}
                    >
                      Blue
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-alliance-blue mb-2 text-center">Blue Alliance Skor</label>
                  <input
                    type="number"
                    value={form.blue_score}
                    onChange={(e) => setForm({ ...form, blue_score: e.target.value ? Number(e.target.value) : '' })}
                    className="w-full text-3xl font-bold text-center bg-slate-800 border border-slate-600 rounded-xl py-4 text-slate-200"
                    placeholder="0"
                  />
                </div>
              </div>
            </section>

            {/* Actions */}
            <div className="flex gap-4 pt-6">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-4 bg-slate-800 text-slate-400 rounded-xl font-bold hover:bg-slate-700 transition-colors"
              >
                Iptal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 py-4 bg-alliance-blue text-white rounded-xl font-bold hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20 disabled:opacity-50"
              >
                {saving ? 'Kaydediliyor...' : 'Maci Kaydet'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
