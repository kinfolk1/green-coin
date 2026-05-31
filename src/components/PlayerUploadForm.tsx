import { useState, useRef } from 'react';
import type { Player, Sport, TeamHistory } from '../types';
import { SPORTS } from '../types';
import { Upload, Plus, Trash2, User, Camera, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface PlayerUploadFormProps {
  onSubmit: (player: Player) => void;
}

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

const STAT_PRESETS: Record<Sport, string[]> = {
  basketball: ['PPG', 'APG', 'RPG', 'FG%', '3PT%', 'Vertical'],
  football: ['Touchdowns', 'Yards', '40-Yard Dash', 'Bench Press', 'Vertical', 'GPA'],
  soccer: ['Goals', 'Assists', 'Shots/Game', 'Pass%', 'Touches/Game', 'GPA'],
  baseball: ['Batting Avg', 'Home Runs', 'RBI', 'Exit Velocity', 'ERA', 'GPA'],
  track: ['100m PR', '200m PR', '400m PR', '110m Hurdles', 'Long Jump', 'GPA'],
  swimming: ['100m Free', '200m Free', '100m Back', '200m IM', 'Relay', 'GPA'],
  tennis: ['Win %', 'Serve Speed', 'Ranking', 'Double Faults', 'Aces', 'GPA'],
  volleyball: ['Kills/Set', 'Digs/Set', 'Aces/Set', 'Block%', 'Serve%', 'GPA'],
  wrestling: ['Record (W-L)', 'Weight Class', 'Pins', 'Tech Falls', 'Takedowns', 'GPA'],
  hockey: ['Goals', 'Assists', 'Points', 'Plus/Minus', 'Shots', 'GPA'],
  lacrosse: ['Goals', 'Assists', 'Ground Balls', 'Caused Turnovers', 'Shot%', 'GPA'],
  'cross-country': ['5K PR', '3K PR', 'State Rank', 'Season Best', 'Team Rank', 'GPA'],
};

export default function PlayerUploadForm({ onSubmit }: PlayerUploadFormProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [position, setPosition] = useState('');
  const [bio, setBio] = useState('');
  const [selectedSports, setSelectedSports] = useState<Sport[]>([]);
  const [photo, setPhoto] = useState<string>('');
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [teamHistory, setTeamHistory] = useState<TeamHistory[]>([
    { id: generateId(), team: '', sport: 'basketball', year: '', position: '' },
  ]);
  const [stats, setStats] = useState<Record<string, string>>({});
  const [statKey, setStatKey] = useState('');
  const [statVal, setStatVal] = useState('');
  const [success, setSuccess] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setPhoto(result);
      setPhotoPreview(result);
    };
    reader.readAsDataURL(file);
  };

  const toggleSport = (sport: Sport) => {
    setSelectedSports(prev =>
      prev.includes(sport) ? prev.filter(s => s !== sport) : [...prev, sport]
    );
  };

  const addTeamEntry = () => {
    setTeamHistory(prev => [...prev, { id: generateId(), team: '', sport: 'basketball', year: '', position: '' }]);
  };

  const removeTeamEntry = (id: string) => {
    setTeamHistory(prev => prev.filter(e => e.id !== id));
  };

  const updateTeamEntry = (id: string, field: keyof TeamHistory, value: string) => {
    setTeamHistory(prev => prev.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const addStat = () => {
    if (!statKey.trim() || !statVal.trim()) return;
    setStats(prev => ({ ...prev, [statKey.trim()]: statVal.trim() }));
    setStatKey('');
    setStatVal('');
  };

  const removeStat = (key: string) => {
    setStats(prev => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const addPresetStats = () => {
    if (selectedSports.length === 0) return;
    const presets = STAT_PRESETS[selectedSports[0]];
    const newStats: Record<string, string> = {};
    presets.forEach(k => { newStats[k] = ''; });
    setStats(prev => ({ ...newStats, ...prev }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !age || selectedSports.length === 0) return;

    const player: Player = {
      id: generateId(),
      name: name.trim(),
      age: parseInt(age),
      sports: selectedSports,
      position: position.trim(),
      bio: bio.trim(),
      photo: photo || undefined,
      teamHistory: teamHistory.filter(e => e.team.trim()),
      stats,
      createdAt: new Date().toISOString(),
    };

    onSubmit(player);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);

    // Reset
    setName(''); setAge(''); setPosition(''); setBio('');
    setSelectedSports([]); setPhoto(''); setPhotoPreview('');
    setTeamHistory([{ id: generateId(), team: '', sport: 'basketball', year: '', position: '' }]);
    setStats({});
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 rounded-xl"
          style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.3)' }}
        >
          <CheckCircle size={18} className="text-green-400" />
          <span className="text-green-400 font-semibold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Player profile created successfully!
          </span>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Photo upload */}
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-48 h-48 rounded-2xl flex items-center justify-center overflow-hidden cursor-pointer relative group border-2 border-dashed transition-all"
            style={{ borderColor: photoPreview ? 'rgba(201,162,39,0.5)' : 'rgba(255,255,255,0.1)' }}
            onClick={() => fileRef.current?.click()}
          >
            {photoPreview ? (
              <>
                <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera size={24} className="text-white" />
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center gap-3 text-white/30 group-hover:text-gold transition-colors">
                <User size={40} />
                <span className="text-xs text-center" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Click to upload<br />player photo
                </span>
              </div>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoChange}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="glass text-white/60 hover:text-gold text-xs px-4 py-2 rounded-lg flex items-center gap-2 transition-colors border border-white/10"
          >
            <Upload size={12} />
            {photoPreview ? 'Change Photo' : 'Upload Photo'}
          </button>
        </div>

        {/* Right: Basic info */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-white/50 uppercase tracking-widest mb-2"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Full Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Marcus Johnson"
              className="input-premium w-full px-4 py-3 rounded-xl text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-white/50 uppercase tracking-widest mb-2"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Age *
            </label>
            <input
              type="number"
              value={age}
              onChange={e => setAge(e.target.value)}
              placeholder="e.g. 17"
              min="10" max="25"
              className="input-premium w-full px-4 py-3 rounded-xl text-sm"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs text-white/50 uppercase tracking-widest mb-2"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Position(s)
            </label>
            <input
              type="text"
              value={position}
              onChange={e => setPosition(e.target.value)}
              placeholder="e.g. Point Guard / Wide Receiver"
              className="input-premium w-full px-4 py-3 rounded-xl text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs text-white/50 uppercase tracking-widest mb-2"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Bio
            </label>
            <textarea
              value={bio}
              onChange={e => setBio(e.target.value)}
              placeholder="Describe the athlete's playing style, achievements, and character..."
              rows={4}
              className="input-premium w-full px-4 py-3 rounded-xl text-sm resize-none"
            />
          </div>
        </div>
      </div>

      {/* Sports Selection */}
      <div>
        <label className="block text-xs text-white/50 uppercase tracking-widest mb-3"
          style={{ fontFamily: 'Rajdhani, sans-serif' }}>
          Sports * (select all that apply)
        </label>
        <div className="flex flex-wrap gap-2">
          {SPORTS.map(sport => {
            const selected = selectedSports.includes(sport.id);
            return (
              <button
                key={sport.id}
                type="button"
                onClick={() => toggleSport(sport.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide transition-all`}
                style={{
                  fontFamily: 'Rajdhani, sans-serif',
                  background: selected ? sport.color : 'rgba(255,255,255,0.05)',
                  color: selected ? '#000' : sport.color,
                  border: `1px solid ${selected ? sport.color : sport.color + '44'}`,
                  boxShadow: selected ? `0 0 12px ${sport.color}44` : 'none',
                }}
              >
                {sport.emoji} {sport.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Team History */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs text-white/50 uppercase tracking-widest"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Team History
          </label>
          <button
            type="button"
            onClick={addTeamEntry}
            className="flex items-center gap-1.5 text-gold text-xs hover:text-gold-light transition-colors"
          >
            <Plus size={14} /> Add Entry
          </button>
        </div>
        <div className="space-y-3">
          {teamHistory.map((entry) => (
            <div key={entry.id} className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-4 sm:col-span-3">
                <select
                  value={entry.sport}
                  onChange={e => updateTeamEntry(entry.id, 'sport', e.target.value)}
                  className="input-premium w-full px-3 py-2.5 rounded-lg text-xs"
                >
                  {SPORTS.map(s => (
                    <option key={s.id} value={s.id}>{s.emoji} {s.label}</option>
                  ))}
                </select>
              </div>
              <div className="col-span-5 sm:col-span-4">
                <input
                  type="text"
                  value={entry.team}
                  onChange={e => updateTeamEntry(entry.id, 'team', e.target.value)}
                  placeholder="Team name"
                  className="input-premium w-full px-3 py-2.5 rounded-lg text-xs"
                />
              </div>
              <div className="col-span-5 sm:col-span-2">
                <input
                  type="text"
                  value={entry.year}
                  onChange={e => updateTeamEntry(entry.id, 'year', e.target.value)}
                  placeholder="2023-24"
                  className="input-premium w-full px-3 py-2.5 rounded-lg text-xs"
                />
              </div>
              <div className="hidden sm:block col-span-2">
                <input
                  type="text"
                  value={entry.position || ''}
                  onChange={e => updateTeamEntry(entry.id, 'position', e.target.value)}
                  placeholder="Position"
                  className="input-premium w-full px-3 py-2.5 rounded-lg text-xs"
                />
              </div>
              <div className="col-span-1">
                <button
                  type="button"
                  onClick={() => removeTeamEntry(entry.id)}
                  className="text-white/20 hover:text-red-400 transition-colors p-1"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs text-white/50 uppercase tracking-widest"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Stats
          </label>
          {selectedSports.length > 0 && (
            <button
              type="button"
              onClick={addPresetStats}
              className="text-electric text-xs hover:text-white transition-colors"
            >
              + Add preset stats for {SPORTS.find(s => s.id === selectedSports[0])?.label}
            </button>
          )}
        </div>

        {/* Existing stats */}
        {Object.keys(stats).length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
            {Object.entries(stats).map(([key, val]) => (
              <div
                key={key}
                className="flex items-center gap-2 px-3 py-2 rounded-lg"
                style={{ background: 'rgba(201,162,39,0.08)', border: '1px solid rgba(201,162,39,0.2)' }}
              >
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] text-white/40 truncate">{key}</div>
                  <input
                    type="text"
                    value={val}
                    onChange={e => setStats(prev => ({ ...prev, [key]: e.target.value }))}
                    className="bg-transparent text-gold text-sm font-bold w-full outline-none"
                    style={{ fontFamily: 'Rajdhani, sans-serif' }}
                    placeholder="Value"
                  />
                </div>
                <button type="button" onClick={() => removeStat(key)} className="text-white/20 hover:text-red-400">
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add stat */}
        <div className="flex gap-2">
          <input
            type="text"
            value={statKey}
            onChange={e => setStatKey(e.target.value)}
            placeholder="Stat name (e.g. PPG)"
            className="input-premium flex-1 px-3 py-2.5 rounded-lg text-xs"
            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addStat())}
          />
          <input
            type="text"
            value={statVal}
            onChange={e => setStatVal(e.target.value)}
            placeholder="Value (e.g. 24.3)"
            className="input-premium flex-1 px-3 py-2.5 rounded-lg text-xs"
            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addStat())}
          />
          <button
            type="button"
            onClick={addStat}
            className="btn-gold text-black font-bold px-4 py-2.5 rounded-lg text-xs"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="btn-gold w-full text-black font-bold py-4 rounded-xl text-lg tracking-wide flex items-center justify-center gap-3"
        style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.1em' }}
      >
        <Upload size={20} />
        Create Player Profile
      </button>
    </form>
  );
}

// Local X component to avoid name collision
function X({ size, className }: { size: number; className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
