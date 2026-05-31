import type { Player, Highlight } from '../types';

const DEMO_PLAYERS: Player[] = [
  {
    id: 'demo-1',
    name: 'Marcus Johnson',
    age: 17,
    sports: ['basketball', 'football'],
    position: 'Point Guard / Wide Receiver',
    bio: 'A versatile two-sport athlete with exceptional court vision and elite speed. Marcus has led his basketball team to back-to-back state championships while earning All-State recognition in football. College scouts from top programs have taken notice of his explosive athleticism and natural leadership.',
    teamHistory: [
      { id: 'th-1', team: 'Roosevelt HS Eagles', sport: 'basketball', year: '2023-2024', position: 'Point Guard' },
      { id: 'th-2', team: 'City Select Elite', sport: 'basketball', year: '2023', position: 'PG / SG' },
      { id: 'th-3', team: 'Roosevelt HS Eagles', sport: 'football', year: '2023', position: 'Wide Receiver' },
      { id: 'th-4', team: 'Metro Thunder AAU', sport: 'basketball', year: '2022', position: 'Point Guard' },
    ],
    stats: {
      'PPG': '24.3',
      'APG': '8.7',
      'RPG': '5.2',
      '40-Yard Dash': '4.45s',
      'Vertical': '38"',
      'GPA': '3.8',
    },
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'demo-2',
    name: 'Sofia Chen',
    age: 16,
    sports: ['soccer', 'track'],
    position: 'Midfielder / Sprinter',
    bio: 'Sofia is a dynamic multi-sport athlete whose blazing speed translates perfectly between the soccer field and the track. As a midfielder, she controls the tempo of every match with her technical skill and vision. On the track, she holds her school record in the 100m and 200m. Nationally ranked in both disciplines.',
    teamHistory: [
      { id: 'th-5', team: 'Lincoln HS Falcons', sport: 'soccer', year: '2023-2024', position: 'Central Midfielder' },
      { id: 'th-6', team: 'Pacific Coast FC', sport: 'soccer', year: '2023', position: 'Attacking Mid' },
      { id: 'th-7', team: 'Lincoln HS Track', sport: 'track', year: '2024', position: '100m / 200m Sprinter' },
      { id: 'th-8', team: 'Bay Area Elite Track Club', sport: 'track', year: '2023', position: 'Sprints' },
    ],
    stats: {
      'Goals (Season)': '18',
      'Assists': '12',
      '100m PR': '11.42s',
      '200m PR': '23.18s',
      'Touches/Game': '64',
      'GPA': '4.0',
    },
    createdAt: '2024-01-20T00:00:00Z',
  },
  {
    id: 'demo-3',
    name: 'Tyler Brooks',
    age: 18,
    sports: ['baseball', 'basketball'],
    position: 'Shortstop / Shooting Guard',
    bio: 'Tyler is a rare two-sport prospect who excels at the highest level in both baseball and basketball. His baseball IQ and hand-eye coordination are extraordinary, drawing interest from MLB scouts. On the basketball court, he is a lockdown defender and perimeter shooter. A true student of the game in both sports.',
    teamHistory: [
      { id: 'th-9', team: 'Westview HS Titans', sport: 'baseball', year: '2023-2024', position: 'Shortstop' },
      { id: 'th-10', team: 'Tri-State Baseball Academy', sport: 'baseball', year: '2023', position: 'SS / 2B' },
      { id: 'th-11', team: 'Westview HS Titans', sport: 'basketball', year: '2023-2024', position: 'Shooting Guard' },
      { id: 'th-12', team: 'Premier Hoops Select', sport: 'basketball', year: '2022-2023', position: 'SG / SF' },
    ],
    stats: {
      'Batting Avg': '.412',
      'Home Runs': '12',
      'Exit Velocity': '98 mph',
      'PPG': '19.6',
      '3PT%': '42.1%',
      'GPA': '3.6',
    },
    createdAt: '2024-01-25T00:00:00Z',
  },
];

const DEMO_HIGHLIGHTS: Highlight[] = [
  {
    id: 'hl-1',
    title: 'Top High School Basketball Plays 2024',
    type: 'youtube',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    playerId: 'demo-1',
    playerName: 'Marcus Johnson',
    sport: 'basketball',
    createdAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'hl-2',
    title: 'High School Soccer Skills & Goals Compilation',
    type: 'youtube',
    url: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
    playerId: 'demo-2',
    playerName: 'Sofia Chen',
    sport: 'soccer',
    createdAt: '2024-02-05T00:00:00Z',
  },
  {
    id: 'hl-3',
    title: 'Baseball Shortstop Highlights — Elite Prospects',
    type: 'youtube',
    url: 'https://www.youtube.com/watch?v=9bZkp7q19f0',
    playerId: 'demo-3',
    playerName: 'Tyler Brooks',
    sport: 'baseball',
    createdAt: '2024-02-10T00:00:00Z',
  },
  {
    id: 'hl-4',
    title: 'Track & Field Sprinting — State Championship Moments',
    type: 'youtube',
    url: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    playerId: 'demo-2',
    playerName: 'Sofia Chen',
    sport: 'track',
    createdAt: '2024-02-15T00:00:00Z',
  },
];

export function seedDemoData(): void {
  const existingPlayers = localStorage.getItem('scoutelite_players');
  const existingHighlights = localStorage.getItem('scoutelite_highlights');

  if (!existingPlayers) {
    localStorage.setItem('scoutelite_players', JSON.stringify(DEMO_PLAYERS));
  }

  if (!existingHighlights) {
    localStorage.setItem('scoutelite_highlights', JSON.stringify(DEMO_HIGHLIGHTS));
  }
}
