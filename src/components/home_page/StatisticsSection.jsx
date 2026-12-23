import StatBand from "../../common/StatBand";
import { ButtonLink } from "../../common/ui";

const stats = [
  { value: "500+", label: "Students trained", description: "Completed our programs" },
  { value: "150+", label: "Projects completed", description: "Installations and maintenance" },
  { value: "98%", label: "Success rate", description: "Student satisfaction and achievement" },
  { value: "15+", label: "Expert instructors", description: "With years of industry experience" },
];

export function StatisticsSection() {
  return (
    <StatBand title="Our training in numbers" stats={stats}>
      <ButtonLink to="/contact">Start your training</ButtonLink>
    </StatBand>
  );
}
