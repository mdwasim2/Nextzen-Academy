import StatBand from "../../common/StatBand";

const stats = [
  { value: "1500+", label: "Students trained" },
  { value: "5000+", label: "Practical sessions" },
  { value: "95%", label: "Success rate" },
  { value: "10+", label: "Years of experience" },
];

const Our_Achievements = () => (
  <StatBand title="Our achievements" text="Building skilled professionals for Bangladesh's technical industry." stats={stats} />
);

export default Our_Achievements;
