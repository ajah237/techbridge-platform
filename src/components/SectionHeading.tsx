interface Props {
  badge?: string;
  title: string;
  description?: string;
  center?: boolean;
  headingId?: string;
}

const SectionHeading = ({ badge, title, description, center = true, headingId }: Props) => (
  <div className={`mb-8 sm:mb-12 ${center ? "text-center" : ""}`}>
    {badge && (
      <span className="inline-block px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider uppercase bg-primary/10 text-primary mb-3 sm:mb-4">
        {badge}
      </span>
    )}
    <h2 id={headingId} className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground">
      {title}
    </h2>
    {description && (
      <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">{description}</p>
    )}
  </div>
);

export default SectionHeading;
