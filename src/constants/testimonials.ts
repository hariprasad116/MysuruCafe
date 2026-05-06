export interface Testimonial {
  id: string;
  text: string;
  author: string;
  location: string;
  rating: number;
  initials: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testimonial-1',
    text: 'The filter coffee here transports me to my grandmother\'s kitchen in Mysuru. Nothing else comes close.',
    author: 'Priya Nair',
    location: 'Bengaluru',
    rating: 5,
    initials: 'PN',
  },
  {
    id: 'testimonial-2',
    text: 'I\'ve had dosas across 14 countries. Mysuru Cafe\'s Ghee Roast Dosa is simply unbeatable. It\'s not food — it\'s memory.',
    author: 'Vikram Shenoy',
    location: 'Dubai',
    rating: 5,
    initials: 'VS',
  },
  {
    id: 'testimonial-3',
    text: 'The ambience, the warmth of the staff, the freshness of every item — this is what hospitality feels like.',
    author: 'Ananya Krishnaswamy',
    location: 'Chennai',
    rating: 5,
    initials: 'AK',
  },
  {
    id: 'testimonial-4',
    text: 'Visiting Mysuru Cafe every Sunday is our family tradition. The Idli here is softer than anywhere I\'ve ever been.',
    author: 'Ramesh Gupta',
    location: 'Hyderabad',
    rating: 5,
    initials: 'RG',
  },
];
