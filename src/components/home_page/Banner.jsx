import hero from "../../assets/images/gallery/hero-wiring.webp";
import { ButtonLink, SplitHero } from "../../common/ui";

const Banner = () => (
  <SplitHero
    title="Learn solar and electrical work by doing it"
    text="Train on real equipment with expert instructors at NextGen Academy, and build the skills to install and maintain solar and electrical systems."
    image={hero}
    alt="Students in safety vests wiring a distribution box outside NextGen Academy"
  >
    <ButtonLink to="/course">View courses</ButtonLink>
    <ButtonLink to="/contact" variant="secondary">
      Free consultation
    </ButtonLink>
  </SplitHero>
);

export default Banner;
