import Image from "next/image";
import Link from "next/link";

const company = ["Home", "Careers", "About Us", "Contact Us"];
const resources = ["Privacy Policy", "Blog"];

function LinkColumn({ title, label, links }: { title: string; label: string; links: string[] }) {
  return (
    <nav aria-label={label}>
      <p className="text-lg font-semibold">{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="hover:text-accent">{link}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="bg-black py-12 text-base text-white lg:min-h-[496px] lg:py-[155px]">
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-[386fr_380fr_291fr_223fr] lg:gap-0 lg:px-20">
        <div className="lg:pr-12">
          <Link href="/" className="inline-block">
            <Image src="/images/logo.svg" alt="InvestoXpert" width={142} height={60} className="h-auto w-[142px]" />
          </Link>
          <p className="mt-8 max-w-[340px] leading-6">
            InvestoXpert is one of the fastest growing companies in real estate
            arena offering comprehensive real estate solutions to fulfill myriad
            requirements of customers.
          </p>
        </div>

        <address className="not-italic lg:pr-12">
          <p className="text-lg font-semibold">Contact Us</p>
          <p className="mt-4 max-w-[310px] leading-6">
            C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)
          </p>
          <p className="mt-3">
            CALL US: <a href="tel:9880083870">9880083870</a>
          </p>
          <p className="mt-3 break-words">
            MAIL US: <a href="mailto:info@investoxpert.com">info@investoxpert.com</a>
          </p>
        </address>

        <LinkColumn title="Contact Us" label="Company" links={company} />
        <LinkColumn title="Resources" label="Resources" links={resources} />
      </div>
    </footer>
  );
}