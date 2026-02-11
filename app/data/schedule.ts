export interface ScheduleDay {
  day: number
  date: string
  theme: string
  tagline: string
  sessions: { time: string; title: string; speaker?: string }[]
}

export const schedule: ScheduleDay[] = [
  {
    day: 1,
    date: 'March 24, 2026',
    theme: 'Foundation',
    tagline: 'Build the base that everything else sits on.',
    sessions: [
      { time: '11:00 AM', title: 'Opening Keynote: The Scale Mindset', speaker: 'Kevin Harrington' },
      { time: '11:45 AM', title: 'Profit First: Fix Your Money Before You Scale', speaker: 'Mike Michalowicz' },
      { time: '12:30 PM', title: 'Systems That Scale: Building Infrastructure That Doesn\'t Break' },
      { time: '1:30 PM', title: 'The Brand Foundation: Why Nobody Buys From Boring' },
      { time: '2:15 PM', title: 'Panel: What I Wish I Knew Before 7 Figures' },
      { time: '3:15 PM', title: 'Workshop: Audit Your Business in 60 Minutes' },
    ],
  },
  {
    day: 2,
    date: 'March 25, 2026',
    theme: 'Scale',
    tagline: 'From working in it to working on it.',
    sessions: [
      { time: '11:00 AM', title: 'AI & Automation: The Unfair Advantage' },
      { time: '11:45 AM', title: 'Growth Hacking for Established Businesses', speaker: 'David Arnoux' },
      { time: '12:30 PM', title: 'Building Teams That Don\'t Need Babysitting' },
      { time: '1:30 PM', title: 'Sales Systems: From Hustle to Machine' },
      { time: '2:15 PM', title: 'Panel: Scaling Without Burning Out' },
      { time: '3:15 PM', title: 'Workshop: Your 90-Day Scale Blueprint' },
    ],
  },
  {
    day: 3,
    date: 'March 26, 2026',
    theme: 'Dominate',
    tagline: 'Stop competing. Start leading.',
    sessions: [
      { time: '11:00 AM', title: 'The Unstoppable Mindset', speaker: 'Nick Santonastasso' },
      { time: '11:45 AM', title: 'Marketing That Compounds: Beyond the Algorithm' },
      { time: '12:30 PM', title: 'From Operator to CEO: The Identity Shift' },
      { time: '1:30 PM', title: 'Building Your Empire: Multiple Revenue Streams' },
      { time: '2:15 PM', title: 'Panel: The Future of Business in an AI World' },
      { time: '3:15 PM', title: 'Closing Keynote: Your Next Move' },
    ],
  },
]
