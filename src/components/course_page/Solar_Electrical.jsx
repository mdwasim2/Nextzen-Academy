import photo from "../../assets/images/gallery/solar-panel-practical.webp";
import { Arrow, ButtonLink, Section, SectionHead } from "../../common/ui";

const benefits = [
  { title: "6 months of training", text: "A complete hands-on learning program" },
  { title: "Industry certification", text: "Recognized by technical education boards" },
  { title: "Practical project experience", text: "Real solar installation projects" },
  { title: "Job placement support", text: "Career guidance and industry connections" },
];

const Solar_Electrical = () => (
  <Section className="bg-white">
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <p className="mb-3 font-medium text-deep">Featured course</p>
        <SectionHead title="Solar electrical system installation" />
        <ul className="mt-8 space-y-5">
          {benefits.map((item) => (
            <li key={item.title} className="flex gap-4">
              <Arrow className="mt-1.5 shrink-0 text-deep" />
              <div>
                <h3 className="font-medium">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <ButtonLink to="/contact?course=Solar%20electrical%20system%20installation">Enroll in this course</ButtonLink>
        </div>
      </div>
      <img
        src={photo}
        alt="Students connecting solar panels during a practical class"
        loading="lazy"
        className="aspect-4/3 w-full rounded-2xl object-cover max-lg:order-first"
      />
    </div>
  </Section>
);

export default Solar_Electrical;
