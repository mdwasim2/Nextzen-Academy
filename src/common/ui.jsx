import { Link } from "react-router";
import Container from "../container/Container";
import { buttonClass } from "./buttonClass";

// The arrow from the logo, used on primary actions
export const Arrow = ({ className = "" }) => (
  <svg viewBox="0 0 20 16" className={`h-3 w-auto ${className}`} fill="currentColor" aria-hidden="true">
    <path d="M0 5.2h11.5V1L20 8l-8.5 7v-4.2H0z" />
  </svg>
);

export const ButtonLink = ({ to, variant = "primary", children }) => (
  <Link to={to} className={buttonClass(variant)}>
    {children}
    {variant === "primary" && <Arrow />}
  </Link>
);

export const Section = ({ children, className = "", id }) => (
  <section id={id} className={`py-20 lg:py-28 ${className}`}>
    <Container>{children}</Container>
  </section>
);

export const SectionHead = ({ title, children, dark = false }) => (
  <div className="max-w-2xl">
    <h2 className={`text-4xl font-medium leading-[1.1] tracking-[-0.02em] lg:text-5xl ${dark ? "text-white!" : ""}`}>
      {title}
    </h2>
    {children && <p className={`mt-4 text-lg leading-7 ${dark ? "text-white/70" : ""}`}>{children}</p>}
  </div>
);

// Page opener: text on the left, a photo that runs to the right edge of the window
export const SplitHero = ({ title, text, image, alt, children }) => (
  <section className="grid bg-white lg:min-h-[min(720px,calc(100svh-72px))] lg:grid-cols-2">
    <div className="flex items-center px-5 py-12 md:px-8 lg:py-16 lg:pr-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
      <div className="max-w-xl">
        <h1 className="text-[40px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl xl:text-[64px]">{title}</h1>
        <p className="mt-6 text-lg leading-7">{text}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
    <div className="relative aspect-4/3 lg:aspect-auto">
      <img src={image} alt={alt} className="absolute inset-0 size-full object-cover" />
    </div>
  </section>
);
