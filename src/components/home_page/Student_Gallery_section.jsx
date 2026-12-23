import { ButtonLink, Section, SectionHead } from "../../common/ui";
import { galleryImages } from "../../data/galleryImages";

// Six photos: the first is shown large, the other five fill the grid around it
const homeImages = [2, 1, 3, 4, 5, 6].map((id) => galleryImages.find((image) => image.id === id));

const Student_Gallery_section = () => (
  <Section>
    <div className="flex flex-wrap items-end justify-between gap-8">
      <SectionHead title="Student gallery">Our students in practical training sessions and fieldwork.</SectionHead>
      <ButtonLink to="/gallery" variant="secondary">
        View all photos
      </ButtonLink>
    </div>
    <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3">
      {homeImages.map((image, index) => (
        <figure
          key={image.id}
          className={`relative overflow-hidden rounded-xl ${
            index === 0 ? "col-span-2 row-span-2 aspect-4/3 lg:aspect-auto" : "aspect-4/3"
          } ${index === 5 ? "max-lg:hidden" : ""}`}
        >
          <img src={image.img} alt={image.title} loading="lazy" className="absolute inset-0 size-full object-cover" />
        </figure>
      ))}
    </div>
  </Section>
);

export default Student_Gallery_section;
