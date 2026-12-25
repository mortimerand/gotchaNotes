export type Asset = {
  id: string;
  title: string;
  altText: string;
  src: string;
  category: string;
  tags: string[];
  width: number;
  height: number;
};

export const assets: Asset[] = [];
