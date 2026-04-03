export interface Milestone {
  year: number;
  title: string;
  description: string;
  value?: string;
  type: 'career' | 'venture' | 'personal' | 'philanthropy';
}

export const milestones: Milestone[] = [
  { year: 1986, title: 'Born in Shimoga', description: 'Born in Shimoga, Karnataka — a small town far from the financial epicenters of India.', type: 'personal' },
  { year: 1998, title: 'Chess Obsession', description: 'Discovered chess at 12 — the first framework for strategic thinking that would define his approach to markets.', type: 'personal' },
  { year: 2001, title: 'School Dropout', description: 'Dropped out of school at 14 to pursue trading. A knight\'s L-shape move — unconventional but calculated.', type: 'career' },
  { year: 2003, title: 'First Trade at 17', description: 'Placed his first trade in penny stocks at 17. Salary: ₹8,000/month at a call center. Saw a lifetime in a ₹4 stock.', value: '₹4', type: 'career' },
  { year: 2005, title: 'Sub-Broker License', description: 'Obtained sub-broker license. Began building expertise in technical analysis and Japanese candlestick patterns.', type: 'career' },
  { year: 2006, title: 'Kamath & Associates', description: 'Co-founded Kamath & Associates — a proprietary trading firm. The first real business, not the flushed one.', type: 'venture' },
  { year: 2010, title: 'Zerodha Founded', description: 'Co-founded Zerodha with brother Nithin on August 15 (Independence Day). Startup cost: ₹10 lakh. Zero VC. Zero barriers.', value: '₹10L', type: 'venture' },
  { year: 2015, title: 'Zerodha Hits 1M Users', description: 'Zerodha crossed 1 million clients. The ₹20 flat fee model disrupted Indian broking forever.', value: '1M users', type: 'venture' },
  { year: 2019, title: 'True Beacon', description: 'Founded True Beacon — a hedge fund with zero management fee. 10% performance fee only. Outperformed NIFTY by 32% in 2020.', value: '₹1,500 Cr AUM', type: 'venture' },
  { year: 2021, title: 'Gruhas Capital', description: 'Founded Gruhas — backing 64+ startups. One unicorn (Licious). Earth Fund at ₹300 Cr for climate.', value: '64 companies', type: 'venture' },
  { year: 2022, title: 'WTF is Podcast', description: 'Launched "WTF is" podcast. Guests: PM Modi, Elon Musk (7M views), Bill Gates, and India\'s most fascinating minds.', type: 'personal' },
  { year: 2023, title: 'Giving Pledge', description: 'Signed the Giving Pledge in June — youngest Indian signatory at 36. "Most personally rewarding use of wealth."', type: 'philanthropy' },
  { year: 2024, title: 'WTFund Launched', description: 'Launched WTFund — ₹20L non-dilutive grants to 40 founders/year. 60% from smaller towns.', value: '₹20L grants', type: 'venture' },
  { year: 2025, title: '$3.3B Net Worth', description: 'Forbes Dec 2025: $3.3 billion. Zerodha FY24: ₹9,372 Cr revenue, ₹5,496 Cr net profit. TIME100 Philanthropy 2025.', value: '$3.3B', type: 'career' },
];

export const zerodhaMetrics = {
  founded: 'August 15, 2010',
  startupCost: '₹10 Lakh',
  clients: '16M+',
  revenue: '₹9,372 Cr',
  netProfit: '₹5,496 Cr',
  vcFunding: '₹0',
  flatFee: '₹20',
  employees: '1,400+',
};

export const trueBeaconMetrics = {
  founded: 'September 2019',
  managementFee: '0%',
  performanceFee: '10%',
  aum: '₹1,500 Cr',
  niftyOutperformance: '32%',
};
