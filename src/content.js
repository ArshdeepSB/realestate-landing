// All copy, stats and media live here. Everything below is fictional placeholder content.
const img = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const brand = { name: 'Rohit Memhi', suffix: 'Realty', phone: '(555) 010-8800', email: 'hello@rohitmemhi.example' }

export const hero = {
  video: 'https://videos.pexels.com/video-files/7578544/7578544-hd_1920_1080_30fps.mp4',
  poster: img('photo-1613490493576-7fde63acd811', 2000),
  portrait: img('photo-1560250097-0b93528c311a', 900),
  eyebrow: 'The #1 Luxury Agent in the Region',
  title: 'Your home is not a listing. It\u2019s a legacy.',
  subtitle:
    'Most agents list your home and hope. We engineer the sale \u2014 and 9 out of 10 times, buyers pay more than they ever planned to. Ready to see what yours is really worth?',
  primary: 'Get My Private Valuation',
  secondary: 'Watch How We Win',
}

export const nav = [
  { label: 'Results', href: '#results' },
  { label: 'Awards', href: '#awards' },
  { label: 'Why Us', href: '#why' },
  { label: 'Difference', href: '#different' },
  { label: 'Stories', href: '#stories' },
]

export const stats = [
  { value: 2400, suffix: '+', label: 'Homes sold', note: 'More than any agent in the county.' },
  { value: 3.8, prefix: '$', suffix: 'B', decimals: 1, label: 'Closed volume', note: 'Billions, not promises.' },
  { value: 11, label: 'Avg. days on market', note: 'The market averages 47.' },
  { value: 104, suffix: '%', label: 'Of asking price achieved', note: 'We don\u2019t negotiate down. We negotiate up.' },
]

export const awards = [
  { title: '#1 Agent Nationwide', org: 'Luxury Property Review', year: '2025' },
  { title: 'Platinum Circle', org: 'Estate Masters Guild', year: '2021\u20132025' },
  { title: 'Top 1% of Agents', org: 'Global Realty Index', year: '2025' },
  { title: 'Broker of the Decade', org: 'Urban Housing Awards', year: '2024' },
  { title: 'Client Choice Gold', org: 'HomeTrust Ratings', year: '2023\u20132025' },
]
export const press = ['Forbes-style Weekly', 'The Property Ledger', 'Metro Business Journal', 'Skyline Digest', 'Prime Living']

export const whyUs = {
  eyebrow: 'Why hire us',
  title: 'Three goals. One obsession: your outcome.',
  intro: 'Whether you\u2019re letting go, moving in, or building wealth \u2014 the difference between good and extraordinary is who\u2019s in your corner.',
  tabs: [
    {
      id: 'sellers',
      label: 'Sellers',
      hook: 'Every day your home sits unsold, it costs you money.',
      body: 'We don\u2019t wait for buyers \u2014 we summon them. A private-network preview, cinematic marketing and data-driven pricing create urgency before the sign even goes up.',
      points: ['Sells in 11 days on average', 'Average 104% of asking price', 'Zero upfront marketing costs', 'Stress-free, white-glove staging'],
      cta: 'Find Out What I\u2019d Net',
      image: img('photo-1600596542815-ffad4c1539a9'),
    },
    {
      id: 'buyers',
      label: 'Buyers',
      hook: 'The best homes are gone before they\u2019re ever listed.',
      body: 'Our buyers get in first. Off-market access, sharp negotiation and a team that spots hidden flaws \u2014 and hidden bargains \u2014 before anyone else.',
      points: ['Early access to off-market homes', 'Win bidding wars without overpaying', 'Inspection & renovation insight', 'Lender and legal concierge'],
      cta: 'Get First Access',
      image: img('photo-1600585154340-be6161a56a0c'),
    },
    {
      id: 'investors',
      label: 'Investors',
      hook: 'Smart money doesn\u2019t chase the market. It reads it.',
      body: 'We underwrite every deal like it\u2019s our own capital. Yield models, neighborhood trajectory and exit strategy \u2014 before you sign anything.',
      points: ['Pre-vetted high-yield portfolio', 'Neighborhood growth forecasting', 'Off-market & pre-development deals', 'Property management partners'],
      cta: 'See Investor Deals',
      image: img('photo-1564013799919-ab600027ffc6'),
    },
  ],
}

export const different = {
  eyebrow: 'What makes us different',
  title: 'Anyone can put up a sign. Almost no one can do this.',
  intro: 'We\u2019re not a bigger version of the average brokerage. We\u2019re a different category entirely.',
  items: [
    { n: '01', title: 'The Private Network', text: '1,800 qualified, pre-approved buyers on call. Your home is in front of them before it hits public listings.' },
    { n: '02', title: 'Cinematic Marketing', text: 'Film-grade video, drone, 3D tours and editorial photography. Your home is presented like a masterpiece, because it is one.' },
    { n: '03', title: 'Pricing Intelligence', text: 'Proprietary data on 40,000+ comparable sales. We price to ignite bidding, not to invite haggling.' },
    { n: '04', title: 'Negotiation Obsession', text: 'Our closers have negotiated over $3.8B in deals. Their only job is the number on the last page.' },
    { n: '05', title: 'True Concierge Care', text: 'Movers, stagers, lenders, lawyers \u2014 one call handles it all. You just show up and collect the keys.' },
  ],
}

export const testimonials = [
  {
    quote: 'Two agents told us to expect six months. Rohit\u2019s team had three offers in nine days and we closed $180,000 over asking. I still can\u2019t believe it.',
    name: 'Margaret & David Holloway',
    role: 'Sellers \u2014 Lakeshore Estate',
    image: img('photo-1544005313-94ddf0286df2', 200),
  },
  {
    quote: 'I\u2019d lost two bids already. Rohit got me into a home that never appeared online \u2014 and negotiated it $60K under the seller\u2019s ask. Unreal.',
    name: 'Priya Raman',
    role: 'Buyer \u2014 Downtown Penthouse',
    image: img('photo-1573496359142-b8d87734a5a2', 200),
  },
  {
    quote: 'Eleven properties, one advisor, zero regrets. His underwriting is better than my analysts\u2019. My portfolio has doubled in four years.',
    name: 'James Okafor',
    role: 'Investor \u2014 Multi-family Portfolio',
    image: img('photo-1500648767791-00dcc994a43e', 200),
  },
]

export const cta = {
  title: 'Curious what your home could really sell for?',
  text: 'Most owners underestimate their value by 8\u201312%. Find out in 60 seconds \u2014 private, free, no obligation.',
  button: 'Reveal My Home\u2019s Value',
}
