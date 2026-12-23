import { ButtonLink, Section, SectionHead } from "../../common/ui";

const Start_Career = () => (
  <Section className="border-t border-line bg-white">
    <div className="flex flex-wrap items-end justify-between gap-8">
      <SectionHead title="Admission is open">Join NextGen Academy and learn a technical skill you can work with.</SectionHead>
      <ButtonLink to="/contact">Apply now</ButtonLink>
    </div>
  </Section>
);

export default Start_Career;
