import Image from "next/image";

const Footer = () => (
  <footer className="border-t border-rule bg-white px-4 py-12 text-center font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[0.9375rem]/[1.7] text-ink-soft">
    <Image
      src="/logo.svg"
      alt="Alain Arlettaz"
      width={800}
      height={324}
      className="mx-auto h-12 w-auto"
    />
    <p className="mt-6">Rue de Bourgogne 25, 1203 Genève</p>
    <p className="mt-2">
      Mardi et mercredi
      <br />
      10h-13h et 18h-21h
    </p>
  </footer>
);

export default Footer;
