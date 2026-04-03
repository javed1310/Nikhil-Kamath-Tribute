export interface PodcastEpisode {
  guest: string;
  title: string;
  category: 'macro' | 'digital' | 'grit' | 'cricket';
  views?: string;
  coreQuestion: string;
  featured?: boolean;
  avatarColor: string;
}

export const podcastCategories = [
  { id: 'all', label: 'All Episodes' },
  { id: 'macro', label: 'Macro & State' },
  { id: 'digital', label: 'Digital Horizons' },
  { id: 'grit', label: 'Grit Ledger' },
  { id: 'cricket', label: 'The New Cricket' },
];

export const episodes: PodcastEpisode[] = [
  {
    guest: 'PM Narendra Modi',
    title: 'The Vision for Digital India',
    category: 'macro',
    views: '12M+',
    coreQuestion: 'How does a nation of 1.4 billion people leapfrog into the digital age without leaving anyone behind?',
    featured: true,
    avatarColor: '#FF6B35',
  },
  {
    guest: 'Elon Musk',
    title: 'First Principles & Mars',
    category: 'digital',
    views: '7M+',
    coreQuestion: 'When you\'re building for a multi-planetary species, does quarterly earnings even make sense?',
    featured: true,
    avatarColor: '#387ED1',
  },
  {
    guest: 'Bill Gates',
    title: 'Philanthropy at Scale',
    category: 'macro',
    views: '5M+',
    coreQuestion: 'If you could solve one problem before you die, but only one — which one and why?',
    featured: true,
    avatarColor: '#00B386',
  },
  {
    guest: 'Raghuram Rajan',
    title: 'India\'s Economic Crossroads',
    category: 'macro',
    views: '3.2M',
    coreQuestion: 'Can India grow at 8% without fixing the education system first?',
    avatarColor: '#8B5CF6',
  },
  {
    guest: 'Kunal Shah',
    title: 'CRED & The Wealth Mindset',
    category: 'grit',
    views: '4.1M',
    coreQuestion: 'Is there a fundamental difference between how the wealthy think about time vs. money?',
    avatarColor: '#D4A853',
  },
  {
    guest: 'Virat Kohli',
    title: 'Peak Performance & Self-Doubt',
    category: 'cricket',
    views: '8M+',
    coreQuestion: 'When 1.4 billion people watch your every failure, how do you silence the noise inside your head?',
    avatarColor: '#EB5757',
  },
  {
    guest: 'MS Dhoni',
    title: 'Calm Under Pressure',
    category: 'cricket',
    views: '6M+',
    coreQuestion: 'Is calmness a skill you train, or a personality you\'re born with?',
    avatarColor: '#F59E0B',
  },
  {
    guest: 'Nandan Nilekani',
    title: 'Aadhaar & Digital Public Goods',
    category: 'digital',
    views: '2.8M',
    coreQuestion: 'Can a unique ID number reshape democracy itself?',
    avatarColor: '#14B8A6',
  },
  {
    guest: 'Deepika Padukone',
    title: 'Mental Health & Success',
    category: 'grit',
    views: '3.5M',
    coreQuestion: 'What happens to ambition when your own mind becomes the battlefield?',
    avatarColor: '#EC4899',
  },
  {
    guest: 'Ritesh Agarwal',
    title: 'OYO: Building & Rebuilding',
    category: 'grit',
    views: '1.9M',
    coreQuestion: 'At what point does persistence become stubbornness, and how do you tell the difference?',
    avatarColor: '#EF4444',
  },
  {
    guest: 'Rahul Dravid',
    title: 'The Wall — Patience as Strategy',
    category: 'cricket',
    views: '4.5M',
    coreQuestion: 'In an era that rewards aggression, is patience still a competitive advantage?',
    avatarColor: '#0EA5E9',
  },
  {
    guest: 'Kiran Mazumdar-Shaw',
    title: 'Biocon & India\'s Biotech Future',
    category: 'macro',
    views: '1.5M',
    coreQuestion: 'Can India become the pharmacy of the world without first solving its own healthcare crisis?',
    avatarColor: '#84CC16',
  },
  {
    guest: 'Nassim Taleb',
    title: 'Antifragility & Black Swans',
    category: 'digital',
    views: '2.1M',
    coreQuestion: 'If the future is unpredictable, should we even try to predict it — or just prepare to benefit from chaos?',
    avatarColor: '#A855F7',
  },
  {
    guest: 'Sudha Murty',
    title: 'Simplicity & Values',
    category: 'grit',
    views: '5.5M',
    coreQuestion: 'Can absolute simplicity coexist with absolute wealth?',
    avatarColor: '#F97316',
  },
  {
    guest: 'Sundar Pichai',
    title: 'AI, Google & India\'s Role',
    category: 'digital',
    views: '3.8M',
    coreQuestion: 'When AI can do everything, what should humans focus on?',
    avatarColor: '#4285F4',
  },
  {
    guest: 'Rohit Sharma',
    title: 'Captaincy & Decision Making',
    category: 'cricket',
    views: '3M',
    coreQuestion: 'How do you make the right call when every option looks equally wrong?',
    avatarColor: '#1D4ED8',
  },
];
