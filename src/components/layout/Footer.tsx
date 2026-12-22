import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="bg-black py-12 text-sm text-slate-300">
      <Container className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-bold text-white">InvestoXpert</p>
          <p className="mt-3">Comprehensive real estate solutions for our customers.</p>
        </div>
        <address className="not-italic">
          <p className="font-semibold text-white">Contact Us</p>
          <p className="mt-3">C-97, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301</p>
          <a href="mailto:info@investoxpert.com" className="mt-2 block">info@investoxpert.com</a>
        </address>
        <nav aria-label="Company">
          <p className="font-semibold text-white">Company</p>
          <ul className="mt-3 space-y-2">
            {["Home", "Careers", "About Us", "Contact Us"].map((link) => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Resources">
          <p className="font-semibold text-white">Resources</p>
          <ul className="mt-3 space-y-2">
            {["Privacy Policy", "Blog"].map((link) => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}