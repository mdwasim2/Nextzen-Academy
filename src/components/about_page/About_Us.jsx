import photo from "../../assets/images/gallery/academy-wide.webp";
import { ButtonLink, Section, SplitHero } from "../../common/ui";

const areas = [
  { title: "Electrical training", description: "Practical electrical installation and maintenance training." },
  { title: "Solar technology", description: "Solar electrical system installation and maintenance training." },
  { title: "Expert instructors", description: "Experienced trainers with practical industry knowledge." },
];

const About_Us = () => (
  <>
    <SplitHero
      title="A training institute for people who work with their hands"
      text="NextGen Academy teaches electrical installation, maintenance and solar systems through practical, career-focused learning."
      image={photo}
      alt="Students and an instructor in front of the NextGen Academy building"
    >
      <ButtonLink to="/course">View courses</ButtonLink>
    </SplitHero>
    <Section>
      <div className="grid gap-x-8 md:grid-cols-3">
        {areas.map((area) => (
          <div key={area.title} className="border-t border-ink/15 py-6">
            <h2 className="text-xl font-medium">{area.title}</h2>
            <p className="mt-2 leading-6">{area.description}</p>
          </div>
        ))}
      </div>
    </Section>
  </>
);

export default About_Us;
