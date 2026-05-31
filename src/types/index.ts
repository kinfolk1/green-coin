export type Sport =
  | 'basketball'
  | 'football'
  | 'soccer'
  | 'baseball'
  | 'track'
  | 'swimming'
  | 'tennis'
  | 'volleyball'
  | 'wrestling'
  | 'hockey'
  | 'lacrosse'
  | 'cross-country';

export interface TeamHistory {
  id: string;
  team: string;
  sport: Sport;
  year: string;
  position?: string;
}

export interface Player {
  id: string;
  name: string;
  age: number;
  sports: Sport[];
  position: string;
  bio: string;
  photo?: string; // base64
  teamHistory: TeamHistory[];
  stats: Record<string, string>;
  createdAt: string;
}

export interface Highlight {
  id: string;
  title: string;
  type: 'youtube' | 'vimeo' | 'image';
  url: string;
  thumbnail?: string;
  playerId?: string;
  playerName?: string;
  sport?: Sport;
  createdAt: string;
}

export interface SportConfig {
  id: Sport;
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
}

export const SPORTS: SportConfig[] = [
  { id: 'basketball', label: 'Basketball', emoji: '🏀', color: '#FF6B35', bgColor: 'rgba(255,107,53,0.15)' },
  { id: 'football', label: 'Football', emoji: '🏈', color: '#4CAF50', bgColor: 'rgba(76,175,80,0.15)' },
  { id: 'soccer', label: 'Soccer', emoji: '⚽', color: '#2196F3', bgColor: 'rgba(33,150,243,0.15)' },
  { id: 'baseball', label: 'Baseball', emoji: '⚾', color: '#9C27B0', bgColor: 'rgba(156,39,176,0.15)' },
  { id: 'track', label: 'Track & Field', emoji: '🏃', color: '#FF9800', bgColor: 'rgba(255,152,0,0.15)' },
  { id: 'swimming', label: 'Swimming', emoji: '🏊', color: '#00BCD4', bgColor: 'rgba(0,188,212,0.15)' },
  { id: 'tennis', label: 'Tennis', emoji: '🎾', color: '#CDDC39', bgColor: 'rgba(205,220,57,0.15)' },
  { id: 'volleyball', label: 'Volleyball', emoji: '🏐', color: '#FF5722', bgColor: 'rgba(255,87,34,0.15)' },
  { id: 'wrestling', label: 'Wrestling', emoji: '🤼', color: '#795548', bgColor: 'rgba(121,85,72,0.15)' },
  { id: 'hockey', label: 'Hockey', emoji: '🏒', color: '#607D8B', bgColor: 'rgba(96,125,139,0.15)' },
  { id: 'lacrosse', label: 'Lacrosse', emoji: '🥍', color: '#E91E63', bgColor: 'rgba(233,30,99,0.15)' },
  { id: 'cross-country', label: 'Cross Country', emoji: '🌲', color: '#8BC34A', bgColor: 'rgba(139,195,74,0.15)' },
];

export function getSportConfig(sport: Sport): SportConfig {
  return SPORTS.find(s => s.id === sport) ?? SPORTS[0];
}
