// Edit these values to rename the site. Everything else picks them up.
export const SITE = {
  title: "Let's Talk Agile",
  tagline: 'Practical Agile insights for Scrum teams, Product Owners and engineering leaders.',
  author: 'Rakesh Ranjan',
  linkedin: 'https://www.linkedin.com/in/rakesh-ranjan02/',
  youtube: 'https://www.youtube.com/@rakeshiitk',
};

// Videos from the YouTube channel. To add one, copy the ID from its address
// (youtube.com/watch?v=THIS_PART) and add a line here.
export const VIDEOS = [
  { id: 'B7tL2z_KMVc', title: `"Let's Talk Agile"!`, length: '0:31' },
  { id: 'QAHMAbyQu6Q', title: 'Who is an Agile Coach', length: '3:00' },
  { id: 'Wxlg7nUt12Y', title: 'How Real User Insights Can Reshape Your Next Sprint', length: '2:58' },
];

// To add a topic, add its name here. Posts use it in their `topic:` line.
export const TOPICS = ['Agile Mindset', 'Metrics', 'Product Ownership'] as const;

export const topicSlug = (t: string) => t.toLowerCase().replace(/\s+/g, '-');

// Prefixes a path with the site's base folder (needed on GitHub Pages, where the
// site lives at /agile-playbook/). Use it for every internal link: url('/about/')
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
