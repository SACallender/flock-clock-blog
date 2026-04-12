// Group definitions: add a new group by editing this file and setting
// `group:` in a post's frontmatter. Do not hardcode group metadata elsewhere.

export type GroupKey = 'fruits' | 'grains';

export interface Group {
  key: GroupKey;
  label: string;
  tagline: string;
  accent: string; // CSS variable reference
}

export const groups: Record<GroupKey, Group> = {
  fruits: {
    key: 'fruits',
    label: 'Fruits',
    tagline: 'What fruits are safe for your flock — and which ones to skip.',
    accent: 'var(--sage)',
  },
  grains: {
    key: 'grains',
    label: 'Grains & Carbs',
    tagline: 'The truth about bread, rice, and other carb-heavy treats.',
    accent: 'var(--amber)',
  },
};

// Render order on the homepage.
export const groupOrder: GroupKey[] = ['fruits', 'grains'];
