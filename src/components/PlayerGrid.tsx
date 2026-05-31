import { useState } from 'react';
import type { Player, Sport } from '../types';
import { SPORTS } from '../types';
import PlayerCard from './PlayerCard';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PlayerGridProps {
  players: Player[];
}

export default function PlayerGrid({ players }: PlayerGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState<Sport | 'all'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'age'>('name');

  const filtered = players
    .filter(p => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.position.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSport = selectedSport === 'all' || p.sports.includes(selectedSport);
      return matchesSearch && matchesSport;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'age') return a.age - b.age;
      return 0;
    });

  return (
    <div>
      {/* ─── Filters ─────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search athletes by name or position..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="input-premium w-full pl-10 pr-10 py-3 rounded-xl text-sm"
          />
          {searchQuery && (
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
              onClick={() => setSearchQuery('')}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} className="text-gold" />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as 'name' | 'age')}
            className="input-premium px-3 py-3 rounded-xl text-sm cursor-pointer"
          >
            <option value="name">Sort: Name</option>
            <option value="age">Sort: Age</option>
          </select>
        </div>
      </div>

      {/* Sport filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setSelectedSport('all')}
          className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide transition-all ${
            selectedSport === 'all'
              ? 'btn-gold text-black'
              : 'glass text-white/60 hover:text-white border border-white/10'
          }`}
          style={{ fontFamily: 'Rajdhani, sans-serif' }}
        >
          All Sports
        </button>
        {SPORTS.map(sport => (
          <button
            key={sport.id}
            onClick={() => setSelectedSport(sport.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide transition-all ${
              selectedSport === sport.id
                ? 'text-black font-bold'
                : 'glass text-white/50 hover:text-white border border-white/10'
            }`}
            style={{
              fontFamily: 'Rajdhani, sans-serif',
              backgroundColor: selectedSport === sport.id ? sport.color : undefined,
            }}
          >
            {sport.emoji} {sport.label}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-white/40 text-sm">
          Showing <span className="text-gold font-semibold">{filtered.length}</span> of {players.length} athletes
        </p>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-6xl mb-4">🔍</div>
          <h3
            className="text-2xl font-bold text-white/40 mb-2"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            No Athletes Found
          </h3>
          <p className="text-white/25 text-sm">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((player, idx) => (
              <motion.div
                key={player.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <PlayerCard player={player} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
