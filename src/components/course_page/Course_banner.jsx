import photo from "../../assets/images/gallery/team-close.webp";
import { buttonClass } from "../../common/buttonClass";
import { ButtonLink, SplitHero } from "../../common/ui";

const Course_banner = () => (
  <SplitHero
    title="Courses for a career in electrical and solar work"
    text="Learn electrical installation, maintenance and solar technology with hands-on training and expert guidance."
    image={photo}
    alt="An instructor and students working on a circuit together"
  >
    <ButtonLink to="/contact">Apply now</ButtonLink>
    <a href="#programs" className={buttonClass("secondary")}>
      See all courses
    </a>
  </SplitHero>
);

export default Course_banner;
