import Image from "next/image";

const contactAnswer =
  "Please call 9880083870 or email info@investoxpert.com and our team will help you.";

const faqs = [
  { question: "How does InvestoXpert help me choose the right property?", answer: "Our experts shortlist options based on your budget and goals." },
  { question: "Do you charge any fees for consultation?", answer: contactAnswer },
  { question: "Can I get expert guidance for NRI investments?", answer: contactAnswer },
  { question: "How do I schedule a site visit or consultation?", answer: "Use the Contact Us button to send your request." },
  { question: "What documents are required to book a property?", answer: contactAnswer },
];

const button =
  "flex min-h-[50px] items-center justify-center gap-4 rounded px-7 text-center text-xs font-medium uppercase text-white";

export default function Faq() {
  return (
    <section id="contact" className="mx-auto max-w-[1440px] pb-12">
      <div className="grid lg:grid-cols-[55.8%_1fr]">
        <div className="px-4 py-10 lg:pb-10 lg:pl-[clamp(1rem,8.333vw,120px)] lg:pr-6 lg:pt-11">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase text-accent">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            Frequently Asked Questions
          </p>
          <h2 className="mt-8 text-3xl font-semibold leading-tight md:text-4xl xl:text-5xl xl:leading-[60px]">
            Every Great Investment Starts With{" "}
            <span className="text-[#e61e28]">A Conversation</span>
          </h2>
          <p className="mt-7 max-w-[640px] font-light leading-[30px]">
            Whether you’re buying your first home or expanding your portfolio,
            connect with our advisors to discover opportunities aligned with
            your goals.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a href="mailto:info@investoxpert.com?subject=Free%20consultation" className={`${button} bg-accent`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0" fill="currentColor">
                <path d="M7 2h2v3h6V2h2v3h3v5H4V5h3zM4 11h16v11H4z" />
              </svg>
              Schedule a free consultation
              <span aria-hidden="true">→</span>
            </a>
            <a href="tel:9880083870" className={`${button} bg-[#808080]`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0" fill="currentColor">
                <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2 6.6 1.6V22C11 22 2 13 2 2h5.2l1.6 6.6z" />
              </svg>
              Talk to an investment advisor
            </a>
          </div>
        </div>

        <div className="relative min-h-64 md:min-h-96 lg:min-h-[480px]">
          <Image src="/images/faq.jpg" alt="Advisors meeting with clients" fill sizes="(min-width: 1440px) 637px, (min-width: 1024px) 45vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent to-30%" />
        </div>
      </div>

      <div className="px-4 lg:pl-[clamp(1rem,8.333vw,120px)] lg:pr-[clamp(1rem,7.083vw,102px)]">
        <div className="grid gap-6 rounded bg-[#f9f9f9] p-6 md:grid-cols-[minmax(0,410px)_1fr] lg:grid-cols-[minmax(0,34%)_1fr] lg:px-7 lg:py-8">
          <div className="flex items-start gap-5 md:items-center md:border-r md:pr-6">
            <span aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-accent/15 text-4xl text-accent xl:size-[100px] xl:text-6xl">
              ?
            </span>
            <div>
              <h3 className="text-lg font-semibold xl:text-xl">Still have questions?</h3>
              <p className="mt-3 text-xs font-light capitalize leading-6">
                Explore answers to some of the most common queries from
                investors like you.
              </p>
              <a href="#" className="mt-4 inline-block text-xs font-medium text-accent">
                VIEW ALL FAQs <span aria-hidden="true" className="ml-3">→</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 md:px-1 lg:pr-5">
            {faqs.map((faq) => (
              <details key={faq.question} name="faq" className="group border-b border-slate-200 last:border-b-0">
                <summary className="flex cursor-pointer list-none justify-between gap-4 py-[5px] font-light [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span aria-hidden="true" className="font-medium text-accent group-open:rotate-45">+</span>
                </summary>
                <p className="pb-3 text-sm text-slate-500">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}