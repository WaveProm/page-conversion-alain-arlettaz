import styles from "./brushCount.module.css";

const BrushCount = ({ count, metal }) => (
  <div
    aria-hidden="true"
    className="relative grid w-fit grid-cols-[repeat(8,auto)] gap-2 overflow-hidden md:auto-cols-auto md:grid-flow-col md:grid-cols-none"
  >
    {Array.from({ length: count }, (_, index) => (
      <span
        key={index}
        className={`${styles.brush} ${styles[metal]} aspect-[2171/2550] h-6`}
      />
    ))}
  </div>
);

export default BrushCount;
