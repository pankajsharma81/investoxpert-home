import Container from "@/components/ui/Container";
import MediaCard from "@/components/ui/MediaCard";
import SectionHeading from "@/components/ui/SectionHeading";

const awards = [
  { badge: "Award", title: "Excellent Iconic Real Estate Consultancy", image: "/images/award-1.jpg" },
  { badge: "Award", title: "Excellence in Real Estate Consultancy (2025)", image: "/images/award-2.jpg" },
  { badge: "Award", title: "Emerging Proptech Brand of the Year", image: "/images/award-3.jpg" },
  { badge: "Media Coverage", title: "Excellence in Real Estate Advisory Services (2024)", image: "/images/award-4.jpg" },
];

export default function Awards() {
  return (
    <section className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Award & Recognition"
          title="A Decade of Trust. A Legacy of Excellence."
        />
        <ul className="mt-8 grid gap-5 lg:grid-cols-2">
          {awards.map((award) => (
            <li key={award.title}>
              <MediaCard {...award} />
            </li>
          ))}
        </ul>
        <a href="#" className="mt-6 block rounded-lg bg-accent py-3 text-center text-sm text-white">
          Click here to view all
        </a>
      </Container>
    </section>
  );
}