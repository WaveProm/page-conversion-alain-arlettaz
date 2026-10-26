const SideVisualSection = ({ children, visual, label, id }) => (
  <section
    id={id}
    aria-label={label}
    className="flex scroll-mt-10 flex-col gap-12 lg:grid lg:grid-cols-2 lg:content-center lg:items-start lg:gap-16 lg:pr-[min(6%,86px)]"
  >
    <div className="md:pr-[35px] lg:pr-0">{children}</div>
    <div className="max-lg:empty:hidden lg:order-first">{visual}</div>
  </section>
);

export default SideVisualSection;
