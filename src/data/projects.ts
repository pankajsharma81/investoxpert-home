import type { Project } from "@/types/project";

const projects: Project[] = [
  { id: "samsara-vilasa", name: "Samsara Vilasa 2.0", location: "Sector 63, Gurgaon", price: "₹ 4.97 Cr*", tag: "Luxury", categories: ["luxury", "under-construction"], image: "/images/project-1.png", logo: "/images/logo-adani.png", config: "3,4 BHK", possession: "Dec 2027", score: "9.2" },
  { id: "ace-the-nest", name: "Ace The Nest Noida", location: "Sector 22A, Greater Noida", price: "₹ 55 Lakhs*", tag: "New Launch", categories: ["under-construction"], image: "/images/project-2.png", logo: "/images/logo-ace.png", config: "1 BHK residences", possession: "Dec 2026", score: "9.5" },
  { id: "m3m-capital", name: "M3M Capital Gurgaon", location: "Sector 113, Gurugram", price: "₹ 2.93 Cr*", tag: "Premium", categories: ["luxury", "ready-to-move"], image: "/images/project-3.png", logo: "/images/logo-m3m.png", config: "2,4 BHK residences", possession: "Dec 2026", score: "9.8" },
  { id: "emaar-urban-oasis", name: "Emaar Urban Oasis", location: "Sector 71, Gurgaon", price: "₹ 4 Cr*", tag: "High ROI", categories: ["high-roi", "under-construction"], image: "/images/project-4.png", logo: "/images/logo-m3m.png", config: "3,4 BHK residences", possession: "Dec 2027", score: "9.5" },
];

export async function getProjects(): Promise<Project[]> {
  return projects;
}