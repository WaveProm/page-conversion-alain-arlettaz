import Image from "next/image";

export const CallToAction = ({ children }) => (
  <div className="mt-4 flex w-fit flex-col items-start max-md:w-full">
    {children}
  </div>
);

export const CallToActions = ({ children }) => (
  <div className="flex flex-wrap gap-4.5">{children}</div>
);

const Pill = ({ href, color, icon, children }) => (
  <a
    href={href}
    className={`${color} inline-flex items-baseline gap-[0.3em] rounded-full px-5.5 py-3 font-[system-ui,'Helvetica_Neue',Helvetica,Arial,sans-serif] text-[17px]/[1.1764805882] tracking-[-0.022em] whitespace-nowrap text-white focus-visible:outline-2 focus-visible:outline-offset-2`}
  >
    {icon}
    {children}
  </a>
);

export const CallToActionLink = ({ href = "#reservation", children }) => (
  <Pill
    href={href}
    color="bg-[#0071e3] focus-visible:outline-[#0071e3]"
    icon={<Image src="/icons/calendar.svg" width={77} height={71} alt="" className="h-[0.7119em] w-auto" />}
  >
    {children}
  </Pill>
);

export const CallToActionPhone = ({ href, children }) => (
  <Pill
    href={href}
    color="bg-[#34c759] focus-visible:outline-[#34c759]"
    icon={<Image src="/icons/phone.fill.svg" width={72} height={72} alt="" className="h-[0.7217em] w-auto" />}
  >
    {children}
  </Pill>
);

export const CallToActionDetail = ({ children }) => (
  <p className="mt-2 flex items-center gap-1 text-sm/[1.45]">
    {children}
    <Image src="/icons/checkmark.circle.fill.green.svg" width={24} height={24} alt="" className="h-[1.1em] w-auto" />
  </p>
);
