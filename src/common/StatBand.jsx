import Container from "../container/Container";
import { SectionHead } from "./ui";

const StatBand = ({ title, text, stats, children }) => (
  <section className="on-dark bg-ink py-20 lg:py-24">
    <Container>
      <SectionHead title={title} dark>
        {text}
      </SectionHead>
      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end border-t border-white/20 pt-6">
            <dt className="mt-3 text-white">
              {stat.label}
              {stat.description && <span className="mt-1 block text-sm leading-5 text-white/60">{stat.description}</span>}
            </dt>
            <dd className="text-5xl font-medium tracking-[-0.02em] text-lime lg:text-6xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
      {children && <div className="mt-12">{children}</div>}
    </Container>
  </section>
);

export default StatBand;
