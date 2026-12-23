import { Plus } from "lucide-react";
import { Section, SectionHead } from "../../common/ui";

const faqs = [
  {
    question: "What is the course duration?",
    answer: "Our courses range from 2 to 6 months depending on the program, with flexible schedules.",
  },
  {
    question: "Are certificates available?",
    answer: "Yes. You receive an industry-recognized certificate after completing a course, validated by technical education boards.",
  },
  {
    question: "Is practical training included?",
    answer: "Yes. Every course includes hands-on training with real equipment, live projects and practical workshops.",
  },
  {
    question: "Do you provide job support?",
    answer: "Yes. We offer career guidance, job placement assistance and industry connections to help you start work.",
  },
];

const Course_Faq = () => (
  <Section>
    <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
      <SectionHead title="Common questions" />
      <div className="border-b border-ink/15">
        {faqs.map((faq) => (
          <details key={faq.question} className="group border-t border-ink/15">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
              {faq.question}
              <Plus
                size={20}
                strokeWidth={1.5}
                className="shrink-0 text-deep transition-transform duration-200 ease-out group-open:rotate-45"
                aria-hidden="true"
              />
            </summary>
            <p className="max-w-2xl pb-6 leading-7">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </Section>
);

export default Course_Faq;
