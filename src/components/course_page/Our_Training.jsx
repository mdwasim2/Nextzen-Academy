import { Link } from "react-router";
import { Arrow, Section, SectionHead } from "../../common/ui";

const courses = [
  {"name": "Electrical installation and maintenance", "duration": "6 months", "type": "Hands-on training", "description": "Master complete electrical installation, wiring, and maintenance with practical projects."},
  {"name": "Solar electrical system installation", "duration": "4 months", "type": "Professional course", "description": "Learn solar panel installation, grid systems, and renewable energy technology."},
  {"name": "Industrial electrical maintenance", "duration": "5 months", "type": "Advanced training", "description": "Industrial-grade electrical system maintenance and troubleshooting expertise."},
  {"name": "Basic electrical wiring", "duration": "3 months", "type": "Foundation course", "description": "Essential electrical wiring fundamentals for residential and commercial buildings."},
  {"name": "Electrical safety and troubleshooting", "duration": "2 months", "type": "Skill development", "description": "Safety protocols, risk management, and advanced troubleshooting techniques."},
  {"name": "Solar panel setup and maintenance", "duration": "3 months", "type": "Practical training", "description": "Complete solar panel setup, maintenance, and system optimization training."},
];

const Our_Training = () => (
  <Section id="programs" className="scroll-mt-18">
    <SectionHead title="Training programs" />
    <ul className="mt-12 border-b border-ink/15">
      {courses.map((course) => (
        <li
          key={course.name}
          className="grid gap-x-8 gap-y-3 border-t border-ink/15 py-6 lg:grid-cols-[5fr_5fr_2fr_auto] lg:items-center"
        >
          <h3 className="text-xl font-medium">{course.name}</h3>
          <p className="leading-6">{course.description}</p>
          <p className="text-ink tabular-nums">
            {course.duration}
            <span className="block text-sm text-muted">{course.type}</span>
          </p>
          <Link
            to={`/contact?course=${encodeURIComponent(course.name)}`}
            aria-label={`Enroll in ${course.name}`}
            className="inline-flex h-11 items-center gap-3 justify-self-start rounded-lg border border-ink/20 px-4 font-medium text-ink transition-colors duration-150 hover:border-cyan hover:bg-cyan"
          >
            Enroll
            <Arrow />
          </Link>
        </li>
      ))}
    </ul>
  </Section>
);

export default Our_Training;
