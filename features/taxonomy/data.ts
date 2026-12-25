export type CategoryIcon = "activity" | "botany" | "biology" | "training" | "code" | "other";

export type Category = {
  slug: string;
  name: string;
  description: string;
  icon: CategoryIcon;
};

export const categories: Category[] = [
  {
    slug: "rehabilitation",
    name: "运动康复",
    description: "功能恢复与康复训练",
    icon: "activity",
  },
  {
    slug: "botany",
    name: "植物学",
    description: "植物形态、分类与观察",
    icon: "botany",
  },
  {
    slug: "anatomy-biology",
    name: "解剖学与生物学",
    description: "人体结构与生命机制",
    icon: "biology",
  },
  {
    slug: "training",
    name: "运动训练",
    description: "力量、体能与训练方法",
    icon: "training",
  },
  {
    slug: "algorithms-technology",
    name: "算法与技术",
    description: "算法、编程与工具实践",
    icon: "code",
  },
  {
    slug: "other",
    name: "其他",
    description: "跨主题的学习与记录",
    icon: "other",
  },
];
