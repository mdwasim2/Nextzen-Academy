import photo from "../../assets/images/gallery/academy-wide.webp";
import { Section, SectionHead } from "../../common/ui";

const reasons = [
  { title: "Hands-on practical training", description: "Learn by doing, with real equipment and live projects." },
  { title: "Expert instructors", description: "Learn from people with years of field experience in solar and electrical installations." },
  { title: "Real project experience", description: "Work on actual installation projects and build a portfolio you can show employers." },
  { title: "Career guidance", description: "Get personal guidance, job placement assistance and contacts in the renewable energy sector." },
  { title: "Affordable fees", description: "Flexible payment plans and scholarship opportunities are available." },
];

const Why_Choose = () => (
  <Section className="bg-white">
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
      <img
        src={photo}
        alt="An instructor talking with students outside the academy"
        loading="lazy"
        className="aspect-4/3 size-full rounded-2xl object-cover lg:aspect-auto"
      />
      <div>
        <SectionHead title="Why students choose NextGen Academy" />
        <dl className="mt-8 divide-y divide-line">
          {reasons.map((reason) => (
            <div key={reason.title} className="py-5">
              <dt className="text-lg font-medium text-ink">{reason.title}</dt>
              <dd className="mt-1 leading-6">{reason.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </Section>
);

export default Why_Choose;
