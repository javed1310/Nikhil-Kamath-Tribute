export interface PhilanthropyOrg {
  name: string;
  focus: string;
  description: string;
  impactAreas: string[];
  value?: string;
}

export const philanthropyOrgs: PhilanthropyOrg[] = [
  {
    name: 'Rainmatter Foundation',
    focus: 'Climate & Environment',
    description: 'Backs startups and non-profits working on climate change, sustainable agriculture, and ecological restoration in India.',
    impactAreas: ['Climate Tech', 'Sustainable Agriculture', 'Ecological Restoration'],
    value: '₹300 Cr Earth Fund',
  },
  {
    name: 'Giving Pi',
    focus: 'Strategic Philanthropy',
    description: 'A platform connecting philanthropists with high-impact organizations. Makes giving smarter, more data-driven.',
    impactAreas: ['Education', 'Health', 'Livelihoods'],
  },
  {
    name: 'YUVA',
    focus: 'Youth Empowerment',
    description: 'Programs focused on urban youth development — skill-building, employability, and civic engagement.',
    impactAreas: ['Youth Development', 'Skill Building', 'Civic Engagement'],
  },
  {
    name: 'Young India Philanthropy Pledge (YIPP)',
    focus: 'Pledge Movement',
    description: 'Indians under 45 pledging to give meaningfully during their lifetime. Inspired by but distinct from the Giving Pledge.',
    impactAreas: ['Philanthropy Culture', 'Next-Gen Giving'],
  },
];

export const capitalFlowData = {
  source: 'Nikhil Kamath',
  netWorth: '$3.3B',
  pledgeDate: 'June 2023',
  pledgeAge: 36,
  channels: [
    {
      org: 'Rainmatter',
      flows: ['Climate Tech', 'Sustainable Agriculture', 'Ecological Restoration'],
    },
    {
      org: 'Giving Pi',
      flows: ['Education', 'Health', 'Livelihoods'],
    },
    {
      org: 'YUVA',
      flows: ['Youth Development', 'Skill Building'],
    },
    {
      org: 'WTFund',
      flows: ['Entrepreneurship', 'Small Town Founders'],
    },
  ],
};

export const philanthropyStats = {
  givingPledgeYear: 2023,
  age: 36,
  title: 'Youngest Indian signatory',
  time100: 'TIME100 Philanthropy 2025',
  yippSignatories: 150, // approximate
};
