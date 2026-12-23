import { ButtonLink, Section, SectionHead } from "../../common/ui";

const testimonials = [
  {"name": "Rajesh Kumar", "role": "Solar Installation Technician", "company": "SunPower Solutions", "text": "NextGen Academy provided me with the practical skills I needed to start my career. The hands-on training and expert instructors made all the difference. I got my first job within 2 weeks of completing the course!"},
  {"name": "Priya Sharma", "role": "Electrical Maintenance Engineer", "company": "TechGrid Industries", "text": "The certification program was comprehensive and well-structured. I particularly loved the real project experience which gave me confidence to handle complex installations independently."},
  {"name": "Amit Patel", "role": "Renewable Energy Consultant", "company": "GreenTech Innovations", "text": "Best investment in my career! The instructors are industry experts who shared invaluable insights. The practical lab training prepared me for real-world challenges."},
  {"name": "Sneha Reddy", "role": "Solar Project Manager", "company": "EcoEnergy Systems", "text": "NextGen Academy exceeded my expectations. The course content was up-to-date with industry standards, and the career guidance helped me land my dream job. Highly recommended!"},
  {"name": "Vikram Singh", "role": "Electrical Systems Specialist", "company": "PowerGrid Solutions", "text": "The affordable fees and flexible payment options made quality education accessible. The practical approach to teaching is what sets NextGen Academy apart from others."},
  {"name": "Anjali Mehta", "role": "Solar Energy Technician", "company": "BrightFuture Energy", "text": "From theory to practice, everything was perfect! The small batch sizes ensured personalized attention, and the modern equipment made learning enjoyable and effective."},
];

export function TestimonialsSection() {
  return (
    <Section className="bg-white">
      <SectionHead title="What our graduates say" />
      <div className="mt-12 gap-6 md:columns-2 lg:columns-3">
        {testimonials.map((item) => (
          <figure key={item.name} className="mb-6 break-inside-avoid rounded-xl border border-line bg-page p-6">
            <blockquote className="leading-7 text-ink">{item.text}</blockquote>
            <figcaption className="mt-6 text-sm leading-5">
              <span className="block font-medium text-ink">{item.name}</span>
              {item.role}, {item.company}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-6">
        <ButtonLink to="/contact">Join our next batch</ButtonLink>
      </div>
    </Section>
  );
}
