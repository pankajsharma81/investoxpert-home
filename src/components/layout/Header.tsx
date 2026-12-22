import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <Container className="flex items-center justify-between py-6 md:py-8">
        <Link href="/">
          <Image
            src="/images/logo.svg"
            alt="InvestoXpert"
            width={142}
            height={60}
            priority
            className="h-auto w-28 md:w-36"
          />
        </Link>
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