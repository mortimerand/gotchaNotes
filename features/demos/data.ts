export type Demo = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  updatedAt: string;
  cover?: string;
  launchUrl: string;
};

export const demos: Demo[] = [];
