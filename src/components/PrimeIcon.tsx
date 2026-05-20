type PrimeIconProps = {
  name: string;
  className?: string;
  title?: string;
};

export function PrimeIcon({ name, className = "", title }: PrimeIconProps) {
  const iconClass = name.startsWith("pi-") ? `pi ${name}` : `pi pi-${name}`;
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${iconClass} ${className}`.trim()}
      aria-hidden={title ? undefined : true}
      title={title}
      role={title ? "img" : undefined}
    />
  );
}
