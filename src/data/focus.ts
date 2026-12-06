export type FocusItem = {
  num: string;
  title: string;
  text: string;
  image: 'experiences' | 'tourism' | 'lifestyle' | 'events' | 'creative' | 'community';
  alt: string;
};

export const focus: FocusItem[] = [
  {
    num: '01',
    title: 'Experiences',
    text: 'Concepts that bring people, places, and moments together.',
    image: 'experiences',
    alt: 'Two guests sharing breakfast on a terrace above a crater lake at sunrise.',
  },
  {
    num: '02',
    title: 'Tourism & destination concepts',
    text: 'Ideas shaped around the character and potential of a place.',
    image: 'tourism',
    alt: 'Mist settling over the hills and fields of western Uganda at dusk.',
  },
  {
    num: '03',
    title: 'Lifestyle activations',
    text: 'Thoughtful ways for audiences to engage with culture and lifestyle.',
    image: 'lifestyle',
    alt: 'A small group sharing drinks on a rooftop terrace above the city at night.',
  },
  {
    num: '04',
    title: 'Event production & creative direction',
    text: 'Planning and creative thinking for purposeful gatherings.',
    image: 'events',
    alt: 'Guests seated at a candlelit outdoor dinner while a singer performs.',
  },
  {
    num: '05',
    title: 'Partnership & sponsorship concepts',
    text: 'Collaborative ideas that align shared interests and value.',
    image: 'creative',
    alt: 'A creative team reviewing photography together around a table.',
  },
  {
    num: '06',
    title: 'Brand & community experiences',
    text: 'Moments designed to encourage meaningful connection.',
    image: 'community',
    alt: 'Warm architectural detail of a hospitality venue at night.',
  },
];
