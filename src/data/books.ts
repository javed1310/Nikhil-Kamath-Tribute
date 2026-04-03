export interface Book {
  title: string;
  author: string;
  category: 'value-investing' | 'technical-analysis' | 'philosophy' | 'business' | 'science' | 'spirituality' | 'psychology' | 'economics';
  phase: 1 | 2 | 3 | 4 | 5;
  lesson: string;
  quote?: string;
  color: string;
}

export const books: Book[] = [
  // Phase 2 — Value Investing (Benjamin Graham cluster)
  { title: 'The Intelligent Investor', author: 'Benjamin Graham', category: 'value-investing', phase: 2, lesson: 'The margin of safety — never invest without one.', quote: 'The investor\'s chief problem—and even his worst enemy—is likely to be himself.', color: '#387ED1' },
  { title: 'Security Analysis', author: 'Benjamin Graham', category: 'value-investing', phase: 2, lesson: 'Systematic analysis beats emotional trading.', color: '#2563EB' },
  { title: 'Common Stocks and Uncommon Profits', author: 'Philip Fisher', category: 'value-investing', phase: 2, lesson: 'Scuttlebutt research — talk to everyone around the company.', color: '#1D4ED8' },
  { title: 'The Warren Buffett Way', author: 'Robert Hagstrom', category: 'value-investing', phase: 2, lesson: 'Buy wonderful companies at fair prices.', color: '#3B82F6' },
  { title: 'One Up on Wall Street', author: 'Peter Lynch', category: 'value-investing', phase: 2, lesson: 'Invest in what you know.', color: '#60A5FA' },
  { title: 'The Little Book of Value Investing', author: 'Christopher Browne', category: 'value-investing', phase: 2, lesson: 'Patience is the greatest edge.', color: '#93C5FD' },

  // Phase 3 — Technical Analysis (Steve Nison cluster)
  { title: 'Japanese Candlestick Charting', author: 'Steve Nison', category: 'technical-analysis', phase: 3, lesson: 'Price action tells a story that fundamentals can\'t.', quote: 'The market is a reflection of the moods of millions.', color: '#00B386' },
  { title: 'Technical Analysis of Financial Markets', author: 'John Murphy', category: 'technical-analysis', phase: 3, lesson: 'Charts are the footprints of money.', color: '#059669' },
  { title: 'Market Wizards', author: 'Jack Schwager', category: 'technical-analysis', phase: 3, lesson: 'Every great trader has a unique edge — find yours.', color: '#10B981' },
  { title: 'Reminiscences of a Stock Operator', author: 'Edwin Lefèvre', category: 'technical-analysis', phase: 3, lesson: 'The big money is in the waiting.', color: '#34D399' },
  { title: 'Trading in the Zone', author: 'Mark Douglas', category: 'technical-analysis', phase: 3, lesson: 'Psychology is 80% of trading success.', color: '#6EE7B7' },

  // Phase 4/5 — Nassim Taleb / Peter Thiel / Risk cluster
  { title: 'The Black Swan', author: 'Nassim Taleb', category: 'economics', phase: 4, lesson: 'Prepare for the impossible — it\'s more likely than you think.', quote: 'The inability to predict outliers implies the inability to predict the course of history.', color: '#D4A853' },
  { title: 'Antifragile', author: 'Nassim Taleb', category: 'economics', phase: 4, lesson: 'Don\'t just survive chaos — thrive in it.', color: '#F59E0B' },
  { title: 'Fooled by Randomness', author: 'Nassim Taleb', category: 'economics', phase: 4, lesson: 'We systematically overestimate skill and underestimate luck.', color: '#FBBF24' },
  { title: 'Skin in the Game', author: 'Nassim Taleb', category: 'economics', phase: 4, lesson: 'Never trust anyone who doesn\'t have skin in the game.', color: '#FCD34D' },
  { title: 'Zero to One', author: 'Peter Thiel', category: 'business', phase: 5, lesson: 'Competition is for losers — create monopolies.', quote: 'Every moment in business happens only once.', color: '#8B5CF6' },
  { title: 'The Hard Thing About Hard Things', author: 'Ben Horowitz', category: 'business', phase: 5, lesson: 'There\'s no recipe for hard decisions.', color: '#A78BFA' },

  // Philosophy & Spirituality (Ram Dass cluster)
  { title: 'Be Here Now', author: 'Ram Dass', category: 'spirituality', phase: 5, lesson: 'Presence is the ultimate edge — in markets and in life.', quote: 'The quieter you become, the more you can hear.', color: '#EC4899' },
  { title: 'Sapiens', author: 'Yuval Noah Harari', category: 'philosophy', phase: 5, lesson: 'Shared myths create shared reality — money is one of them.', color: '#F472B6' },
  { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', category: 'psychology', phase: 4, lesson: 'System 1 loses money. System 2 makes it.', color: '#FB923C' },
  { title: 'Meditations', author: 'Marcus Aurelius', category: 'philosophy', phase: 5, lesson: 'Control what you can. Accept what you can\'t.', color: '#F87171' },
  { title: 'The Almanack of Naval Ravikant', author: 'Eric Jorgenson', category: 'philosophy', phase: 5, lesson: 'Seek wealth, not money. Wealth is having assets that earn while you sleep.', color: '#38BDF8' },
  { title: 'Siddhartha', author: 'Hermann Hesse', category: 'spirituality', phase: 5, lesson: 'The river of life teaches what no guru can.', color: '#C084FC' },
  { title: 'Man\'s Search for Meaning', author: 'Viktor Frankl', category: 'philosophy', phase: 5, lesson: 'Those who have a why can bear almost any how.', color: '#FB7185' },
  { title: 'Atlas Shrugged', author: 'Ayn Rand', category: 'philosophy', phase: 3, lesson: 'The individual mind is the engine of progress.', color: '#4ADE80' },
  { title: 'Poor Charlie\'s Almanack', author: 'Charlie Munger', category: 'business', phase: 2, lesson: 'Multidisciplinary thinking creates unfair advantages.', color: '#2DD4BF' },
  { title: 'The Psychology of Money', author: 'Morgan Housel', category: 'psychology', phase: 5, lesson: 'Doing well with money is about behavior, not intelligence.', color: '#A3E635' },

  // More books for variety
  { title: 'Principles', author: 'Ray Dalio', category: 'business', phase: 4, lesson: 'Radical transparency beats comfortable opacity.', color: '#E879F9' },
  { title: 'The Dhando Investor', author: 'Mohnish Pabrai', category: 'value-investing', phase: 2, lesson: 'Heads I win, tails I don\'t lose much.', color: '#22D3EE' },
  { title: 'When Breath Becomes Air', author: 'Paul Kalanithi', category: 'philosophy', phase: 5, lesson: 'Mortality clarifies what matters.', color: '#F43F5E' },
  { title: 'Influence', author: 'Robert Cialdini', category: 'psychology', phase: 4, lesson: 'Understanding persuasion is understanding markets.', color: '#14B8A6' },
  { title: 'The Gene', author: 'Siddhartha Mukherjee', category: 'science', phase: 5, lesson: 'Complexity at the smallest scale mirrors complexity in markets.', color: '#84CC16' },
  { title: 'Genome', author: 'Matt Ridley', category: 'science', phase: 5, lesson: 'Nature runs on algorithms too.', color: '#06B6D4' },
  { title: 'Liar\'s Poker', author: 'Michael Lewis', category: 'business', phase: 3, lesson: 'Wall Street is a game — learn the rules before playing.', color: '#EAB308' },
  { title: 'Flash Boys', author: 'Michael Lewis', category: 'business', phase: 4, lesson: 'Speed is an edge — but fairness matters more.', color: '#F97316' },
  { title: 'Shoe Dog', author: 'Phil Knight', category: 'business', phase: 5, lesson: 'Every great company starts as a crazy idea.', color: '#EF4444' },
  { title: 'The Undoing Project', author: 'Michael Lewis', category: 'psychology', phase: 4, lesson: 'Our biases are predictable — and exploitable.', color: '#8B5CF6' },
  { title: 'Sapiens & The Art of War', author: 'Sun Tzu', category: 'philosophy', phase: 3, lesson: 'Know the enemy and know yourself — in a hundred battles you will never be defeated.', color: '#DC2626' },
  { title: 'Atomic Habits', author: 'James Clear', category: 'psychology', phase: 5, lesson: 'Small compounding improvements beat dramatic transformations.', color: '#16A34A' },
  { title: 'Deep Work', author: 'Cal Newport', category: 'psychology', phase: 5, lesson: 'Focus is the new IQ in the knowledge economy.', color: '#7C3AED' },
  { title: 'The Bhagavad Gita', author: 'Traditional', category: 'spirituality', phase: 5, lesson: 'Act without attachment to results — the ultimate trading mindset.', color: '#DB2777' },
  { title: 'Tao Te Ching', author: 'Lao Tzu', category: 'spirituality', phase: 5, lesson: 'The best trader does nothing and lets the market come to him.', color: '#0D9488' },
];

export const bookCategories = [
  { id: 'value-investing', label: 'Value Investing', color: '#387ED1' },
  { id: 'technical-analysis', label: 'Technical Analysis', color: '#00B386' },
  { id: 'philosophy', label: 'Philosophy', color: '#F472B6' },
  { id: 'business', label: 'Business', color: '#8B5CF6' },
  { id: 'science', label: 'Science', color: '#84CC16' },
  { id: 'spirituality', label: 'Spirituality', color: '#EC4899' },
  { id: 'psychology', label: 'Psychology', color: '#FB923C' },
  { id: 'economics', label: 'Economics', color: '#D4A853' },
];
