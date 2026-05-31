import type { Player } from '../types';
import { getSportConfig } from '../types';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Trophy } from 'lucide-react';

interface SportTimelineProps {
  player: Player;
}

export default function SportTimeline({ player }: SportTimelineProps) {
  if (!player.teamHistory || player.teamHistory.length === 0) {
    return null;
  }

  const sorted = [...player.teamHistory].sort((a, b) => {
    const aYear = parseInt(a.year.split('-')[0]);
    const bYear = parseInt(b.year.split('-')[0]);
    return aYear - bYear;
  });

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Trophy size={18} className="text-gold" />
        <h3
          className="text-xl font-bold text-white"
          style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}
        >
          {player.name}'s Sports Journey
        </h3>
        <div className="flex-1 h-px ml-2"
          style={{ background: 'linear-gradient(90deg, rgba(201,162,39,0.3), transparent)' }} />
      </div>

      {/* Desktop: Horizontal timeline */}
      <div className="relative overflow-x-auto pb-4 hidden md:block">
        {/* Connecting line */}
        <div className="absolute top-8 left-0 right-0 h-0.5 timeline-line mx-8" style={{ minWidth: `${sorted.length * 200}px` }} />

        <div
          className="flex gap-0 relative"
          style={{ minWidth: `${sorted.length * 200}px` }}
        >
          {sorted.map((entry, idx) => {
            const sport = getSportConfig(entry.sport);
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex-1 flex flex-col items-center"
                style={{ minWidth: '180px' }}
              >
                {/* Dot */}
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center relative z-10 border-2"
                  style={{
                    background: sport.color,
                    borderColor: sport.color,
                    boxShadow: `0 0 12px ${sport.color}66`,
                    marginBottom: '0',
                  }}
                >
                  <span style={{ fontSize: '10px' }}>{sport.emoji}</span>
                </div>

                {/* Content card — alternating above/below */}
                <div
                  className={`mt-4 mx-2 rounded-xl p-3 text-center`}
                  style={{
                    background: `linear-gradient(135deg, ${sport.color}15, rgba(10,10,15,0.8))`,
                    border: `1px solid ${sport.color}33`,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <div
                    className="text-xs font-bold mb-1"
                    style={{ color: sport.color, fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.08em' }}
                  >
                    {sport.emoji} {sport.label.toUpperCase()}
                  </div>
                  <div className="text-white text-sm font-semibold leading-tight mb-1"
                    style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {entry.team}
                  </div>
                  {entry.position && (
                    <div className="text-white/50 text-xs">{entry.position}</div>
                  )}
                  <div
                    className="flex items-center justify-center gap-1 mt-2 text-white/40 text-[10px]"
                  >
                    <Calendar size={9} />
                    <span>{entry.year}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile: Vertical timeline */}
      <div className="md:hidden relative pl-8">
        {/* Vertical line */}
        <div
          className="absolute left-3 top-0 bottom-0 w-0.5"
          style={{ background: 'linear-gradient(180deg, #c9a227, #00d4ff, transparent)' }}
        />

        <div className="space-y-6">
          {sorted.map((entry, idx) => {
            const sport = getSportConfig(entry.sport);
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative"
              >
                {/* Dot */}
                <div
                  className="absolute -left-8 top-3 w-5 h-5 rounded-full flex items-center justify-center border-2 z-10"
                  style={{
                    background: sport.color,
                    borderColor: '#0a0a0f',
                    boxShadow: `0 0 10px ${sport.color}66`,
                  }}
                >
                  <span style={{ fontSize: '8px' }}>{sport.emoji}</span>
                </div>

                {/* Card */}
                <div
                  className="rounded-xl p-4"
                  style={{
                    background: `linear-gradient(135deg, ${sport.color}12, rgba(10,10,15,0.9))`,
                    border: `1px solid ${sport.color}30`,
                  }}
                >
                  <div
                    className="text-xs font-bold mb-1"
                    style={{ color: sport.color, fontFamily: 'Rajdhani, sans-serif' }}
                  >
                    {sport.emoji} {sport.label}
                  </div>
                  <div className="text-white font-semibold text-sm" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {entry.team}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-white/40 text-xs">
                    {entry.position && (
                      <span className="flex items-center gap-1">
                        <MapPin size={9} />{entry.position}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Calendar size={9} />{entry.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
