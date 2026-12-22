import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const faqs = [
  { question: "How does InvestoXpert help me choose the right property?", answer: "Our experts shortlist options based on your budget and goals." },
  { question: "Do you charge any fees for consultation?", answer: "Add the answer from your design or the company." },
  { question: "Can I get expert guidance for NRI investments?", answer: "Add the answer from your design or the company." },
  { question: "How do I schedule a site visit or consultation?", answer: "Use the Contact Us button to send your request." },
  { question: "What documents are required to book a property?", answer: "Add the answer from your design or the company." },
];

export default function Faq() {
  return (
    <section className="py-16">
      <Container>
        <SectionHeading eyebrow="Frequently Asked Questions" title="Every Great Investment Starts With A Conversation" />
        <div className="mt-8 divide-y rounded-xl border">
          {faqs.map((faq) => (
            <details key={faq.question} name="faq" className="p-4">
              <summary className="cursor-pointer text-sm font-medium">{faq.question}</summary>
              <p className="mt-2 text-sm text-slate-500">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}