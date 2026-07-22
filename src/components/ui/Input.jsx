export default function Input({ label, id, error, hint, ...props }) {
  return (
    <div className="flex flex-col gap-space-1 text-left">
      <label htmlFor={id} className="text-step--1 font-semibold text-secondary">
        {label}
      </label>
      <input
        id={id}
        className={`px-[0.9rem] py-[0.7rem] rounded-sm border text-step-0 text-primary bg-surface placeholder:text-faint focus:outline-2 focus:outline-accent focus:outline-offset-1 focus:border-accent ${error ? "border-danger" : "border-border-subtle-2"}`}
        {...props}
      />
      {hint && !error && (
        <span className="text-step--1 text-muted">{hint}</span>
      )}
      {error && (
        <span className="text-step--1 text-danger" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
