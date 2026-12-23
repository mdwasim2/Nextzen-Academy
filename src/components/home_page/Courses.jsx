import { Award, BatteryCharging, FlaskConical, Sun, Wrench, Zap } from "lucide-react";
import { Section, SectionHead } from "../../common/ui";

const courses = [
  { icon: Sun, title: "Solar panel installation", description: "Panel installation, mounting systems and grid integration techniques." },
  { icon: Zap, title: "Electrical wiring", description: "Wiring, circuit design and safety standards for residential and commercial projects." },
  { icon: BatteryCharging, title: "Inverter and battery system", description: "Inverter technology, battery storage systems and energy management." },
  { icon: Wrench, title: "Electrical maintenance", description: "Troubleshooting, preventive maintenance and repair of electrical systems." },
  { icon: FlaskConical, title: "Practical lab training", description: "Hands-on experience with real equipment in our training facilities." },
  { icon: Award, title: "Certification program", description: "Certifications that support your career and show what you can do." },
];

const Courses = () => (
  <Section>
    <SectionHead title="What you will learn">From the first cable to a working solar system, every topic is taught in practice.</SectionHead>
    <div className="mt-12 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
      {courses.map(({ icon: Icon, title, description }) => (
        <div key={title} className="border-t border-ink/15 py-8">
          <Icon size={24} strokeWidth={1.5} className="text-deep" aria-hidden="true" />
          <h3 className="mt-6 text-xl font-medium">{title}</h3>
          <p className="mt-2 leading-6">{description}</p>
        </div>
      ))}
    </div>
  </Section>
);

export default Courses;
