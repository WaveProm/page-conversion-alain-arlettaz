import Image from "next/image";
import arrowRight from "@/assets/icons/arrow.right.svg";
import checkmark from "@/assets/icons/checkmark.circle.fill.green.svg";

export const CallToAction = ({ children }) => (
  <div className="mt-4 flex w-fit flex-col items-start max-md:w-full">
    {children}
  </div>
);

export const CallToActionLink = ({ children }) => (
  <a
    href="#reservation"
    className="inline-flex min-h-[3.9em] items-stretch bg-[#004165] text-lg/[1.3] text-white max-md:w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
  >
    <span className="flex flex-1 items-center justify-center py-[1.2em] pr-[1.6em] pl-[2.2em] text-center text-balance max-md:px-[1em]">
      {children}
    </span>
    <span
      aria-hidden="true"
      className="my-[0.55em] border-l border-dashed border-white"
    />
    <span className="flex items-center px-[1.1em]">
      <Image src={arrowRight} alt="" className="h-[1.15em] w-auto" />
    </span>
  </a>
);

export const CallToActionDetail = ({ children }) => (
  <p className="mt-2 flex items-center gap-1 text-sm/[1.45]">
    {children}
    <Image src={checkmark} alt="" className="h-[1.1em] w-auto" />
  </p>
);
