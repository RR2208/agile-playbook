// Edit these values to rename the site. Everything else picks them up.
export const SITE = {
  title: "Coach's Compass",
  tagline: 'Practical Agile insights for Scrum teams, Product Owners and engineering leaders.',
  author: 'Rakesh Ranjan',
  linkedin: 'https://www.linkedin.com/in/rakesh-ranjan02/',
};

// To add a topic, add its name here. Posts use it in their `topic:` line.
export const TOPICS = ['Agile Mindset', 'Metrics', 'Product Ownership'] as const;

export const topicSlug = (t: string) => t.toLowerCase().replace(/\s+/g, '-');

// Prefixes a path with the site's base folder (needed on GitHub Pages, where the
// site lives at /agile-playbook/). Use it for every internal link: url('/about/')
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
