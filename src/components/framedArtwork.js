const FramedArtwork = ({ children, format, matted }) => (
  <figure className="row-span-2 grid grid-rows-subgrid gap-y-4">
    <div
      className={`${matted ? "p-[3%]" : "p-[7%]"} self-end bg-ink shadow-[inset_0_1px_0_oklch(from_var(--color-ink)_calc(l_+_(1_-_l)_*_0.25)_c_h),inset_0_-1px_0_oklch(from_var(--color-ink)_calc(l_*_0.6)_c_h),0_14px_24px_-10px_oklch(from_var(--surface)_calc(l_*_0.86)_c_h)]`}
    >
      <div className={matted ? "bg-white p-[13%]" : undefined}>
        <div
          className={`${format} bg-rule shadow-[inset_0_2px_4px_oklch(from_var(--color-rule)_calc(l_*_0.75)_c_h)]`}
        />
      </div>
    </div>
    <figcaption className="border-t border-rule-strong pt-3 text-table-heading font-medium text-balance">
      {children}
    </figcaption>
  </figure>
);

export default FramedArtwork;
