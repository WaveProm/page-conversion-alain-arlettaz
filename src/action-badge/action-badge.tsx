import type { StaticImageData } from "next/image";
import { Fragment, type CSSProperties } from "react";
import styles from "./action-badge.module.css";
import { BadgeMotion } from "./badge-motion";

export type ActionBadgeRun = { text: string; struck?: true };

type ActionBadgeText = string | readonly [ActionBadgeRun, ...ActionBadgeRun[]];

export type ActionBadgeLine =
  | { text: ActionBadgeText; color: string }
  | { text: ActionBadgeText; silvered: true };

export type ActionBadgeProps = {
  lines: readonly [ActionBadgeLine, ...ActionBadgeLine[]];
  icon: StaticImageData;
  background: string;
  sectionId: string;
  upright?: true;
  gildedIcon?: true;
  silveredIcon?: true;
};

const LineText = ({ text }: { text: ActionBadgeText }) =>
  typeof text === "string"
    ? text
    : text.map((run, index) =>
        run.struck ? (
          <s key={index} className={styles.struck}>
            {run.text}
          </s>
        ) : (
          <Fragment key={index}>{run.text}</Fragment>
        ),
      );

type BadgeVariables = CSSProperties & Record<`--${string}`, string>;

export const ActionBadge = ({
  lines,
  icon,
  background,
  sectionId,
  upright,
  gildedIcon,
  silveredIcon,
}: ActionBadgeProps) => {
  const variables: BadgeVariables = {
    "--action-badge-motif": `url("${icon.src}")`,
    "--action-badge-background": background,
  };
  const lineClassName = upright ? `${styles.line} ${styles.upright}` : styles.line;
  const motifClassName = gildedIcon
    ? `${styles.motif} ${styles.gilded}`
    : silveredIcon
      ? `${styles.motif} ${styles.silvered}`
      : styles.motif;

  return (
    <BadgeMotion style={variables}>
      <div className={styles.tilt}>
        <a className={styles.face} href={`#${sectionId}`}>
          <div className={styles.foil}>
            <span className={motifClassName} />
          </div>
          <div className={styles.sheen} />
          <div className={styles.light} />
          <div className={styles.content}>
            <p className={styles.text}>
              {lines.map((line, index) =>
                "silvered" in line ? (
                  <span key={index} className={`${lineClassName} ${styles.silveredLine}`}>
                    <LineText text={line.text} />
                  </span>
                ) : (
                  <span key={index} className={lineClassName} style={{ color: line.color }}>
                    <LineText text={line.text} />
                  </span>
                ),
              )}
            </p>
          </div>
        </a>
      </div>
    </BadgeMotion>
  );
};
