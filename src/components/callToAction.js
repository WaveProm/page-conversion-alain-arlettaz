import Image from "next/image";
import checkmark from "@/assets/icons/checkmark.circle.fill.green.svg";

export const CallToAction = ({ children }) => (
  <div className="mt-4 flex w-fit flex-col items-center max-md:mx-auto">
    {children}
  </div>
);

export const CallToActionLink = ({ children }) => (
  <a
    href="#booking"
    className="inline-flex min-h-[2.756em] items-center rounded-full border border-booking bg-booking pr-[1.159em] pl-[1.35em] text-lg/[1.3] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
  >
    {children}
  </a>
);

export const CallToActionDetail = ({ children }) => (
  <p className="mt-2 flex items-center gap-1 text-sm/[1.45]">
    {children}
    <Image src={checkmark} alt="" className="h-[1.1em] w-auto" />
  </p>
);
