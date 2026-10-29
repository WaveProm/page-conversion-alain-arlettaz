const FramedArtwork = ({ children, name, credit, href }) => (
  <figure className="row-span-2 grid grid-rows-subgrid gap-y-4">
    <a
      href={href}
      className="block cursor-pointer self-end shadow-[0_14px_24px_-10px_oklch(from_var(--surface)_calc(l_*_0.86)_c_h)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
    >
      {children}
    </a>
    <figcaption className="text-[0.9375rem]/[1.55] text-balance md:text-base/[1.55]">
      {name}
      {credit && (
        <span className="mt-1 block text-sm/[1.45]">{credit}</span>
      )}
    </figcaption>
  </figure>
);

export default FramedArtwork;
