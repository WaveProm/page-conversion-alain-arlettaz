import Image from "next/image";
import styles from "./callToAction.module.css";

export const CallToAction = ({ children }) => (
  <div className="mt-4 flex w-fit flex-col items-start max-md:w-full">
    {children}
  </div>
);

export const CallToActions = ({ children }) => (
  <div className="w-full max-md:@container">
    <div className={`${styles.row} flex text-lg/[1.3]`}>{children}</div>
  </div>
);

export const CallToActionLink = ({
  hero = false,
  secondary = false,
  href = "#reservation",
  children,
}) => (
  <a
    href={href}
    className={`${styles.button} inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${secondary ? "shrink-0 whitespace-nowrap" : "max-md:flex-1"}`}
  >
    <span
      className={`${styles.face} ${hero === secondary ? styles.blue : styles.white} relative flex min-h-[3.4em] flex-1 items-center justify-center overflow-hidden px-[1.9em] py-[1em] text-center text-balance max-md:px-[1em]`}
    >
      <span className={styles.body} />
      <span className="relative">{children}</span>
    </span>
  </a>
);

export const CallToActionDetail = ({ children }) => (
  <p className="mt-2 flex items-center gap-1 text-sm/[1.45]">
    {children}
    <Image src="/icons/checkmark.circle.fill.green.svg" width={24} height={24} alt="" className="h-[1.1em] w-auto" />
  </p>
);
