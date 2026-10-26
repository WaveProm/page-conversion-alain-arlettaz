import Image from "next/image";
import checkmark from "@/assets/icons/checkmark.circle.fill.green.svg";

export const CallToAction = ({ children }) => (
  <div className="mt-4 flex w-fit flex-col items-center max-md:w-full">
    {children}
  </div>
);

export const CallToActionLink = ({ children, onDark }) => (
  <a
    href="#booking"
    className={`inline-flex min-h-[3.5em] items-center justify-center border pr-[2.8em] pl-[3em] text-lg/[1.3] max-md:w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
      onDark
        ? "border-white bg-white text-[#c74300]"
        : "border-[#c74300] bg-[#c74300] text-white"
    }`}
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
