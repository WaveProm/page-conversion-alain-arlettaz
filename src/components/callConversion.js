import Script from "next/script";

export const CallConversion = () => (
  <Script id="call-conversion">
    {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('config', 'AW-17544575155/Pi79COSsuNEdELPx861B', {'phone_conversion_number': '079 741 02 06'});`}
  </Script>
);
