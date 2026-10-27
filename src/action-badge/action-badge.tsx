import { Fragment } from "react";
import { FoilSurface, type FoilFinish } from "@/foil-surface";
import styles from "./action-badge.module.css";
import { BadgeMotion } from "./badge-motion";

export type ActionBadgeRun = { text: string; struck?: true };

export type ActionBadgeLine = {
  text: string | readonly [ActionBadgeRun, ...ActionBadgeRun[]];
  color: string;
};

export type ActionBadgeProps = {
  lines: readonly [ActionBadgeLine, ...ActionBadgeLine[]];
  sectionId: string;
  upright?: true;
  shinyLines?: true;
} & FoilFinish;

const LineText = ({ text }: { text: ActionBadgeLine["text"] }) =>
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

export const ActionBadge = ({
  lines,
  sectionId,
  upright,
  shinyLines,
  ...finish
}: ActionBadgeProps) => {
  const lineClassName = [styles.line, upright && styles.upright, shinyLines && styles.shiny]
    .filter(Boolean)
    .join(" ");

  return (
    <BadgeMotion>
      <div className={styles.tilt}>
        <a className={styles.face} href={`#${sectionId}`}>
          <FoilSurface {...finish} />
          <div className={styles.content}>
            <p className={styles.text}>
              {lines.map((line, index) => (
                <span key={index} className={lineClassName} style={{ color: line.color }}>
                  <LineText text={line.text} />
                </span>
              ))}
            </p>
          </div>
        </a>
      </div>
    </BadgeMotion>
  );
};
