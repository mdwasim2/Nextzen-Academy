import Container from "../../container/Container";
import { Section, SectionHead } from "../../common/ui";

const statements = [
  {
    title: "Our mission",
    text: "To provide high-quality practical training in electrical installation, maintenance, solar technology and technical education through industry-focused learning, hands-on experience and career guidance.",
  },
  {
    title: "Our vision",
    text: "To become a leading technical training academy in Bangladesh by creating skilled professionals who contribute to innovation, employment and sustainable energy development.",
  },
];

const values = [
  { title: "Skilled students", text: "Building excellence" },
  { title: "Hands-on training", text: "Practical experience" },
  { title: "Career support", text: "Professional growth" },
  { title: "Industry-focused", text: "Real-world learning" },
];

const Mission = () => (
  <>
    <Section className="bg-white">
      <SectionHead title="Mission and vision" />
      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
        {statements.map((item) => (
          <div key={item.title}>
            <h3 className="font-medium text-deep!">{item.title}</h3>
            <p className="mt-3 text-xl leading-8 text-ink">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
    <div className="py-16 lg:py-20">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {values.map((item) => (
          <div key={item.title} className="border-t border-ink/15 pt-6">
            <h3 className="text-lg font-medium">{item.title}</h3>
            <p className="mt-1">{item.text}</p>
          </div>
        ))}
      </Container>
    </div>
  </>
);

export default Mission;
