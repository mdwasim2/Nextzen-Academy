const base =
  "inline-flex h-12 items-center justify-center gap-3 rounded-lg px-5 text-base font-medium transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.98]";

const variants = {
  primary: "bg-cyan text-ink hover:bg-[#1fdcff]",
  secondary: "border border-ink/20 text-ink hover:border-ink/50",
  light: "border border-white/30 text-white hover:border-white/70",
};

export const buttonClass = (variant = "primary") => `${base} ${variants[variant]}`;
