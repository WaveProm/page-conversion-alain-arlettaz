const Testimonial = ({ children, author }) => (
  <figure>
    <blockquote>
      <p className="text-[17px]/[1.45]">{children}</p>
    </blockquote>
    <figcaption className="mt-4 text-[17px]/[1.45] font-medium">
      {author}
    </figcaption>
  </figure>
);

export default Testimonial;
