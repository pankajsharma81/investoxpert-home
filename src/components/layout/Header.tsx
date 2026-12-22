import Container from "@/components/ui/Container";

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <Container className="flex items-center justify-between py-6 md:py-8">
        <a href="/" className="text-xl font-bold text-white">
          InvestoXpert
        </a>
        <a
          href="#contact"
          className="rounded-lg bg-white px-5 py-3 text-sm font-medium text-text"
        >
          Contact Us
        </a>
      </Container>
    </header>
  );
}