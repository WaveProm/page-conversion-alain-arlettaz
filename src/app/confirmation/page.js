import Image from "next/image";
import ShareButton from "@/components/shareButton";
import checkmark from "@/assets/icons/checkmark.circle.fill.green.svg";
import painting from "@/assets/images/tableau-alain-arlettaz.jpg";
import { sfProRounded } from "@/fonts/sfProRounded";

export const metadata = {
  robots: { index: false },
};

const Confirmation = () => (
  <main
    className={`${sfProRounded.className} relative flex min-h-screen flex-col justify-center overflow-hidden bg-black py-12 text-lg/[1.7] text-white`}
  >
    <Image
      src={painting}
      alt=""
      fill
      priority
      sizes="100vw"
      className="object-cover"
    />
    <div aria-hidden="true" className="absolute inset-0 bg-black/70" />
    <div className="relative px-[35px] md:max-w-[calc(38rem+min(6vw,86px))] md:pr-0 md:pl-[min(6vw,86px)]">
      <h1 className="text-4xl/[1.2] font-medium text-balance">
        Dernières étapes pour{" "}
        <span className="bg-linear-to-r from-[#ff00aa] to-[#ffd400] bg-clip-text text-transparent">
          confirmer
        </span>{" "}
        votre cours :
      </h1>
      <p className="mt-4">
        1. Répondez{" "}
        <span className="text-now">oui</span>{" "}
        <Image
          src={checkmark}
          alt=""
          className="inline h-[1.1em] w-auto align-[-0.2em]"
        />{" "}
        au mail que vous avez reçu (regardez aussi dans vos SPAMS)
      </p>
      <p className="mt-4">
        2. Enregistrez le numéro{" "}
        <a
          href="/alain-arlettaz.vcf"
          className="whitespace-nowrap text-follow underline decoration-1 underline-offset-[0.15em]"
        >
          +41 79 741 02 06
        </a>{" "}
        (cliquez pour ajouter)
      </p>
      <p className="mt-4">
        3. Enregistrez l'adresse{" "}
        <a
          href="https://www.google.com/maps/search/?api=1&query=Rue%20de%20Bourgogne%2025%2C%201203%20Gen%C3%A8ve"
          target="_blank"
          rel="noopener"
          className="text-follow underline decoration-1 underline-offset-[0.15em]"
        >
          Rue de Bourgogne 25, 1203 Genève
        </a>
      </p>
      <p className="mt-4">4. Suivez-nous sur Instagram</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="text-xl/[1.2] font-bold">@alain_arlettaz</span>
        <a
          href="https://www.instagram.com/alain_arlettaz/"
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-8 items-center justify-center rounded-[6.4px] bg-follow px-4 text-sm/[1.3] font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Suivre
        </a>
      </div>
      <p className="mt-4">Vous avez pensé à venir avec quelqu'un ?</p>
      <p className="mt-4">Si un nom vous vient en tête, partagez-lui le lien !</p>
      <ShareButton path="/" />
      <p className="mt-4 text-[28px]/[1.2]">À très vite !</p>
      <p className="mt-4">- Alain</p>
    </div>
  </main>
);

export default Confirmation;
