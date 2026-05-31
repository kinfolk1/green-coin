import { useState, useRef } from 'react';
import type { Highlight, Sport, Player } from '../types';
import { SPORTS } from '../types';
import { Youtube, Image as ImageIcon, Link2, Upload, CheckCircle, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface MediaUploadFormProps {
  onSubmit: (highlight: Highlight) => void;
  players: Player[];
}

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function detectVideoType(url: string): 'youtube' | 'vimeo' | null {
  if (/youtube\.com|youtu\.be/.test(url)) return 'youtube';
  if (/vimeo\.com/.test(url)) return 'vimeo';
  return null;
}

type TabType = 'youtube' | 'vimeo' | 'image';

export default function MediaUploadForm({ onSubmit, players }: MediaUploadFormProps) {
  const [activeTab, setActiveTab] = useState<TabType>('youtube');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState<string>('');
  const [selectedSport, setSelectedSport] = useState<Sport | ''>('');
  const [imageData, setImageData] = useState<string>('');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [success, setSuccess] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setImageData(result);
      setImagePreview(result);
    };
    reader.readAsDataURL(file);
  };

  const handleUrlChange = (value: string) => {
    setUrl(value);
    const type = detectVideoType(value);
    if (type && activeTab !== type) {
      setActiveTab(type);
    }
  };

  const getHighlightType = (): 'youtube' | 'vimeo' | 'image' => {
    if (activeTab === 'image') return 'image';
    return activeTab;
  };

  const getHighlightUrl = (): string => {
    if (activeTab === 'image') return imageData;
    return url;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const highlightUrl = getHighlightUrl();
    if (!title.trim() || !highlightUrl) return;

    const player = players.find(p => p.id === selectedPlayer);

    const highlight: Highlight = {
      id: generateId(),
      title: title.trim(),
      type: getHighlightType(),
      url: highlightUrl,
      playerId: selectedPlayer || undefined,
      playerName: player?.name,
      sport: (selectedSport as Sport) || undefined,
      createdAt: new Date().toISOString(),
    };

    onSubmit(highlight);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);

    // Reset
    setTitle(''); setUrl(''); setSelectedPlayer(''); setSelectedSport('');
    setImageData(''); setImagePreview('');
  };

  const tabs: Array<{ id: TabType; label: string; icon: LucideIcon }> = [
    { id: 'youtube', label: 'YouTube', icon: Youtube },
    { id: 'vimeo', label: 'Vimeo', icon: Link2 },
    { id: 'image', label: 'Image', icon: ImageIcon },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 rounded-xl"
          style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.3)' }}
        >
          <CheckCircle size={18} className="text-green-400" />
          <span className="text-green-400 font-semibold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Highlight uploaded successfully!
          </span>
        </motion.div>
      )}

      {/* Tab selector */}
      <div className="flex gap-2 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold uppercase tracking-wide transition-all ${
              activeTab === id
                ? 'text-black'
                : 'text-white/40 hover:text-white'
            }`}
            style={{
              fontFamily: 'Rajdhani, sans-serif',
              background: activeTab === id
                ? id === 'youtube' ? 'linear-gradient(135deg, #ff0000, #cc0000)'
                  : id === 'vimeo' ? 'linear-gradient(135deg, #00d4ff, #0066cc)'
                  : 'linear-gradient(135deg, #c9a227, #a07c1a)'
                : 'transparent',
            }}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>

      {/* Title */}
      <div>
        <label className="block text-xs text-white/50 uppercase tracking-widest mb-2"
          style={{ fontFamily: 'Rajdhani, sans-serif' }}>
          Title *
        </label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="e.g. Marcus Johnson — Basketball Highlights 2024"
          className="input-premium w-full px-4 py-3 rounded-xl text-sm"
          required
        />
      </div>

      {/* URL or Image upload */}
      {activeTab === 'image' ? (
        <div>
          <label className="block text-xs text-white/50 uppercase tracking-widest mb-2"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Image File *
          </label>
          <div
            className="relative rounded-xl border-2 border-dashed transition-all cursor-pointer overflow-hidden"
            style={{ borderColor: imagePreview ? 'rgba(201,162,39,0.5)' : 'rgba(255,255,255,0.1)', minHeight: '160px' }}
            onClick={() => fileRef.current?.click()}
          >
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="w-full max-h-64 object-cover" />
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-white/30 hover:text-gold transition-colors">
                <ImageIcon size={36} />
                <span style={{ fontFamily: 'Rajdhani, sans-serif' }}>Click to upload image</span>
                <span className="text-xs">JPEG, PNG, WebP, GIF</span>
              </div>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
        </div>
      ) : (
        <div>
          <label className="block text-xs text-white/50 uppercase tracking-widest mb-2"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            {activeTab === 'youtube' ? 'YouTube URL' : 'Vimeo URL'} *
          </label>
          <div className="relative">
            <Link2 size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="url"
              value={url}
              onChange={e => handleUrlChange(e.target.value)}
              placeholder={activeTab === 'youtube'
                ? 'https://www.youtube.com/watch?v=...'
                : 'https://vimeo.com/...'}
              className="input-premium w-full pl-10 pr-4 py-3 rounded-xl text-sm"
              required
            />
          </div>
          {url && (
            <p className="text-white/30 text-xs mt-1.5">
              {detectVideoType(url) === 'youtube' ? '✓ YouTube URL detected' :
               detectVideoType(url) === 'vimeo' ? '✓ Vimeo URL detected' :
               '⚠ Please enter a valid YouTube or Vimeo URL'}
            </p>
          )}
        </div>
      )}

      {/* Player & Sport selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-white/50 uppercase tracking-widest mb-2"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Tag Athlete
          </label>
          <select
            value={selectedPlayer}
            onChange={e => setSelectedPlayer(e.target.value)}
            className="input-premium w-full px-4 py-3 rounded-xl text-sm cursor-pointer"
          >
            <option value="">— No athlete tagged —</option>
            {players.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-white/50 uppercase tracking-widest mb-2"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Sport Tag
          </label>
          <select
            value={selectedSport}
            onChange={e => setSelectedSport(e.target.value as Sport | '')}
            className="input-premium w-full px-4 py-3 rounded-xl text-sm cursor-pointer"
          >
            <option value="">— No sport tag —</option>
            {SPORTS.map(s => (
              <option key={s.id} value={s.id}>{s.emoji} {s.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="btn-electric w-full text-white font-bold py-4 rounded-xl text-lg tracking-wide flex items-center justify-center gap-3"
        style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.1em' }}
      >
        <Upload size={20} />
        Upload Highlight
      </button>
    </form>
  );
}
