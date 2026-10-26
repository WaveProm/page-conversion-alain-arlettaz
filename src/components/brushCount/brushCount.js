import styles from "./brushCount.module.css";

const BrushCount = ({ count, metal }) => (
  <div aria-hidden="true" className="@container mt-3">
    <div className="relative grid w-fit grid-cols-[repeat(8,auto)] gap-2 overflow-hidden @min-[28rem]:auto-cols-auto @min-[28rem]:grid-flow-col @min-[28rem]:grid-cols-none">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={`${styles.brush} ${styles[metal]} aspect-[2171/2550] w-[min(1.277rem,calc((100cqw-3.5rem)/8))]`}
        />
      ))}
    </div>
  </div>
);

export default BrushCount;
