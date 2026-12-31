import Link from "next/link";

export function Button({
  children,
  className = "",
  type = "button",
  disabled,
  onClick,
  asChild = false,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  asChild?: boolean;
  href?: string;
}) {
  if (asChild) {
    return (
      <Link href={href || "#"} className={`btn-primary ${className}`} passHref legacyBehavior>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={`btn-primary ${className}`}>
      {children}
    </button>
  );
}

export function SectionTitle({ title, description }: { title: string; description?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
      <span className="badge badge-soft mb-3 inline-block">Hary</span>
      <h2 className="heading-xl mb-4">{title}</h2>
      {description && <p className="subtitle">{description}</p>}
    </div>
  );
}

export function FeatureGrid({ items }: { items: { title: string; description: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, i) => (
        <div key={i} className="card p-6">
          <h3 className="heading-md mb-2">{item.title}</h3>
          <p className="text-brand-600 leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export function SkillChip({ label }: { label: string }) {
  return (
    <span className="badge badge-outline">{label}</span>
  );
}

export function ExternalLink({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent hover:text-accent-hover underline underline-offset-4 text-sm font-medium transition-colors"
    >
      {children}
    </Link>
  );
}
