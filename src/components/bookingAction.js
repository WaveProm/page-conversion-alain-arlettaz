import Image from "next/image";

const BookingAction = () => (
  <div className="mt-4 flex w-fit flex-col items-center max-md:mx-auto">
    <a
      href="#booking"
      className="inline-flex min-h-[2.756em] items-center rounded-full border border-booking bg-booking pr-[1.159em] pl-[1.35em] text-lg/[1.3] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
    >
      Je veux mon cours ! 🎨
    </a>
    <p className="mt-2 flex items-center gap-1 text-sm/[1.45]">
      Tout le matériel est fourni
      <Image src="/icons/checkmark.circle.fill.green.svg" width={24} height={24} alt="" className="h-[1.1em] w-auto" />
    </p>
  </div>
);

export default BookingAction;
