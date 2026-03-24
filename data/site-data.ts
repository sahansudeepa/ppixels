export type Service = {
  slug: string;
  name: string;
  summary: string;
  audience: string;
  deliverables: string[];
};

export type PortfolioGroup = {
  title: string;
  description: string;
  meta: string;
};

export const stats = [
  { value: '5', label: 'Primary service verticals' },
  { value: '12', label: 'Recommended launch pages' },
  { value: '100%', label: 'Custom-coded approach' },
  { value: 'Mobile', label: 'First design priority' },
];

export const services: Service[] = [
  {
    slug: 'real-estate-photography',
    name: 'Real Estate Photography',
    summary:
      'Designed for agents, developers, and property marketers who need polished listing imagery with fast commercial appeal.',
    audience:
      'Ideal for real estate agencies, developers, builders, and property marketers who need listing-ready visuals that feel premium and trustworthy.',
    deliverables: ['Interior photography', 'Exterior photography', 'Twilight options', 'Listing-ready image delivery'],
  },
  {
    slug: 'airbnb-photography',
    name: 'Airbnb Photography',
    summary:
      'Built for hosts and short-stay operators who want stronger presentation, better booking confidence, and premium visual storytelling.',
    audience:
      'Best for Airbnb hosts, holiday rentals, and short-stay accommodation providers looking to improve listing appeal and perceived value.',
    deliverables: ['Styled room imagery', 'Lifestyle-led compositions', 'Amenity highlights', 'Booking-platform-ready delivery'],
  },
  {
    slug: 'event-photography',
    name: 'Event Photography',
    summary:
      'Professional coverage for launches, business events, and branded experiences where atmosphere and details matter.',
    audience:
      'A strong fit for businesses, venues, agencies, and event organisers who need reliable coverage and clean brand presentation.',
    deliverables: ['Speaker coverage', 'Crowd and atmosphere shots', 'Brand detail captures', 'Fast post-event gallery delivery'],
  },
  {
    slug: '3d-virtual-tours',
    name: '3D Virtual Tours',
    summary:
      'Immersive walkthrough experiences that help audiences explore spaces remotely and engage with listings more deeply.',
    audience:
      'Perfect for property marketers, agents, builders, and accommodation operators who want a more immersive digital viewing experience.',
    deliverables: ['Immersive virtual walkthroughs', 'Shareable viewing links', 'Remote inspection support', 'Enhanced listing engagement'],
  },
  {
    slug: 'floor-plans',
    name: 'Floor Plans',
    summary:
      'Clean, practical floor plan deliverables that add clarity to listings and support better buyer understanding.',
    audience:
      'Useful for residential listings, short-stay properties, and commercial spaces where layout clarity helps the buyer or guest understand the space faster.',
    deliverables: ['2D layout visuals', 'Listing support assets', 'Clear room flow presentation', 'Optional bundled delivery with photography'],
  },
];

export const processSteps = [
  {
    title: 'Enquire',
    description: 'Clients land on a relevant service page and request a quote with the exact service mix they need.',
  },
  {
    title: 'Schedule',
    description: 'You confirm timing, prep requirements, access details, and property or event needs.',
  },
  {
    title: 'Capture',
    description: 'The shoot is executed with a premium, organised, commercially consistent approach.',
  },
  {
    title: 'Deliver',
    description: 'Edited assets are delivered in a format ready for listings, campaigns, and digital promotion.',
  },
  {
    title: 'Convert',
    description: 'The final visuals help the client present more strongly and drive enquiries or bookings.',
  },
  {
    title: 'Retain',
    description: 'Strong service presentation leads to repeat work and long-term commercial relationships.',
  },
];

export const portfolioGroups: PortfolioGroup[] = [
  {
    title: 'Real Estate Portfolio',
    description:
      'Interior, exterior, twilight, and listing-ready imagery organised for agencies, developers, and residential marketing.',
    meta: 'High-intent property work',
  },
  {
    title: 'Airbnb Portfolio',
    description:
      'Lifestyle-led accommodation imagery that helps hosts improve the look and feel of their online listings.',
    meta: 'Short-stay presentation',
  },
  {
    title: 'Events Portfolio',
    description:
      'Professional event coverage showing energy, brand moments, speakers, guests, and key atmosphere details.',
    meta: 'Brand and experience coverage',
  },
];

export const serviceAreas = [
  {
    name: 'Primary Metro Area',
    description:
      'Replace this with your main city or metro region. This page becomes the hub for local search relevance.',
  },
  {
    name: 'Surrounding Suburbs',
    description:
      'Add the suburbs or districts you most commonly serve, especially the areas tied to higher-value property work.',
  },
  {
    name: 'Regional Travel',
    description:
      'Mention travel availability for larger projects, premium accommodation, destination events, or commercial shoots.',
  },
];

export const faqs = [
  {
    question: 'Should events sit on the website if property services are the main focus?',
    answer:
      'Yes. Keep events as a secondary service line. Property-related services should lead the positioning because they are easier to package, repeat, and rank locally.',
  },
  {
    question: 'Is it better to brand the business like a company even if one person is shooting?',
    answer:
      'Yes. A studio-style brand feels more scalable and commercially credible, especially for real estate agencies, accommodation operators, and recurring business clients.',
  },
  {
    question: 'Why split services into separate pages?',
    answer:
      'Separate pages improve message clarity for each customer type and create stronger SEO targets for each service category.',
  },
  {
    question: 'Should pricing be shown?',
    answer:
      'A starting-from price can help qualify leads, but many commercial projects still work better with custom quotes based on scope, travel, and deliverables.',
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
