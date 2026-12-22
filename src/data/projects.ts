import type { Project } from "@/types/project";

const projects: Project[] = [
  {
    id: "samsara-vilasa",
    name: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurgaon",
    price: "₹4.97 Cr",
    tag: "Luxury",
    categories: ["luxury", "under-construction"],
    image: "/images/project-1.jpg",
  },
  {
    id: "ace-the-next",
    name: "Ace The Next",
    location: "Noida",
    price: "₹55 Lakhs",
    tag: "New Launch",
    categories: ["under-construction"],
    image: "/images/project-2.jpg",
  },
  {
    id: "m3m-capital",
    name: "M3M Capital Gurgaon",
    location: "Sector 113, Gurgaon",
    price: "₹2.53 Cr",
    tag: "Premium",
    categories: ["luxury", "ready-to-move"],
    image: "/images/project-3.jpg",
  },
  {
    id: "emaar-urban-oasis",
    name: "Emaar Urban Oasis",
    location: "Sector 62, Gurgaon",
    price: "₹4 Cr",
    tag: "High ROI",
    categories: ["high-roi", "under-construction"],
    image: "/images/project-4.jpg",
  },
];

export async function getProjects(): Promise<Project[]> {
  return projects;
}