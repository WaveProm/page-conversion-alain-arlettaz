import Image, { getImageProps } from "next/image";
import { ActionBadge } from "@/action-badge";
import { badgeFinish } from "@/components/badgeFinish";
import BrushCount from "@/components/brushCount/brushCount";
import CalendarBox from "@/components/calendarBox";
import { CallConversion } from "@/components/callConversion";
import {
  CallToAction,
  CallToActionDetail,
  CallToActionLink,
  CallToActions,
} from "@/components/callToAction";
import CardMotion from "@/components/courseCard/cardMotion";
import card from "@/components/courseCard/courseCard.module.css";
import Footer from "@/components/footer";
import FramedArtwork from "@/components/framedArtwork";
import SideVisualSection from "@/components/sideVisualSection";
import Testimonial from "@/components/testimonial";

const Page = () => (
  <>
    <main className="overflow-x-clip bg-(--surface) font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-lg/[1.7] text-ink [--surface:#fff]">
      <section
        aria-label="Hero"
        className="relative overflow-hidden bg-black text-white [--surface:#201d16]"
      >
        <div className="absolute inset-x-0 top-0 bottom-px">
          <Image
            src="/hero.png"
            alt="Une élève sourit devant son chevalet, pinceau et palette en main, dans un atelier"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-black/60" />
        <div className="relative flex min-h-[max(100svh,724px)] flex-col justify-end gap-[calc(32*var(--hero-px))] pb-[calc(32*var(--hero-px))] [--hero-px:max(0.55px,min(1px,calc((59svh-149px)/502)))] md:gap-[calc(48*var(--hero-px))] md:pb-[calc(48*var(--hero-px))] md:[--hero-px:max(0.55px,min(1px,calc((59svh-129px)/513)))] lg:gap-[calc(64*var(--hero-px))] lg:pb-[min(6vw,calc(86*var(--hero-px)))] lg:[--hero-px:max(0.55px,min(1px,calc((59svh-129px)/595)))] min-[90rem]:[--hero-px:max(0.55px,min(1px,calc((59svh-129px)/549)))] md:min-h-svh">
          <div className="mb-auto grid">
            <Image
              src="/ge.svg"
              width={470}
              height={470}
              alt="Drapeau de Genève"
              className="col-start-1 row-start-1 h-[calc(40*var(--hero-px))] w-auto self-start justify-self-center md:ml-[min(6vw,86px)] md:h-[calc(96*var(--hero-px))] md:justify-self-start"
            />
            <div className="col-start-1 row-start-2 mt-[calc(12*var(--hero-px))] flex max-w-full flex-col items-center gap-[calc(10*var(--hero-px))] self-start justify-self-center md:row-start-1 md:mt-[calc(16*var(--hero-px))] md:gap-[calc(16*var(--hero-px))]">
              <Image
                src="/brand/logo-alain-complet.svg"
                width={1080}
                height={148}
                alt="Alain Arlettaz, 1992"
                className="h-[calc(32*var(--hero-px))] w-auto invert md:h-[calc(39*var(--hero-px))]"
              />
              <Image
                src="/brand/logo-alain-signature.svg"
                width={306}
                height={124}
                alt="Signature Alain Arlettaz"
                className="h-[calc(36*var(--hero-px))] w-auto invert md:h-[calc(48*var(--hero-px))]"
              />
            </div>
          </div>
          <div className="flex flex-col items-start px-8.75 md:pl-[min(6vw,86px)] lg:pr-[min(6vw,86px)]">
            <p className="text-[max(0.8125rem,calc(18*var(--hero-px)))]/[1.2] font-medium md:text-[calc(20*var(--hero-px))]">
              École de peinture
            </p>
            <h1 className="mt-[calc(8*var(--hero-px))] text-[min(calc(36*var(--hero-px)),calc((100vw-70px)*0.1125))]/none font-medium text-balance md:text-[calc(48*var(--hero-px))]/[1.1] lg:text-[calc(64*var(--hero-px))]">
              Peignez 3H avec un professeur passionné pour seulement{" "}
              <s className="text-was decoration-was decoration-1">59&nbsp;CHF</s>{" "}
              <span className="text-now">40&nbsp;CHF</span>.
            </h1>
            <p className="mt-[calc(8*var(--hero-px))] text-[min(calc(30*var(--hero-px)),calc((100vw-70px)*0.08))]/[1.2] md:text-[calc(30*var(--hero-px))]">
              «&nbsp;Des rêves colorés, des émotions fortes&nbsp;»&nbsp;
              <Image
                src="/press/tribune-de-geneve.svg"
                width={128}
                height={50}
                alt="Tribune de Genève"
                className="inline h-[1.4em] w-auto align-middle"
              />
            </p>
            <Image
              src="/images/google-widget.png"
              width={941}
              height={209}
              alt="5 étoiles sur Google"
              className="mt-[calc(16*var(--hero-px))] h-[1.2em] w-auto text-[calc(21.6*var(--hero-px))] max-md:self-center md:text-[calc(36*var(--hero-px))]"
            />
            <CallToAction>
              <CallToActions>
                <CallToActionLink hero>Je veux mon cours d'essai</CallToActionLink>
                <CallToActionLink hero secondary href="tel:0797410206">
                  079 741 02 06
                </CallToActionLink>
              </CallToActions>
              <CallToActionDetail>Tout le matériel est fourni</CallToActionDetail>
            </CallToAction>
          </div>
          <div className="px-8.75 md:pl-[min(6vw,86px)] lg:pr-[min(6vw,86px)]">
            <figure className="max-w-152 border border-white/60 bg-black/20 px-5 py-[calc(16*var(--hero-px))] text-[15px]/[1.45] backdrop-blur-md md:px-6 md:py-[calc(20*var(--hero-px))]">
              <blockquote>
                <p>
                  «&nbsp;Cela fait 21 ans que je suis ce cours. On apprend très
                  vite et on est très vite satisfait des résultats.&nbsp;»
                </p>
              </blockquote>
              <figcaption className="mt-[calc(8*var(--hero-px))] font-medium">
                - Maria M.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-[1%] z-10 hidden w-[calc(100vh*62.55/800)] lg:block"
        >
          <div className="sticky top-0 h-screen">
            <Image
              src="/brand/filigrane-alain-arlettaz.svg"
              width={800}
              height={63}
              alt=""
              className="absolute right-0 bottom-full h-auto w-[100vh] max-w-none origin-bottom-right -rotate-90"
            />
          </div>
        </div>

        <div className="flex flex-col gap-24 px-(--gutter) pb-20 [--band-inset:var(--gutter)] [--gutter:1rem] md:[--gutter:calc(5vw+1rem)] lg:ml-[calc(1%+100vh*62.55/800+48px)] lg:[--band-inset:calc(1vw+100vh*62.55/800+48px+5vw)] lg:[--gutter:5vw]">
          <section className="relative -mx-(--gutter) grid min-h-svh place-items-center overflow-hidden px-(--gutter) py-[min(6rem,8svh)] md:justify-items-start lg:-ml-(--band-inset) lg:pl-(--band-inset)">
            <img
              {...getImageProps({
                src: "/images/pink-clouds.png",
                alt: "",
                fill: true,
                sizes: "(max-aspect-ratio: 16/9) 178vh, 100vw",
                className: "object-cover",
              }).props}
            />
            <div className="relative">
              <h2 className="text-heading font-medium text-balance">
                Vous cherchez…
              </h2>
              <ul className="mt-8 grid gap-5">
                <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4">
                  <Image
                    src="/icons/paintbrush.pointed.fill.svg"
                    width={20}
                    height={24}
                    alt=""
                    className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                  />
                  <span>Un cours qui ne demande aucun prérequis artistique ?</span>
                </li>
                <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4">
                  <Image
                    src="/icons/figure.2.svg"
                    width={27}
                    height={24}
                    alt=""
                    className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                  />
                  <span>Une ambiance chaleureuse en petit comité ?</span>
                </li>
                <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4">
                  <Image
                    src="/icons/graduationcap.fill.svg"
                    width={25}
                    height={24}
                    alt=""
                    className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                  />
                  <span>Un professeur passionné et pédagogue ?</span>
                </li>
              </ul>
            </div>
          </section>

          <section
            id="professeur"
            className="flex scroll-mt-10 flex-col gap-12 lg:grid lg:grid-cols-2 lg:content-center lg:items-start lg:gap-16 lg:pr-[min(6%,86px)]"
          >
            <div className="max-lg:order-last max-md:-mx-(--gutter)">
              <Image
                src="/images/alain-arlettaz-portrait.jpg"
                width={2160}
                height={2700}
                alt="Alain Arlettaz dans son atelier"
                sizes="(min-width: 1024px) calc(44.5vw - 3.9vh - 56px), (min-width: 768px) calc(90vw - 32px), 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="md:pr-8.75 lg:pr-0">
              <h2 className="text-heading font-medium text-balance">
                Votre professeur, Alain Arlettaz
              </h2>
              <p className="mt-2 text-subheading">
                Diplômé des Beaux-Arts de Milan en 1983, il ouvre son école en
                1992.
              </p>
              <p className="mt-4">
                Reconnu pour sa pédagogie hors-pair, depuis presque 40 ans, il
                accompagne ses élèves dans l’apprentissage de la peinture.
              </p>
              <p className="mt-4 text-subheading">
                Passion pour la peinture et ambiance conviviale
              </p>
              <p className="mt-4">
                Tout est réuni pour vous aider à progresser avec plaisir dans une
                atmosphère d’échange et de bonne humeur.
              </p>
              <CallToAction>
                <CallToActions>
                  <CallToActionLink>Je veux mon cours d'essai</CallToActionLink>
                  <CallToActionLink secondary href="tel:0797410206">
                    079 741 02 06
                  </CallToActionLink>
                </CallToActions>
                <CallToActionDetail>Tout le matériel est fourni</CallToActionDetail>
              </CallToAction>
            </div>
          </section>

          <SideVisualSection
            id="initiation"
            label="Initiation"
            visual={
              <div className="w-[min(440px,100%)]">
                <CardMotion>
                  <div
                    className={`${card.stage} [--card-core-lit:#f2f2f7] [--card-core-shade:#c7c7cc] [--card-gold:linear-gradient(100deg,#000000_0%,#1c1c1e_16%,#3a3a3c_26%,#121212_40%,#2c2c2e_56%,#3a3a3c_62%,#0e0e0e_76%,#1c1c1e_90%,#000000_100%)] [--card-metal:var(--card-gold)] [--card-price-metal:var(--card-gold)] [--card-price:transparent] [--card-surface:#f5f5f7] [--card-surface-deep:#e5e5ea] [--card-surface-pale:#ffffff] [--card-was-line:#3a3a3c] [--card-was:transparent]`}
                  >
                    <div className={card.tilt}>
                      <div className={card.card}>
                        <span className={card.edge} />
                        <span className={card.edge} />
                        <span className={card.edge} />
                        <span className={card.edge} />
                        <span className={card.edge} />
                        <span className={card.edge} />
                        <span className={card.edge} />
                        <span className={card.edge} />
                        <div className={card.face}>
                          <div className={card.print}>
                            <span
                              className={card.brush}
                              role="img"
                              aria-label="Pinceau"
                            />
                            <p className={card.lead}>
                              <span className={card.sparkles} aria-hidden="true" />
                              NOUVEAU
                            </p>
                            <p className={card.title}>
                              Initiation{" "}
                              <span className={card.tail}>à la peinture</span>
                            </p>
                            <p className={card.detail}>3H (13,33 CHF/H)</p>
                            <span
                              className={card.mark}
                              role="img"
                              aria-label="Alain Arlettaz"
                            />
                            <p className={card.price}>
                              <s className={card.was}>59 CHF</s> 40 CHF
                            </p>
                          </div>
                          <span className={card.light} />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardMotion>
              </div>
            }
          >
            <h2 className="text-heading font-medium text-balance">
              Commencez facilement
            </h2>
            <p className="mt-4">
              Nous vous proposons l'initiation à{" "}
              <span className="text-now">40&nbsp;CHF</span> (13,33 CHF/h
              seulement) pour que vous puissiez démarrer à votre rythme ou
              simplement découvrir.
            </p>
            <CallToAction>
              <CallToActions>
                <CallToActionLink>Je veux mon cours d'essai</CallToActionLink>
                <CallToActionLink secondary href="tel:0797410206">
                  079 741 02 06
                </CallToActionLink>
              </CallToActions>
              <CallToActionDetail>Tout le matériel est fourni</CallToActionDetail>
            </CallToAction>
          </SideVisualSection>

          <section
            id="materiel"
            className="-mx-(--gutter) bg-[#f5f5f7] px-(--gutter) py-10 lg:-ml-(--band-inset) lg:pl-(--band-inset)"
          >
            <div className="md:pr-8.75 lg:pr-[min(6%,86px)]">
              <h2 className="text-heading font-medium text-balance">
                Tout est prévu pour vous, dont le matériel :
              </h2>
              <div className="mt-4 overflow-x-auto bg-white px-(--gutter) py-8 max-md:mx-[calc(0.5rem-var(--gutter))] md:p-10">
                <table className="w-full border-collapse text-left align-top text-[0.9375rem]/[1.55] tabular-nums [&_td]:border-b [&_td]:border-rule [&_td]:py-[0.55rem] [&_td]:pr-5 [&_td]:align-top [&_td:last-child]:pr-0 [&_th]:py-[0.55rem] [&_th]:pr-5 [&_th]:align-top [&_th]:text-table-heading [&_th]:font-medium [&_th]:tracking-[0.04em] [&_th]:text-ink-soft [&_th:last-child]:pr-0">
                  <thead>
                    <tr>
                      <th>Matériel</th>
                      <th>Prix</th>
                      <th>Pour vous</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Toile 40x50 cm</td>
                      <td>
                        <s className="text-was decoration-was decoration-1">
                          ≈39.80 CHF
                        </s>
                      </td>
                      <td>
                        <span className="text-now">0 CHF</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Peinture</td>
                      <td>
                        <s className="text-was decoration-was decoration-1">
                          ≈39.00 CHF
                        </s>
                      </td>
                      <td>
                        <span className="text-now">0 CHF</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Pinceaux</td>
                      <td>
                        <s className="text-was decoration-was decoration-1">
                          ≈33.10 CHF
                        </s>
                      </td>
                      <td>
                        <span className="text-now">0 CHF</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Tablier</td>
                      <td>
                        <s className="text-was decoration-was decoration-1">
                          ≈20.00 CHF
                        </s>
                      </td>
                      <td>
                        <span className="text-now">0 CHF</span>
                      </td>
                    </tr>
                    <tr className="font-medium [&_td]:border-t [&_td]:border-b-0 [&_td]:border-t-rule-strong">
                      <td>Total</td>
                      <td>
                        <s className="text-was decoration-was decoration-1">
                          ≈131.90 CHF
                        </s>
                      </td>
                      <td>
                        <span className="text-now">0 CHF</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 max-md:mx-[calc(0.5rem-var(--gutter))]">
                <Image
                  src="/images/painting-material.png"
                  width={2528}
                  height={1696}
                  alt="La toile, le tablier, trois tubes de peinture et trois pinceaux fournis pour le cours"
                  sizes="(min-width: 1024px) 80vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </section>

          <SideVisualSection
            label="Processus"
            visual={
              <div className="max-md:-mx-(--gutter)">
                <Image
                  src="/images/9-2.jpg"
                  width={2160}
                  height={2700}
                  alt="Tableau d'Alain Arlettaz encadré, des cygnes blancs sur le lac, la ville et les montagnes sous un ciel d'orage"
                  sizes="(min-width: 1024px) calc(44.5vw - 3.9vh - 56px), (min-width: 768px) calc(90vw - 32px), 100vw"
                  className="h-auto w-full"
                />
              </div>
            }
          >
            <h2 className="text-heading font-medium text-balance">
              Il ne manque plus que vous, votre place vous attend !
            </h2>
            <ol className="mt-8 grid gap-5 lg:mt-12">
              <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4">
                <Image
                  src="/icons/calendar.badge.plus.svg"
                  width={24}
                  height={24}
                  alt=""
                  loading="eager"
                  className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                />
                <span>Inscrivez-vous facilement en 15 secondes</span>
              </li>
              <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4">
                <Image
                  src="/icons/banknote.fill.svg"
                  width={26}
                  height={24}
                  alt=""
                  className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                />
                <span>
                  Prévoyez seulement{" "}
                  <span className="text-now">40&nbsp;CHF</span> en liquide
                </span>
              </li>
              <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4">
                <Image
                  src="/icons/sparkles.svg"
                  width={18}
                  height={24}
                  alt=""
                  className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                />
                <span>Venez uniquement avec votre bonne humeur</span>
              </li>
              <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4">
                <Image
                  src="/icons/party.popper.fill.svg"
                  width={25}
                  height={24}
                  alt=""
                  className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                />
                <span>Peignez et faites de superbes rencontres !</span>
              </li>
            </ol>
            <CallToAction>
              <CallToActions>
                <CallToActionLink>Je veux mon cours d'essai</CallToActionLink>
                <CallToActionLink secondary href="tel:0797410206">
                  079 741 02 06
                </CallToActionLink>
              </CallToActions>
              <CallToActionDetail>Tout le matériel est fourni</CallToActionDetail>
            </CallToAction>
          </SideVisualSection>

          <section
            id="cours"
            aria-label="Informations pratiques"
            className="-mx-(--gutter) bg-(--surface) px-(--gutter) py-10 [--surface:#f5f5f7] lg:-ml-(--band-inset) lg:pl-(--band-inset)"
          >
            <div className="flex flex-col md:pr-8.75 lg:pr-[min(6%,86px)]">
              <h2 className="text-heading font-medium text-balance">
                Des cours pour chacun
              </h2>
              <div className="mt-6 mb-2 grid grid-cols-2 gap-x-(--gutter) gap-y-12 xl:grid-cols-4">
                <FramedArtwork name="Peinture à l'huile" href="#adultes">
                  <Image
                    src="/huile-encadree.jpg"
                    alt="Peinture à l'huile"
                    width={2929}
                    height={3240}
                    sizes="(min-width: 1280px) calc(18.5vw - 1.95vh - 12px), (min-width: 1024px) calc(42vw - 3.9vh - 24px), (min-width: 768px) calc(42.5vw - 41.5px), calc(50vw - 24px)"
                    className="h-auto w-full"
                  />
                </FramedArtwork>
                <FramedArtwork name="Acrylique" href="#adultes">
                  <Image
                    src="/acrylique-encadree.jpg"
                    alt="Acrylique"
                    width={1628}
                    height={1921}
                    sizes="(min-width: 1280px) calc(18.5vw - 1.95vh - 12px), (min-width: 1024px) calc(42vw - 3.9vh - 24px), (min-width: 768px) calc(42.5vw - 41.5px), calc(50vw - 24px)"
                    className="h-auto w-full"
                  />
                </FramedArtwork>
                <FramedArtwork name="Aquarelle" href="#adultes">
                  <Image
                    src="/aquarelle-encadree.jpg"
                    alt="Aquarelle"
                    width={3724}
                    height={2842}
                    sizes="(min-width: 1280px) calc(18.5vw - 1.95vh - 12px), (min-width: 1024px) calc(42vw - 3.9vh - 24px), (min-width: 768px) calc(42.5vw - 41.5px), calc(50vw - 24px)"
                    className="h-auto w-full"
                  />
                </FramedArtwork>
                <FramedArtwork name="Dessin" href="#adultes">
                  <Image
                    src="/dessin-encadre.jpg"
                    alt="Dessin"
                    width={1744}
                    height={2336}
                    sizes="(min-width: 1280px) calc(18.5vw - 1.95vh - 12px), (min-width: 1024px) calc(42vw - 3.9vh - 24px), (min-width: 768px) calc(42.5vw - 41.5px), calc(50vw - 24px)"
                    className="h-auto w-full"
                  />
                </FramedArtwork>
              </div>
              <h3
                id="adultes"
                className="mt-6 text-table-heading font-medium tracking-[0.04em] text-ink-soft"
              >
                Adultes
              </h3>
              <div className="mt-3 grid gap-4">
                <div className="bg-white px-(--gutter) py-8 max-md:mx-[calc(0.5rem-var(--gutter))] md:p-10">
                  <table className="w-full table-fixed border-collapse text-left text-[0.9375rem]/[1.55] tabular-nums max-md:block md:text-base/[1.55] max-md:[&_tbody]:block max-md:[&_td:first-child]:col-span-2 max-md:[&_tr]:grid max-md:[&_tr]:grid-cols-[auto_minmax(0,1fr)] max-md:[&_tr]:items-baseline max-md:[&_tr]:gap-x-4 max-md:[&_tr]:gap-y-3">
                    <tbody>
                      <tr>
                        <td className="align-top md:pr-5">
                          8 cours de 3h, 1 fois par semaine, pendant 2 mois
                          <BrushCount count={8} metal="silver" />
                        </td>
                        <td className="align-top text-xl/[1.3] font-bold md:w-50 md:pr-5 md:whitespace-nowrap">
                          380.- CHF.
                        </td>
                        <td className="align-top font-bold text-now md:w-40 md:text-lg/[1.45] md:whitespace-nowrap">
                          (15.80 CHF./ heure)
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="bg-now px-(--gutter) py-8 text-[#1b1b1b] max-md:mx-[calc(0.5rem-var(--gutter))] md:p-10">
                  <table className="w-full table-fixed border-collapse text-left text-[0.9375rem]/[1.55] tabular-nums max-md:block md:text-base/[1.55] max-md:[&_tbody]:block max-md:[&_td:first-child]:col-span-2 max-md:[&_tr]:grid max-md:[&_tr]:grid-cols-[auto_minmax(0,1fr)] max-md:[&_tr]:items-baseline max-md:[&_tr]:gap-x-4 max-md:[&_tr]:gap-y-3">
                    <tbody>
                      <tr>
                        <td className="align-top md:pr-5">
                          <span className="text-lg/[1.4] font-bold md:text-xl/[1.3]">
                            Le plus avantageux pour vous
                          </span>
                          <br />
                          16 cours de 3h, 2 fois par semaine, pendant 2 mois
                          <BrushCount count={16} metal="gold" />
                          <span className="mt-3 block font-bold">
                            Vous économisez 210.- CHF.
                          </span>
                        </td>
                        <td className="align-top text-xl/[1.3] font-bold md:w-50 md:pr-5 md:whitespace-nowrap">
                          <s className="text-[0.9375rem] font-medium text-was decoration-was decoration-1 md:text-base">
                            760.- CHF.
                          </s>{" "}
                          550.- CHF.
                        </td>
                        <td className="align-top font-bold md:w-40 md:text-lg/[1.45] md:whitespace-nowrap">
                          (11.45 CHF./ heure)
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <CallToAction>
                <CallToActions>
                  <CallToActionLink>Je veux mon cours d'essai</CallToActionLink>
                  <CallToActionLink secondary href="tel:0797410206">
                    079 741 02 06
                  </CallToActionLink>
                </CallToActions>
                <CallToActionDetail>Tout le matériel est fourni</CallToActionDetail>
              </CallToAction>
              <h3 className="mt-8 text-table-heading font-medium tracking-[0.04em] text-ink-soft">
                Enfants
              </h3>
              <div className="mt-3 grid gap-4">
                <div className="bg-white px-(--gutter) py-8 max-md:mx-[calc(0.5rem-var(--gutter))] md:p-10">
                  <table className="w-full table-fixed border-collapse text-left text-[0.9375rem]/[1.55] tabular-nums max-md:block md:text-base/[1.55] max-md:[&_tbody]:block max-md:[&_td:first-child]:col-span-2 max-md:[&_tr]:grid max-md:[&_tr]:grid-cols-[auto_minmax(0,1fr)] max-md:[&_tr]:items-baseline max-md:[&_tr]:gap-x-4 max-md:[&_tr]:gap-y-3">
                    <tbody>
                      <tr>
                        <td className="align-top md:pr-5">8 cours de 2h</td>
                        <td className="align-top text-xl/[1.3] font-bold md:w-50 md:pr-5 md:whitespace-nowrap">
                          250.- CHF.
                        </td>
                        <td className="align-top font-bold text-now md:w-40 md:text-lg/[1.45] md:whitespace-nowrap">
                          (15.60 CHF./ heure)
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <h3 className="mt-8 text-table-heading font-medium tracking-[0.04em] text-ink-soft">
                Accès
              </h3>
              <div className="mt-3 bg-white px-(--gutter) py-8 max-md:mx-[calc(0.5rem-var(--gutter))] md:p-10">
                <p className="text-[0.9375rem]/[2] text-ink-soft">
                  Rue de Bourgogne 25, 1203 Genève
                  <br />
                  Bus{" "}
                  <span className="bg-blue-400 px-1 text-[0.8125rem] font-medium text-white">
                    6
                  </span>{" "}
                  et{" "}
                  <span className="bg-yellow-600 pr-0.5 pl-px text-[0.8125rem] font-medium text-white">
                    19
                  </span>{" "}
                  : Arrêt "Guye" ou "Les Ouches"
                  <br />
                  Bus{" "}
                  <span className="bg-green-950 pr-0.5 pl-px text-[0.8125rem] font-medium text-white">
                    10
                  </span>{" "}
                  : Arrêt "Guye"
                </p>
              </div>
            </div>
          </section>

          <section
            aria-label="Tableau d'Alain Arlettaz"
          >
            <div className="grid gap-2 max-md:-mx-(--gutter)">
              <Image
                src="/images/tableau-alain-arlettaz.jpg"
                width={3000}
                height={2000}
                alt="Portrait peint d'une femme, la main sur le front, sur fond bleu"
                sizes="(min-width: 1024px) calc(89vw - 7.81vh - 48px), (min-width: 768px) calc(90vw - 32px), 100vw"
                className="h-auto w-full"
              />
              <Image
                src="/10.jpg"
                alt="Tableau encadré d'Alain Arlettaz, un oiseau en vol au-dessus d'une eau sombre, face à un cargo et à une ville dans la brume"
                width={3271}
                height={2158}
                sizes="(min-width: 1024px) calc(89vw - 7.81vh - 48px), (min-width: 768px) calc(90vw - 32px), 100vw"
                className="h-auto w-full"
              />
            </div>
          </section>

          <section
            id="avis"
            className="-mx-(--gutter) bg-[#f5f5f7] px-(--gutter) py-10 lg:-ml-(--band-inset) lg:pl-(--band-inset)"
          >
            <div className="md:pr-8.75 lg:pr-[min(6%,86px)]">
              <div className="md:max-w-150 lg:max-w-275">
                <div className="flex flex-col items-start gap-2">
                  <h2 className="text-heading font-medium text-balance">
                    Les coups de ❤️ des élèves
                  </h2>
                  <Image
                    src="/images/google-widget.png"
                    width={941}
                    height={209}
                    alt="5 étoiles sur Google"
                    className="h-[1.2em] w-auto text-4xl"
                  />
                </div>
                <div className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-2 [&>figure]:bg-white [&>figure]:px-(--gutter) [&>figure]:py-8 max-md:[&>figure]:mx-[calc(0.5rem-var(--gutter))] md:[&>figure]:p-10">
                  <Testimonial author="- Maria M.">
                    « Cela fait 21 ans que je suis ce cours. Le professeur enseigne
                    tous les médiums. On apprend très vite toutes les techniques et
                    on est très vite satisfait des résultats. »
                  </Testimonial>
                  <Testimonial author="- Alexandra">
                    « Prof excellent! Plein d’humour. Grace à ces cours j’étais
                    accepté à l’école des beaux arts en Italie ! Je conseille à
                    tout le monde ! »
                  </Testimonial>
                  <Testimonial author="- Jonathan Tholoniat">
                    « Je remercie Alain Arlettaz de me faire progresser à chaque
                    séance, grâce à son regard d’expert, ses conseils avisés et ses
                    suggestions pertinentes. Nos discussions autour de l’art et de
                    certain.e.s artistes, connu.e.s ou non, sont également tres
                    enrichissantes. Le petit plus : les cours se terminent toujours
                    par un apéro convivial, animé par les histoires passionnantes
                    et amusantes du maestro. »
                  </Testimonial>
                  <Testimonial author="- damian van der schoen">
                    « Format de cours assez libre. On peut venir et faire ce que
                    l'on a envie, tout en recevant des conseils du regard aiguisé
                    du prof. Je suis venu sans experience et ai énormement
                    progressé en l'espace de 6 mois. Très bonne ambiance entre
                    étudiant. En général nous étions 4 ou 5 pendant le cours. On se
                    partage des conseils et des verres de vins. Je recommande à
                    quiconque veut faire du dessin ou de la peinture et passer un
                    bon moment. »
                  </Testimonial>
                  <Testimonial author="- Mark Hopfer">
                    « Atelier spacieux et lumineux, animé par un professeur
                    compétent et passionné. Grâce à son excellente pédagogie et à
                    l’ambiance conviviale, j’ai pu améliorer ma technique tout en
                    développant ma créativité. Une expérience que je recommande
                    sans hésitation. »
                  </Testimonial>
                  <Testimonial author="- Air Phanrai">
                    « J'ai vraiment apprécié ce cours de peinture ! Le professeur a
                    expliqué les techniques clairement.
                    <br />
                    Je le recommande vivement aux débutants comme aux amateurs. Le
                    prix est raisonnable. »
                  </Testimonial>
                  <Testimonial author="- Bob de Kaag">
                    « D'excellents cours libres dans un bel atelier. Un endroit
                    idéal pour se ressourcer et déconnecter du quotidien. »
                  </Testimonial>
                  <Testimonial author="- Alexandre Benzi">
                    « Cours donné par un professeur avec grande expérience
                    <br />
                    Grâce à son expertise j’ai pus développer ma technique mais
                    aussi et surtout ma créativité »
                  </Testimonial>
                  <Testimonial author="- Birgit Santines">
                    « Atelier grand et lumineux, professeur compétant et ambiance
                    agréable. »
                  </Testimonial>
                  <Testimonial author="- Brigitte Leuzinger">
                    « Très bon professeur, toujours encourageant, ambiance
                    sympathique. »
                  </Testimonial>
                  <Testimonial author="- Jayprakash Gandhi">
                    « Excellent pédagogie dans une ambiance
                    <br />
                    De bonnes et de bonnes humeur. »
                  </Testimonial>
                  <Testimonial author="- Carlos Peris">
                    « Excellente expérience, a recommander ! »
                  </Testimonial>
                  <Testimonial author="- Corine Péquignot">
                    « Excellent professeur ! »
                  </Testimonial>
                  <Testimonial author="- Artin Aslan">
                    « Excellente ambiance. »
                  </Testimonial>
                  <Testimonial author="- Cyril S.">
                    « Bon cours où chacun peut faire sa propre évolution. Le
                    professeur donne du soutien précis et individualisé. L'atelier
                    lumineux est très agréable. »
                  </Testimonial>
                  <Testimonial author="- Corine P.">
                    « Très sympa le prof. Explique très bien. Bonne ambiance. Je
                    recommande vivement. »
                  </Testimonial>
                  <Testimonial author="- Adrien F.">
                    « Ce cours m'a permis de progresser rapidement en dessin mais
                    aussi d'apprendre différentes techniques de peinture dans une
                    ambiances super sympathique »
                  </Testimonial>
                </div>
              </div>
            </div>
          </section>

          <section id="reservation" className="scroll-mt-10">
            <h2 className="text-heading font-medium text-balance">
              Calendrier de réservation
            </h2>
            <ol className="mt-4 grid gap-2">
              <li>1. Choisissez un jour, puis un horaire.</li>
              <li>2. Remplissez vos coordonnées.</li>
              <li>3. Cliquez sur « Confirmer ».</li>
            </ol>
            <CalendarBox />
          </section>

          <section className="md:pr-8.75 lg:pr-[min(6%,86px)]">
            <div className="md:max-w-150 lg:max-w-275">
              <h2 className="text-heading font-medium text-balance">
                Dans la presse
              </h2>
              <div className="mt-8 grid gap-12 lg:mt-12 lg:grid-cols-2 lg:items-start lg:gap-16">
                <div>
                  <Testimonial author="- Le Nouvelliste, « Femmes de mes rêves »">
                    « Arlettaz propose dans ses œuvres un monde onirique fait de
                    symboles et de couleurs. »
                  </Testimonial>
                  <div className="mt-4 max-md:-mx-(--gutter)">
                    <Image
                      src="/press/femmes.jpg"
                      width={553}
                      height={646}
                      alt="Article du Nouvelliste, « Femmes de mes rêves », Alain Arlettaz pinceau en main devant une toile"
                      sizes="(min-width: 1024px) 518px, (min-width: 768px) 600px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
                <div>
                  <Testimonial author="- Mireille Schnorf, La Presse, « Le délire des songes »">
                    « Le trait a du métier, l'académie n'a pas de secrets pour
                    Alain Arlettaz »
                  </Testimonial>
                  <div className="mt-4 max-md:-mx-(--gutter)">
                    <Image
                      src="/press/songes.jpg"
                      width={1130}
                      height={426}
                      alt="Article de La Presse, « Le délire des songes », avec le tableau « Vision transparente »"
                      sizes="(min-width: 1024px) 518px, (min-width: 768px) 600px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
                <div>
                  <Testimonial author="- Coopération, « Soirée porte ouverte »">
                    « L'animation de groupe et la pédagogie active de M. Arlettaz
                    poussent chacun à donner le meilleur de lui-même »
                  </Testimonial>
                  <div className="mt-4 max-md:-mx-(--gutter)">
                    <Image
                      src="/press/porte_ouverte.jpg"
                      width={438}
                      height={657}
                      alt="Article de Coopération, « Soirée porte ouverte », Alain Arlettaz à côté d'un buste en plâtre"
                      sizes="(min-width: 1024px) 518px, (min-width: 768px) 600px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
                <div className="max-md:-mx-(--gutter)">
                  <Image
                    src="/press/la-liberte-de-la-presse.png"
                    width={1744}
                    height={2336}
                    alt="La liberté de la presse, dessin d'Alain Arlettaz"
                    sizes="(min-width: 1024px) 518px, (min-width: 768px) 600px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <div>
                  <Testimonial author="- Marguette Bouvier, « Alain Arlettaz, surréaliste de Martigny »">
                    « Très travailleur, il croit au précepte : “Cent fois sur le
                    métier, remettez votre ouvrage”. »
                  </Testimonial>
                  <div className="mt-4 max-md:-mx-(--gutter)">
                    <Image
                      src="/press/surrealiste.jpg"
                      width={680}
                      height={913}
                      alt="Article de Marguette Bouvier, « Alain Arlettaz, surréaliste de Martigny », avec un tableau et un portrait du peintre"
                      sizes="(min-width: 1024px) 518px, (min-width: 768px) 600px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
                <div>
                  <Testimonial author="- Alain Arlettaz, Coopération Genève, « Peintre et enseignant »">
                    « Mon rôle se borne à donner aux élèves les moyens
                    d'expression. Libre à eux ensuite de reproduire la réalité ou
                    de révéler leur imaginaire. »
                  </Testimonial>
                  <div className="mt-4 max-md:-mx-(--gutter)">
                    <Image
                      src="/press/enseignant.jpg"
                      width={823}
                      height={913}
                      alt="Article de Coopération Genève, « Peintre et enseignant », Alain Arlettaz assis dans son atelier"
                      sizes="(min-width: 1024px) 518px, (min-width: 768px) 600px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
                <div>
                  <Testimonial author="- Tribune de Genève, « Alain Arlettaz expose à L'Arbalète »">
                    « Des rêves colorés, des émotions fortes, un style très
                    personnel. »
                  </Testimonial>
                  <div className="mt-4 max-md:-mx-(--gutter)">
                    <Image
                      src="/press/arbalete.jpg"
                      width={859}
                      height={432}
                      alt="Article de la Tribune de Genève, « Alain Arlettaz expose à L'Arbalète », Alain Arlettaz assis sur le trottoir à côté d'un de ses tableaux"
                      sizes="(min-width: 1024px) 518px, (min-width: 768px) 600px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
                <div>
                  <Testimonial author="- M.-J. Fournier, Coopération Genève, « Le défi du peintre »">
                    « Selon un programme bien structuré, il fait avancer chacun
                    selon son rythme et le pousse à se dépasser constamment. »
                  </Testimonial>
                  <div className="mt-4 max-md:-mx-(--gutter)">
                    <Image
                      src="/press/defi.jpg"
                      width={834}
                      height={1133}
                      alt="Article de Coopération Genève, « Le défi du peintre », des élèves peignent à l'atelier"
                      sizes="(min-width: 1024px) 518px, (min-width: 768px) 600px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <ActionBadge
        lines={[
          { text: [{ text: "59 CHF", struck: true }], color: "#ff3b30" },
          { text: "40 CHF", color: "#34c759" },
          { text: "-32 %", color: "#34c759" },
        ]}
        {...badgeFinish}
        shinyLines
        upright
        sectionId="reservation"
      />
    </main>
    <Footer />
    <CallConversion />
  </>
);

export default Page;
