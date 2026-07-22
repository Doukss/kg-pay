export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-[var(--space-2)] font-bold rounded-pill border border-transparent transition-all duration-150 whitespace-nowrap font-body";
  const sizes = {
    md: "px-[1.4rem] py-[0.75rem] text-step-0",
    sm: "px-[1rem] py-[0.5rem] text-step--1",
  };
  const variants = {
    primary:
      "bg-primary text-page hover:-translate-y-[1px] hover:shadow-lifted",
    gold: "bg-accent text-[#14120A] hover:-translate-y-[1px] hover:shadow-lifted",
    ghost:
      "bg-transparent text-primary border-border-subtle-2 hover:bg-surface-2",
    "ghost-dark":
      "bg-transparent text-primary border-border-subtle-2 hover:bg-surface-2",
  };
  const classes =
    `${base} ${sizes[size]} ${variants[variant]} ${className}`.trim();
  return <Component className={classes} {...props} />;
}
