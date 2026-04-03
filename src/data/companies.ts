export interface Company {
  name: string;
  parent: string | null;
  sector: 'fintech' | 'climate' | 'consumer' | 'deeptech' | 'health' | 'education' | 'media';
  founded: number;
  description: string;
  value?: string;
  stake?: string;
  type: 'sun' | 'planet' | 'moon';
  size: number; // 1-100 scale
}

export const companies: Company[] = [
  // Sun
  {
    name: 'Zerodha',
    parent: null,
    sector: 'fintech',
    founded: 2010,
    description: 'India\'s largest retail stockbroker. 16M+ clients. ₹20 flat fee. Zero VC.',
    value: '₹9,372 Cr Revenue',
    type: 'sun',
    size: 100,
  },

  // Planets
  {
    name: 'True Beacon',
    parent: 'Zerodha',
    sector: 'fintech',
    founded: 2019,
    description: 'Hedge fund: zero management fee, 10% performance fee. ₹1,500 Cr AUM.',
    value: '₹1,500 Cr AUM',
    type: 'planet',
    size: 70,
  },
  {
    name: 'Gruhas',
    parent: 'Zerodha',
    sector: 'consumer',
    founded: 2021,
    description: 'Venture capital — 64+ portfolio companies. 1 unicorn (Licious). Earth Fund ₹300 Cr.',
    value: '64+ Companies',
    type: 'planet',
    size: 60,
  },
  {
    name: 'WTFund',
    parent: 'Zerodha',
    sector: 'education',
    founded: 2024,
    description: '₹20L non-dilutive grants. 40 founders/year. 60% from smaller towns.',
    value: '₹20L per grant',
    type: 'planet',
    size: 40,
  },
  {
    name: 'Rainmatter',
    parent: 'Zerodha',
    sector: 'climate',
    founded: 2019,
    description: 'Climate-focused foundation. Backs startups solving India\'s environmental challenges.',
    value: 'Climate Tech',
    type: 'planet',
    size: 55,
  },
  {
    name: 'NKSquared',
    parent: 'Zerodha',
    sector: 'deeptech',
    founded: 2022,
    description: 'Private investment vehicle for Nikhil Kamath\'s personal bets in deep tech.',
    type: 'planet',
    size: 35,
  },

  // Moons — Gruhas portfolio (select)
  { name: 'Licious', parent: 'Gruhas', sector: 'consumer', founded: 2015, description: 'Fresh meat & seafood delivery unicorn.', value: 'Unicorn', type: 'moon', size: 25, stake: 'Early investor' },
  { name: 'BluSmart', parent: 'Gruhas', sector: 'climate', founded: 2019, description: 'All-electric ride-hailing — zero emissions.', type: 'moon', size: 18 },
  { name: 'Terra.do', parent: 'Gruhas', sector: 'climate', founded: 2020, description: 'Climate school — training the next generation of climate founders.', type: 'moon', size: 12 },
  { name: 'Amagi', parent: 'Gruhas', sector: 'media', founded: 2008, description: 'Cloud broadcast SaaS — powering streaming globally.', type: 'moon', size: 20 },
  { name: 'Detect Technologies', parent: 'Gruhas', sector: 'deeptech', founded: 2016, description: 'AI-powered industrial inspection and safety.', type: 'moon', size: 15 },
  { name: 'Jodo', parent: 'Gruhas', sector: 'fintech', founded: 2020, description: 'K-12 fee financing — making education affordable.', type: 'moon', size: 14 },
  { name: 'Porter', parent: 'Gruhas', sector: 'consumer', founded: 2014, description: 'Intra-city logistics platform.', type: 'moon', size: 22 },
  { name: 'Country Delight', parent: 'Gruhas', sector: 'consumer', founded: 2015, description: 'Farm-to-home fresh dairy delivery.', type: 'moon', size: 17 },

  // Moons — Rainmatter portfolio
  { name: 'Niramai', parent: 'Rainmatter', sector: 'health', founded: 2016, description: 'AI breast cancer screening — thermal imaging, no radiation.', type: 'moon', size: 13 },
  { name: 'Climes', parent: 'Rainmatter', sector: 'climate', founded: 2021, description: 'Carbon offset platform for everyday consumers.', type: 'moon', size: 10 },
  { name: 'Entri', parent: 'Rainmatter', sector: 'education', founded: 2017, description: 'Vernacular test-prep platform for government jobs.', type: 'moon', size: 14 },
  { name: 'Smallcase', parent: 'Rainmatter', sector: 'fintech', founded: 2015, description: 'Thematic investment portfolios for retail investors.', type: 'moon', size: 19 },
  { name: 'Ditto Insurance', parent: 'Rainmatter', sector: 'fintech', founded: 2021, description: 'Transparent insurance advisory — no commissions.', type: 'moon', size: 12 },
  { name: 'Kuvera', parent: 'Rainmatter', sector: 'fintech', founded: 2016, description: 'Direct mutual fund investment platform — zero commission.', type: 'moon', size: 16 },
];

export const sectorColors: Record<string, string> = {
  fintech: '#387ED1',
  climate: '#00B386',
  consumer: '#D4A853',
  deeptech: '#8B5CF6',
  health: '#EB5757',
  education: '#F59E0B',
  media: '#EC4899',
};
