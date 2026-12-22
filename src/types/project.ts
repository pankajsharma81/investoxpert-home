export type ProjectCategory =
  | "luxury"
  | "high-roi"
  | "ready-to-move"
  | "under-construction";

export type Project = {
  id: string;
  name: string;
  location: string;
  price: string;
  tag: string;
  categories: ProjectCategory[];
  image: string;
  logo: string;
  config: string;
  possession: string;
  score: string;
};