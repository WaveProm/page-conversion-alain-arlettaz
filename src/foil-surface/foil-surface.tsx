import type { StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import styles from "./foil-surface.module.css";

type Metal =
  | { gildedIcon?: true; silveredIcon?: never }
  | { gildedIcon?: never; silveredIcon?: true };

export type FoilFinish = { background: string; icon: StaticImageData; tintedLight?: true } & Metal;

type FoilVariables = CSSProperties & Record<`--${string}`, string>;

export const FoilSurface = ({
  background,
  icon,
  gildedIcon,
  silveredIcon,
  tintedLight,
  children,
}: FoilFinish & { children?: ReactNode }) => {
  const variables: FoilVariables = {
    "--foil-motif": `url("${icon.src}")`,
    "--foil-background": background,
  };
  const motifClassName = gildedIcon
    ? `${styles.motif} ${styles.gilded}`
    : silveredIcon
      ? `${styles.motif} ${styles.silvered}`
      : styles.motif;

  return (
    <span
      aria-hidden="true"
      className={tintedLight ? `${styles.surface} ${styles.tinted}` : styles.surface}
      style={variables}
    >
      <span className={styles.foil}>
        <span className={motifClassName} />
      </span>
      <span className={styles.sheen} />
      <span className={styles.light} />
      {children}
    </span>
  );
};
