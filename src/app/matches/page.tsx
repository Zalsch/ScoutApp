'use client';

import { useState, useEffect, useCallback } from 'react';
import { MatchWithTeams, Team } from '@/types';
import MatchCard from '@/components/MatchCard';
import MatchModal from '@/components/MatchModal';
import FAB from '@/components/FAB';

export default function MatchesPage() {
  const [matches, setMatches] = useState<MatchWithTeams[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchMatches = useCallback(async () => {
    try {
      const res = await fetch('/api/matches');
      if (res.ok) {
        const data = await res.json();
        setMatches(data);
      }
    } catch (err) {
      console.error('Failed to fetch matches:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTeams = useCallback(async () => {
    try {
      const res = await fetch('/api/teams');
      if (res.ok) {
        const data = await res.json();
        setTeams(data);
      }
    } catch (err) {
      console.error('Failed to fetch teams:', err);
    }
  }, []);

  useEffect(() => {
    fetchMatches();
    fetchTeams();
  }, [fetchMatches, fetchTeams]);

  const handleDelete = async (id: number) => {
    if (!confirm('Bu maci silmek istediginize emin misiniz?')) return;

    try {
      const res = await fetch(`/api/matches/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchMatches();
      }
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  return (
    <main className="max-w-4xl mx-auto p-4 pb-24">
      <header className="mb-6">
        <h2 className="text-2xl font-bold">Mac Gecmisi</h2>
        <p className="text-slate-400 text-sm">Siralama maclarini inceleyin ve yeni mac ekleyin.</p>
      </header>

      {loading ? (
        <div className="text-center py-12 text-slate-500">
          <p className="text-lg">Yukluyor...</p>
        </div>
      ) : matches.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          <p className="text-lg">Henuz mac girilmedi.</p>
          <p className="text-sm mt-2">Sag alttaki + butonuna tiklayarak yeni mac ekleyebilirsiniz.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {matches.map((match) => (
            <MatchCard key={match.id} match={match} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <FAB onClick={() => setModalOpen(true)} />

      <MatchModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSaved={fetchMatches}
        teams={teams}
      />
    </main>
  );
}
