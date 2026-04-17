const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="mb-8 max-w-2xl">
    {eyebrow && <p className="mb-2 text-sm uppercase tracking-[0.3em] text-brand-400">{eyebrow}</p>}
    <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
    {description && <p className="mt-3 text-slate-400">{description}</p>}
  </div>
);

export default SectionHeading;
