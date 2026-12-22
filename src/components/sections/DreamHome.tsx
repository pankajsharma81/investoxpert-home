import Container from "@/components/ui/Container";

export default function DreamHome() {
  return (
    <section className="bg-slate-50 py-16">
      <Container className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold md:text-4xl">
            Your Dream Home Is Just One Connection Away
          </h2>
          <p className="mt-4 text-sm text-slate-500">
            Personal advice and the right opportunities to help you invest with confidence.
          </p>
          <a href="#contact" className="mt-6 inline-block rounded-md bg-accent px-6 py-3 text-sm text-white">
            Connect With Us Now
          </a>
        </div>
        <div className="h-72 rounded-xl bg-slate-200 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/family.png')" }} />
      </Container>
    </section>
  );
}