export interface Speaker {
  name: string
  title: string
  company: string
  bio: string
  image: string
  headliner?: boolean
  social?: {
    linkedin?: string
    twitter?: string
    website?: string
  }
}

export const speakers: Speaker[] = [
  // HEADLINERS
  {
    name: 'Kevin Harrington',
    title: 'Original Shark',
    company: 'Shark Tank / As Seen on TV',
    bio: 'One of the original sharks on ABC\'s Shark Tank and the inventor of the infomercial as we know it. Kevin has launched over 500 products generating more than $6 billion in global sales.',
    image: 'https://ui-avatars.com/api/?name=Kevin+Harrington&size=400&background=D4AF37&color=fff&bold=true',
    headliner: true,
    social: { website: 'https://kevinharrington.tv' },
  },
  {
    name: 'Mike Michalowicz',
    title: 'Best-Selling Author',
    company: 'Profit First / Fix This Next',
    bio: 'Author of Profit First, Clockwork, Fix This Next, and other business bestsellers that have transformed how over 100,000 businesses manage money and operations. Former small business columnist for The Wall Street Journal.',
    image: 'https://ui-avatars.com/api/?name=Mike+Michalowicz&size=400&background=D4AF37&color=fff&bold=true',
    headliner: true,
    social: { website: 'https://mikemichalowicz.com' },
  },
  // CONFIRMED SPEAKERS
  {
    name: 'Nick Santonastasso',
    title: 'Motivational Speaker & Entrepreneur',
    company: 'Nick Santonastasso Inc.',
    bio: 'Born with Hanhart syndrome, Nick became the youngest person with the condition to compete in bodybuilding. A viral social media sensation, bestselling author, and motivational powerhouse who has shared stages with Tony Robbins.',
    image: 'https://ui-avatars.com/api/?name=Nick+Santonastasso&size=400&background=6366f1&color=fff&bold=true',
    social: { website: 'https://nicksantonastasso.com' },
  },
  {
    name: 'Shawn Dill',
    title: 'CEO',
    company: 'The Specific Chiropractic Centers',
    bio: 'CEO of The Specific Chiropractic Centers and co-founder of Black Diamond Club, a high-level mastermind for entrepreneurs. Known for scaling practices and building world-class business systems.',
    image: 'https://ui-avatars.com/api/?name=Shawn+Dill&size=400&background=8b5cf6&color=fff&bold=true',
    social: { website: 'https://thespecific.com' },
  },
  {
    name: 'Lacey Book',
    title: 'Co-Founder',
    company: 'The Specific Chiropractic Centers',
    bio: 'Co-founder of The Specific Chiropractic Centers and Black Diamond Club. A powerhouse entrepreneur who helps business owners scale with precision systems and leadership frameworks.',
    image: 'https://ui-avatars.com/api/?name=Lacey+Book&size=400&background=ec4899&color=fff&bold=true',
    social: { website: 'https://thespecific.com' },
  },
  {
    name: 'David Arnoux',
    title: 'Growth Hacking Expert',
    company: 'Growth Tribe',
    bio: 'Co-founder of Growth Tribe, Europe\'s leading growth academy. David has trained thousands of marketers and entrepreneurs in data-driven growth strategies used by companies like Booking.com and Adidas.',
    image: 'https://ui-avatars.com/api/?name=David+Arnoux&size=400&background=06b6d4&color=fff&bold=true',
    social: { website: 'https://growthtribe.io' },
  },
  {
    name: 'Colton Boothby',
    title: 'Scaling Strategist',
    company: 'Growth Architect',
    bio: 'Helps founders and agency owners build the systems and teams they need to scale past 7 figures without burning out.',
    image: 'https://ui-avatars.com/api/?name=Colton+Boothby&size=400&background=3b82f6&color=fff&bold=true',
  },
  {
    name: 'Jamie Danes',
    title: 'Business Strategist',
    company: 'Scale Expert',
    bio: 'Strategic advisor to high-growth companies, specializing in revenue optimization and operational efficiency at scale.',
    image: 'https://ui-avatars.com/api/?name=Jamie+Danes&size=400&background=10b981&color=fff&bold=true',
  },
  {
    name: 'Jorden Williams',
    title: 'Entrepreneur & Operator',
    company: 'Business Builder',
    bio: 'Serial entrepreneur with a track record of building and scaling businesses through innovative systems and relentless execution.',
    image: 'https://ui-avatars.com/api/?name=Jorden+Williams&size=400&background=f59e0b&color=fff&bold=true',
  },
  {
    name: 'Mike Copeland',
    title: 'Founder & CEO',
    company: 'Assistable.ai',
    bio: 'Founder of Assistable.ai, building AI-powered automation infrastructure that helps businesses scale without breaking. The mind behind Built to Scale.',
    image: 'https://ui-avatars.com/api/?name=Mike+Copeland&size=400&background=ef4444&color=fff&bold=true',
  },
  {
    name: 'Raymond Carnes',
    title: 'Agency Growth Expert',
    company: 'Scaling Specialist',
    bio: 'Helps agencies break through revenue plateaus with proven frameworks for client acquisition, team building, and operational excellence.',
    image: 'https://ui-avatars.com/api/?name=Raymond+Carnes&size=400&background=8b5cf6&color=fff&bold=true',
  },
  {
    name: 'Chris Lee',
    title: 'Agency Expert & Consultant',
    company: 'Business Strategist',
    bio: 'Veteran operator who has scaled multiple businesses from startup to exit. Known for no-BS advice on building sustainable, profitable companies.',
    image: 'https://ui-avatars.com/api/?name=Chris+Lee&size=400&background=14b8a6&color=fff&bold=true',
  },
  {
    name: 'David Casem',
    title: 'Growth Strategist',
    company: 'Infrastructure Expert',
    bio: 'Specializes in building the infrastructure and systems required for rapid, sustainable business growth. From chaos to clarity.',
    image: 'https://ui-avatars.com/api/?name=David+Casem&size=400&background=f97316&color=fff&bold=true',
  },
  {
    name: 'Shiv',
    title: 'Automation Strategist',
    company: 'Agency Growth',
    bio: 'Helps agencies systemize and scale through intelligent automation, AI integration, and operational frameworks that eliminate bottlenecks.',
    image: 'https://ui-avatars.com/api/?name=Shiv&size=400&background=6366f1&color=fff&bold=true',
  },
  {
    name: 'Nathan Fudge',
    title: 'Business Builder',
    company: 'Entrepreneur',
    bio: 'An entrepreneur focused on building scalable businesses through innovation, strategic partnerships, and operational efficiency.',
    image: 'https://ui-avatars.com/api/?name=Nathan+Fudge&size=400&background=a855f7&color=fff&bold=true',
  },
  {
    name: 'Jordan Tomkiewicz',
    title: 'Growth Operator',
    company: 'Scale Expert',
    bio: 'Focused on helping businesses implement growth systems that actually work — not theory, but execution-ready frameworks.',
    image: 'https://ui-avatars.com/api/?name=Jordan+Tomkiewicz&size=400&background=0ea5e9&color=fff&bold=true',
  },
  {
    name: 'Dasha Fomina',
    title: 'Business Strategist',
    company: 'Growth Consultant',
    bio: 'Strategic consultant helping founders and teams unlock their next level of growth through data-driven decisions and bold execution.',
    image: 'https://ui-avatars.com/api/?name=Dasha+Fomina&size=400&background=f43f5e&color=fff&bold=true',
  },
  {
    name: 'Josh Antunes',
    title: 'Entrepreneur & Operator',
    company: 'Business Scaling',
    bio: 'Operator and builder who thrives on taking businesses from good to unstoppable through strategic systems and relentless focus.',
    image: 'https://ui-avatars.com/api/?name=Josh+Antunes&size=400&background=84cc16&color=fff&bold=true',
  },
]

export const headliners = speakers.filter(s => s.headliner)
export const regularSpeakers = speakers.filter(s => !s.headliner)
