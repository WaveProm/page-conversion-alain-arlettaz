import Image from "next/image";
import checkmark from "@/assets/icons/checkmark.circle.fill.green.svg";
import info from "@/assets/icons/info.circle.fill.svg";
import Footer from "@/components/footer";
import ShareButton from "@/components/shareButton";

export const metadata = {
  robots: { index: false },
};

const Confirmation = () => (
  <>
    <main className="min-h-svh bg-[#f2f2eb] px-2 py-16 font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-lg/[1.7] text-ink md:py-24">
      <div className="mx-auto max-w-[40rem]">
        <h1 className="px-2 text-heading font-medium text-balance md:px-0">
          Votre inscription n'est pas encore validée.
          <br />
          Voici les dernières étapes&nbsp;:
        </h1>

        <ol className="mt-10 grid gap-4 md:mt-12">
          <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-2 bg-white px-4 py-8 md:grid-cols-[3.5rem_minmax(0,1fr)] md:p-10">
            <span className="text-subheading font-medium">1.</span>
            <div>
              <p className="text-table-heading font-medium">
                Répondez <span className="font-bold text-now">oui</span>{" "}
                <Image
                  src={checkmark}
                  alt=""
                  className="inline h-[1.1em] w-auto align-[-0.2em]"
                />{" "}
                au mail que vous avez reçu
              </p>
              <p className="mt-2 text-[0.9375rem]/[1.55] text-ink-soft">
                (regardez aussi dans vos SPAMS)
              </p>
            </div>
          </li>
          <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-2 bg-white px-4 py-8 md:grid-cols-[3.5rem_minmax(0,1fr)] md:p-10">
            <span className="text-subheading font-medium">2.</span>
            <div>
              <p className="text-table-heading font-medium">
                Enregistrez le numéro d'Alain Arlettaz
              </p>
              <a
                href="/alain-arlettaz.vcf"
                className="mt-3 inline-block text-xl/[1.4] font-bold whitespace-nowrap text-[#007aff] underline decoration-1 underline-offset-[0.15em]"
              >
                +41 79 741 02 06
              </a>
              <p className="mt-1 text-[0.9375rem]/[1.55] text-ink-soft">
                (cliquez pour ajouter)
              </p>
            </div>
          </li>
          <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-2 bg-white px-4 py-8 md:grid-cols-[3.5rem_minmax(0,1fr)] md:p-10">
            <span className="text-subheading font-medium">3.</span>
            <div>
              <p className="text-table-heading font-medium">
                Enregistrez l'adresse de l'école
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Rue%20de%20Bourgogne%2025%2C%201203%20Gen%C3%A8ve"
                target="_blank"
                rel="noopener"
                className="mt-3 inline-block text-xl/[1.4] font-bold text-[#007aff] underline decoration-1 underline-offset-[0.15em]"
              >
                Rue de Bourgogne 25, 1203 Genève
              </a>
            </div>
          </li>
        </ol>

        <p className="mt-4 grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 border border-rule-strong px-4 py-5 text-[0.9375rem]/[1.55] md:px-10">
          <Image src={info} alt="" className="mt-[0.1em] h-5 w-auto opacity-70" />
          <span>
            Si vous ne pouvez pas venir au cours réservé, merci de nous
            prévenir et de choisir une nouvelle date dans le{" "}
            <a
              href="/#booking"
              target="_blank"
              rel="noopener"
              className="underline decoration-1 underline-offset-[0.15em]"
            >
              calendrier de réservation
            </a>
            .
          </span>
        </p>

        <section className="mt-12 bg-white px-4 py-8 md:mt-16 md:p-10">
          <h2 className="text-table-heading font-medium">
            Vous avez pensé à venir avec quelqu'un&nbsp;?
          </h2>
          <p className="mt-2">
            Si un nom vous vient en tête, partagez-lui le lien&nbsp;!
          </p>
          <ShareButton path="/" square />
        </section>

        <div className="mt-12 px-2 md:mt-16 md:px-0">
          <p className="text-subheading">À très vite&nbsp;!</p>
          <p className="mt-2">- Alain</p>
        </div>
      </div>
    </main>
    <Footer />
  </>
);

export default Confirmation;
