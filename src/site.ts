// Edit these values to rename the site. Everything else picks them up.
export const SITE = {
  title: "Coach's Compass",
  tagline: 'Practical agile playbooks, templates and ideas for teams and coaches.',
  author: 'Your Name',
};

export const TOPICS = ['Scrum', 'Kanban', 'Retrospectives', 'Coaching', 'Facilitation'] as const;

export const topicSlug = (t: string) => t.toLowerCase();
