'use client';

import { useState, useEffect, useCallback } from 'react';
import { TeamWithAverages } from '@/types';
import SearchBar from '@/components/SearchBar';
import TeamGrid from '@/components/TeamGrid';

export default function Home() {
  const [teams, setTeams] = useState<TeamWithAverages[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchTeams = useCallback(async () => {
    try {
      const res = await fetch('/api/teams');
      if (res.ok) {
        const data = await res.json();
        setTeams(data);
      }
    } catch (err) {
      console.error('Failed to fetch teams:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeams();
  }, [fetchTeams]);

  const filteredTeams = teams.filter((team) => {
    const term = search.toLowerCase();
    return (
      team.team_number.toString().includes(term) ||
      team.team_name.toLowerCase().includes(term)
    );
  });

  return (
    <main className="max-w-7xl mx-auto p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold">Takim Listesi</h2>
          <p className="text-slate-400 text-sm">{teams.length} takim kayitli</p>
        </div>
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500">
          <p className="text-lg">Yukluyor...</p>
        </div>
      ) : (
        <TeamGrid teams={filteredTeams} onUpdate={fetchTeams} />
      )}

      <footer className="mt-12 p-8 border-t border-slate-800 text-center text-slate-500">
        <p className="text-sm">&copy; 2025 FRC Scouting App - Developed for Team 7840 EMONER ROBOTICS</p>
      </footer>
    </main>
  );
}
