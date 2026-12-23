import { Section, SectionHead } from "../../common/ui";
import { galleryImages } from "../../data/galleryImages";

const activities = galleryImages.slice(0, 6);

export function BlueTestimonialSection() {
  return (
    <Section className="bg-white">
      <SectionHead title="Workshop moments and team learning">What students do during a class at NextGen Academy.</SectionHead>
      <ul className="-mx-5 mt-12 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 md:-mx-8 md:scroll-px-8 md:px-8" tabIndex={0} aria-label="Workshop photos">
        {activities.map((activity) => (
          <li key={activity.id} className="w-72 shrink-0 snap-start md:w-96">
            <img src={activity.img} alt="" loading="lazy" className="aspect-3/2 w-full rounded-xl object-cover" />
            <h3 className="mt-4 text-lg font-medium">{activity.title}</h3>
            <p>{activity.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
