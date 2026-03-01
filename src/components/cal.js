/* First make sure that you have installed the package */

/* If you are using yarn */
// yarn add @calcom/embed-react

/* If you are using npm */
// npm install @calcom/embed-react
"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function CalCalendar() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({
        namespace: "reservation-cours-de-peinture",
      });
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: { light: { "cal-brand": "#3d3d3d" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);
  return (
    <Cal
      namespace="reservation-cours-de-peinture"
      calLink="alainarlettaz/reservation-cours-de-peinture"
      style={{ width: "100%", height: "100%", overflow: "scroll" }}
      config={{ layout: "month_view", useSlotsViewOnSmallScreen: "true" }}
    />
  );
}
