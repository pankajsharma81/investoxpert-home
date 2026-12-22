import Container from "@/components/ui/Container";

const steps = [
  { title: "Select Property", text: "Explore verified properties that fit your needs and budget." },
  { title: "Meet Our Expert", text: "Get one-to-one guidance at every step." },
  { title: "Visit Property", text: "See the property and location for yourself." },
  { title: "Loan Assistance", text: "Find suitable financing with less paperwork stress." },
  { title: "Book Your Home", text: "Complete your booking with our support." },
  { title: "Customer Support", text: "Stay supported even after your purchase." },
];

export default function Journey() {
  return (
    <section className="py-16">
      <Container>
        <div
          className="rounded-xl bg-slate-900 bg-cover bg-center p-8 text-white md:p-12"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(0,0,0,.85), rgba(0,0,0,.2)), url('/images/journey.jpg')",
          }}
        >
          <p className="text-sm font-medium uppercase text-accent">Our Investment Journey</p>
          <h2 className="mt-2 max-w-md text-3xl font-semibold md:text-4xl">
            Buy Your Dream Home with Confidence
          </h2>
        </div>

        <h3 className="mt-10 text-center font-semibold uppercase">Our commitment, your growth</h3>

        <ol className="relative mt-10 space-y-8 before:absolute before:inset-y-0 before:left-5 before:w-px before:bg-slate-200 md:before:left-1/2">
          {steps.map((step, index) => {
            const isLeft = index % 2 === 1;

            return (
              <li key={step.title} className="relative grid items-center gap-4 pl-14 md:grid-cols-2 md:gap-20 md:pl-0">
                <span aria-hidden="true" className="absolute left-5 top-2 size-3 -translate-x-1/2 rounded-full bg-accent md:left-1/2 md:top-1/2 md:-translate-y-1/2" />
                <div className={isLeft ? "md:order-2" : ""}>
                  <span aria-hidden="true" className="text-3xl font-semibold text-slate-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="text-lg font-semibold">{step.title}</h4>
                  <p className="mt-1 text-sm text-slate-500">{step.text}</p>
                </div>
                <div
                  className="h-44 rounded-xl bg-slate-300 bg-cover bg-center"
                  style={{ backgroundImage: `url('/images/step-${index + 1}.jpg')` }}
                />
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}