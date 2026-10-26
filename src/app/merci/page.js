import Image from "next/image";
import checkmark from "@/assets/icons/checkmark.circle.fill.green.svg";
import info from "@/assets/icons/info.circle.fill.svg";
import SharePopup from "@/components/sharePopup";

export const metadata = {
  robots: { index: false },
};

const Confirmation = () => (
  <main className="grid min-h-svh content-center bg-[#f5f5f7] px-2 py-5 font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-base/[1.5] text-ink md:py-12">
    <div className="mx-auto w-full max-w-[36rem]">
      <h1 className="px-2 text-[1.375rem]/[1.2] font-medium text-balance md:px-0 md:text-[1.75rem]/[1.2]">
        Votre inscription n'est pas encore validée.
        <br />
        Voici les dernières étapes&nbsp;:
      </h1>

      <ol className="mt-4 grid gap-2 md:mt-8 md:gap-3">
        <li className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-baseline gap-x-1 bg-white px-4 py-4 md:grid-cols-[2.5rem_minmax(0,1fr)] md:px-8 md:py-6">
          <span className="text-xl font-medium md:text-2xl">1.</span>
          <div>
            <p className="text-[1.0625rem]/[1.35] font-medium md:text-lg/[1.35]">
              Répondez <span className="font-bold text-now">oui</span>{" "}
              <Image
                src={checkmark}
                alt=""
                className="inline h-[1.1em] w-auto align-[-0.2em]"
              />{" "}
              au mail que vous avez reçu
            </p>
            <p className="mt-0.5 text-[0.9375rem]/[1.45] text-ink-soft">
              (regardez aussi dans vos SPAMS)
            </p>
          </div>
        </li>
        <li className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-baseline gap-x-1 bg-white px-4 py-4 md:grid-cols-[2.5rem_minmax(0,1fr)] md:px-8 md:py-6">
          <span className="text-xl font-medium md:text-2xl">2.</span>
          <div>
            <p className="text-[1.0625rem]/[1.35] font-medium md:text-lg/[1.35]">
              Enregistrez le numéro d'Alain Arlettaz
            </p>
            <a
              href="/alain-arlettaz.vcf"
              className="mt-1 inline-block text-lg/[1.35] font-bold whitespace-nowrap text-[#007aff] underline decoration-1 underline-offset-[0.15em]"
            >
              +41 79 741 02 06
            </a>
            <p className="text-[0.9375rem]/[1.45] text-ink-soft">
              (cliquez pour ajouter)
            </p>
          </div>
        </li>
        <li className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-baseline gap-x-1 bg-white px-4 py-4 md:grid-cols-[2.5rem_minmax(0,1fr)] md:px-8 md:py-6">
          <span className="text-xl font-medium md:text-2xl">3.</span>
          <div>
            <p className="text-[1.0625rem]/[1.35] font-medium md:text-lg/[1.35]">
              Enregistrez l'adresse de l'école
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Rue%20de%20Bourgogne%2025%2C%201203%20Gen%C3%A8ve"
              target="_blank"
              rel="noopener"
              className="mt-1 inline-block text-lg/[1.35] font-bold text-[#007aff] underline decoration-1 underline-offset-[0.15em]"
            >
              Rue de Bourgogne 25, 1203 Genève
            </a>
          </div>
        </li>
      </ol>

      <p className="mt-2 grid grid-cols-[1.125rem_minmax(0,1fr)] gap-x-2.5 border border-rule-strong px-4 py-3 text-sm/[1.45] md:mt-3 md:px-8 md:py-4 md:text-[0.9375rem]/[1.5]">
        <Image src={info} alt="" className="mt-[0.1em] h-[1.125rem] w-auto opacity-70" />
        <span>
          Si vous ne pouvez pas venir au cours réservé, merci de nous
          prévenir et de choisir une nouvelle date dans le{" "}
          <a
            href="/#reservation"
            target="_blank"
            rel="noopener"
            className="underline decoration-1 underline-offset-[0.15em]"
          >
            calendrier de réservation
          </a>
          .
        </span>
      </p>

      <div className="mt-4 px-2 md:mt-8 md:px-0">
        <p className="text-xl/[1.2] md:text-2xl/[1.2]">À très vite&nbsp;!</p>
        <p className="mt-1">- Alain</p>
      </div>
    </div>
    <SharePopup />
  </main>
);

export default Confirmation;
