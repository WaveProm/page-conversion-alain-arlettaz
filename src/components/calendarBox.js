"use client";

import { useEffect, useRef, useState } from "react";
import CalCalendar from "@/components/cal";
import { whenNearViewport } from "@/components/whenNearViewport";

const CalendarBox = () => {
  const boxRef = useRef(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => whenNearViewport(boxRef.current, () => setIsNear(true)), []);

  return (
    <div
      ref={boxRef}
      className="mt-6 min-h-[calc(86vw+481px)] max-md:-mx-(--gutter) min-[20.8125rem]:min-h-[calc(86vw+453px)] min-[29.0625rem]:min-h-[calc(86vw+424px)] md:min-h-[calc(77.4vw+396px)] min-[55.5625rem]:min-h-[534px] min-[76.25rem]:min-h-[569px] xl:min-h-[570px]"
    >
      {isNear && <CalCalendar />}
    </div>
  );
};

export default CalendarBox;
