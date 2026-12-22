import Container from "@/components/ui/Container";

export default function ConsultationBanner() {
  return (
    <section
      id="contact"
      className="bg-slate-800 bg-cover bg-center py-20 text-white"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url('/images/consultation.jpg')",
      }}
    >
      <Container>
        <p className="text-lg uppercase">Your journey starts here</p>
        <h2 className="mt-2 text-3xl font-semibold md:text-4xl">
          Schedule a Free Consultation
        </h2>
        <p className="mt-3 max-w-xl text-sm">
          Speak with our experts and take the first step towards the right property.
        </p>
        <button type="button" className="mt-6 rounded-md bg-accent px-6 py-3 text-sm">
          Enquire Now
        </button>
      </Container>
    </section>
  );
}