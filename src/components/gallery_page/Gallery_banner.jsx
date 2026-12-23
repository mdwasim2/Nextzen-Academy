import Container from "../../container/Container";
import { ButtonLink } from "../../common/ui";

const Gallery_banner = () => (
  <section className="border-b border-line bg-white py-14 lg:py-20">
    <Container className="flex flex-wrap items-end justify-between gap-8">
      <div className="max-w-2xl">
        <h1 className="text-[40px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl xl:text-[64px]">
          Inside our training sessions
        </h1>
        <p className="mt-6 text-lg leading-7">Electrical and solar practice at NextGen Academy, photographed during class.</p>
      </div>
      <ButtonLink to="/course" variant="secondary">
        View courses
      </ButtonLink>
    </Container>
  </section>
);

export default Gallery_banner;
