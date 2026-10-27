import Image from "next/image";
import checkmark from "@/assets/icons/checkmark.circle.fill.green.svg";
import { badgeFinish } from "@/components/badgeFinish";
import { FoilSurface } from "@/foil-surface";
import styles from "./callToAction.module.css";

const blueFinish = { ...badgeFinish, background: "#004165", tintedLight: true };

export const CallToAction = ({ children }) => (
  <div className="mt-4 flex w-fit flex-col items-start max-md:w-full">
    {children}
  </div>
);

export const CallToActionLink = ({ hero, children }) => (
  <a
    href="#reservation"
    className={`${styles.button} inline-flex text-lg/[1.3] max-md:w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current`}
  >
    <span
      className={`${styles.face} relative flex min-h-[3.9em] flex-1 items-stretch overflow-hidden ${hero ? "text-[#004165]" : `text-white ${styles.halo}`}`}
    >
      <FoilSurface {...(hero ? badgeFinish : blueFinish)}>
        <span className={styles.body} />
      </FoilSurface>
      <span className="relative flex flex-1 items-center justify-center py-[1.2em] pr-[1.6em] pl-[2.2em] text-center text-balance max-md:px-[1em]">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="relative my-[0.55em] border-l border-dashed border-current"
      />
      <span className="relative flex items-center px-[1.1em]">
        <span className={styles.arrow} />
      </span>
    </span>
  </a>
);

export const CallToActionDetail = ({ children }) => (
  <p className="mt-2 flex items-center gap-1 text-sm/[1.45]">
    {children}
    <Image src={checkmark} alt="" className="h-[1.1em] w-auto" />
  </p>
);
