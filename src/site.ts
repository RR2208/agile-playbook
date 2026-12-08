// Edit these values to rename the site. Everything else picks them up.
export const SITE = {
  title: "Coach's Compass",
  tagline: 'Practical agile playbooks, templates and ideas for teams and coaches.',
  author: 'Your Name',
};

export const TOPICS = ['Scrum', 'Kanban', 'Retrospectives', 'Coaching', 'Facilitation'] as const;

export const topicSlug = (t: string) => t.toLowerCase();

// Prefixes a path with the site's base folder (needed on GitHub Pages, where the
// site lives at /agile-playbook/). Use it for every internal link: url('/about/')
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
