import Image from "next/image";
import { ActionBadge } from "@/action-badge";
import filigrane from "@/assets/brand/filigrane-alain-arlettaz.svg";
import genevaFlag from "@/assets/brand/ge.svg";
import logo from "@/assets/brand/logo-alain-complet.svg";
import logoSignature from "@/assets/brand/logo-alain-signature.svg";
import signature from "@/assets/brand/signature-alain-arlettaz.svg";
import banknote from "@/assets/icons/banknote.fill.svg";
import calendarPlus from "@/assets/icons/calendar.badge.plus.svg";
import figures from "@/assets/icons/figure.2.svg";
import graduationCap from "@/assets/icons/graduationcap.fill.svg";
import info from "@/assets/icons/info.circle.fill.svg";
import paintbrushTile from "@/assets/icons/paintbrush-tile.svg";
import paintbrush from "@/assets/icons/paintbrush.pointed.fill.svg";
import partyPopper from "@/assets/icons/party.popper.fill.svg";
import sparklesGold from "@/assets/icons/sparkles.gold.svg";
import sparkles from "@/assets/icons/sparkles.svg";
import framedSwans from "@/assets/images/9-2.jpg";
import portrait from "@/assets/images/alain-arlettaz-portrait.jpg";
import googleRating from "@/assets/images/google-widget.png";
import heroVisual from "@/assets/images/hero-2-polaroid-alain.jpg";
import drapedFigures from "@/assets/images/painting-3.jpg";
import polaroid from "@/assets/images/polaroid-alain-arlettaz.jpg";
import bluePortrait from "@/assets/images/tableau-alain-arlettaz.jpg";
import pressArbalete from "@/assets/press/arbalete.jpg";
import pressDefi from "@/assets/press/defi.jpg";
import pressEnseignant from "@/assets/press/enseignant.jpg";
import pressFemmes from "@/assets/press/femmes.jpg";
import pressDrawing from "@/assets/press/la-liberte-de-la-presse.png";
import pressPorteOuverte from "@/assets/press/porte_ouverte.jpg";
import pressSonges from "@/assets/press/songes.jpg";
import pressSurrealiste from "@/assets/press/surrealiste.jpg";
import BookingAction from "@/components/bookingAction";
import CalCalendar from "@/components/cal";
import CourseCard from "@/components/courseCard/courseCard";
import ShareButton from "@/components/shareButton";
import Testimonial from "@/components/testimonial";
import { sfProRounded } from "@/fonts/sfProRounded";

const Page = () => (
  <main
    className={`${sfProRounded.className} bg-white text-lg/[1.7] text-ink`}
  >
    <section
      aria-label="Hero"
      className="relative overflow-hidden bg-black text-white"
    >
      <Image
        src={heroVisual}
        alt="Deux polaroids de l'atelier, des élèves peignent à leur chevalet"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[84%_center] md:object-[93%_center] lg:object-right"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/70" />
      <div className="relative flex min-h-svh flex-col justify-end gap-12 pb-12 lg:gap-16 lg:pb-[min(6vw,86px)]">
        <div className="mb-auto grid">
          <Image
            src={genevaFlag}
            alt="Drapeau de Genève"
            className="col-start-1 row-start-1 ml-[35px] h-24 w-auto self-start justify-self-start md:ml-[min(6vw,86px)]"
          />
          <div className="col-start-1 row-start-2 mt-4 flex max-w-full flex-col items-center gap-4 self-start justify-self-center sm:row-start-1">
            <Image
              src={logo}
              alt="Alain Arlettaz, 1992"
              className="h-auto w-[286px] max-w-full invert"
            />
            <Image
              src={logoSignature}
              alt="Signature Alain Arlettaz"
              className="h-12 w-auto invert"
            />
          </div>
        </div>
        <div className="flex flex-col items-start px-[35px] md:pl-[min(6vw,86px)] lg:pr-[min(6vw,86px)]">
          <p className="text-xl/[1.2] font-medium">École de peinture</p>
          <h1 className="mt-2 text-5xl/[1.1] font-medium text-balance lg:text-[64px]/[1.1]">
            Viens faire de{" "}
            <span className="bg-linear-to-r from-[#ff00aa] to-[#ffd400] bg-clip-text text-transparent">
              superbes rencontres
            </span>{" "}
            !
          </h1>
          <p className="mt-2 text-3xl/[1.2]">
            Cours de 3H à seulement{" "}
            <s className="text-was decoration-was decoration-1">59&nbsp;CHF</s>{" "}
            <span className="text-now">30&nbsp;CHF</span> (10&nbsp;CHF/H).
          </p>
          <p className="mt-2">*jusqu'au 1er&nbsp;novembre</p>
          <Image
            src={googleRating}
            alt="5 étoiles sur Google"
            className="mt-4 h-[1.2em] w-auto text-4xl"
          />
          <BookingAction />
        </div>
        <div className="mt-auto px-[35px] md:pl-[min(6vw,86px)] lg:pr-[min(6vw,86px)]">
          <figure className="max-w-[38rem]">
            <blockquote>
              <p className="text-base/[1.45]">
                «&nbsp;Cela fait 21 ans que je suis ce cours. On apprend très
                vite et on est très vite satisfait des résultats.&nbsp;»
              </p>
            </blockquote>
            <figcaption className="mt-2 text-base/[1.45] font-medium">
              - Maria M.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-[1%] hidden w-[calc(100vh*62.55/800)] lg:block"
      >
        <div className="sticky top-0 h-screen">
          <Image
            src={filigrane}
            alt=""
            className="absolute right-0 bottom-full h-auto w-[100vh] max-w-none origin-bottom-right -rotate-90"
          />
        </div>
      </div>

      <div className="flex flex-col gap-12 px-(--gutter) pt-12 pb-20 [--gutter:max(1rem,5vw)] md:[--gutter:calc(5vw+1rem)] lg:ml-[calc(1%+100vh*62.55/800+48px)] lg:[--gutter:5vw]">
        <section className="grid min-h-screen place-items-center px-[35px] md:justify-items-start md:px-0">
          <div>
            <h2 className="text-4xl/[1.2] font-medium text-balance">
              Tu cherches…
            </h2>
            <ul className="mt-8 grid gap-5">
              <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4">
                <Image
                  src={paintbrush}
                  alt=""
                  className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                />
                <span>Un cours qui ne demande aucun prérequis artistique ?</span>
              </li>
              <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4">
                <Image
                  src={figures}
                  alt=""
                  className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                />
                <span>Une ambiance chaleureuse en petit comité ?</span>
              </li>
              <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4">
                <Image
                  src={graduationCap}
                  alt=""
                  className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                />
                <span>Un professeur renommé et pédagogue ?</span>
              </li>
            </ul>
            <p className="mt-8 text-[28px]/[1.2]">T'es au bon endroit !</p>
          </div>
        </section>

        <section className="flex min-h-svh flex-col justify-center gap-12 lg:gap-16">
          <div className="pr-[35px] lg:pr-[min(6%,86px)]">
            <h2 className="text-4xl/[1.2] font-medium text-balance">
              Ton professeur, Alain Arlettaz
            </h2>
            <p className="mt-2 text-[28px]/[1.2]">
              Diplômé des Beaux-Arts de Milan en 1983, il ouvre son école en
              1992.
            </p>
            <p className="mt-4">
              Depuis presque 40 ans, il accompagne des élèves de tous niveaux
              dans l’apprentissage de la peinture.
            </p>
            <p className="mt-4">
              Avec Alain, tu es guidé de façon rassurante, avec des repères
              concrets dès les premières minutes.
            </p>
            <p className="mt-4 text-[28px]/[1.2]">
              Créativité et ambiance de groupe conviviale :
            </p>
            <p className="mt-4">
              tout est réuni pour t'aider à progresser avec plaisir dans une
              atmosphère d’échange et de bonne humeur.
            </p>
            <Image
              src={signature}
              alt="Signature Alain Arlettaz"
              className="mt-7 h-12 w-auto lg:h-18"
            />
            <BookingAction />
          </div>
          <div className="grid gap-4 max-md:-mx-(--gutter) md:grid-cols-2">
            <Image
              src={polaroid}
              alt="Polaroid d'un cours à l'atelier, des élèves peignent à leur chevalet"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-auto w-full"
            />
            <Image
              src={portrait}
              alt="Alain Arlettaz dans son atelier"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        </section>

        <section
          aria-label="Cours unitaire"
          className="flex min-h-svh flex-col justify-center gap-12 lg:grid lg:grid-cols-2 lg:content-center lg:items-start lg:gap-16 lg:pr-[min(6%,86px)]"
        >
          <div className="pr-[35px] lg:pr-0">
            <h2 className="flex items-center gap-[0.35em] text-4xl/[1.2] font-medium text-gold">
              <Image src={sparklesGold} alt="" className="h-[0.9em] w-auto" />
              <span>NOUVEAU</span>
            </h2>
            <p className="mt-4">
              Nous te proposons le cours à l'unité à{" "}
              <span className="text-now">30&nbsp;CHF</span> (10 CHF/h seulement)
              pour que tu puisses démarrer à ton rythme ou simplement découvrir.
            </p>
            <p className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[0.5em]">
              <Image
                src={info}
                alt=""
                className="mt-[calc((1.7em-1.1em)/2)] h-[1.1em] w-auto"
              />
              <span>
                Le cours unitaire est disponible à ce prix jusqu'au 1er
                novembre.
              </span>
            </p>
            <BookingAction />
          </div>
          <div className="lg:order-first">
            <div className="w-[min(440px,100%)]">
              <CourseCard />
            </div>
          </div>
        </section>

        <section className="flex min-h-svh flex-col justify-center gap-12 lg:grid lg:grid-cols-2 lg:content-center lg:items-start lg:gap-16 lg:pr-[min(6%,86px)]">
          <div className="pr-[35px] lg:pr-0">
            <h2 className="text-4xl/[1.2] font-medium text-balance">
              Tout est prévu pour toi, dont le matériel :
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left align-top text-[0.9375rem]/[1.55] tabular-nums [&_td]:border-b [&_td]:border-rule [&_td]:py-[0.55rem] [&_td]:pr-5 [&_td]:align-top [&_td:last-child]:pr-0 [&_th]:py-[0.55rem] [&_th]:pr-5 [&_th]:align-top [&_th]:text-xl [&_th]:font-medium [&_th]:tracking-[0.04em] [&_th]:text-ink-soft [&_th:last-child]:pr-0">
                <thead>
                  <tr>
                    <th>Matériel</th>
                    <th>Prix</th>
                    <th>Pour toi</th>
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
            <h2 className="mt-8 text-4xl/[1.2] font-medium text-balance">
              En plus, tu repars avec ta première œuvre d'art !
            </h2>
            <BookingAction />
          </div>
          <div className="max-md:-mx-(--gutter) lg:order-first">
            <Image
              src={drapedFigures}
              alt="Trois figures drapées flottant entre des colonnes, au-dessus des montagnes"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        </section>

        <section
          aria-label="Processus"
          className="flex min-h-svh flex-col justify-center gap-12 lg:grid lg:grid-cols-2 lg:content-center lg:items-start lg:gap-16 lg:pr-[min(6%,86px)]"
        >
          <div className="pr-[35px] lg:pr-0">
            <h2 className="text-4xl/[1.2] font-medium text-balance">
              Il ne manque plus que toi, ta place t'attend !
            </h2>
            <ol className="mt-8 grid gap-5 lg:mt-12">
              <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4">
                <Image
                  src={calendarPlus}
                  alt=""
                  loading="eager"
                  className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                />
                <span>Inscris-toi facilement en 15 secondes</span>
              </li>
              <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4">
                <Image
                  src={banknote}
                  alt=""
                  className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                />
                <span>
                  Prévois seulement{" "}
                  <span className="text-now">30&nbsp;CHF</span> en liquide
                </span>
              </li>
              <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4">
                <Image
                  src={sparkles}
                  alt=""
                  className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                />
                <span>Viens uniquement avec ta bonne humeur</span>
              </li>
              <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4">
                <Image
                  src={partyPopper}
                  alt=""
                  className="mt-[calc((1.7em-1.5rem)/2)] h-6 w-auto"
                />
                <span>Peins et fais de superbes rencontres !</span>
              </li>
            </ol>
            <BookingAction />
          </div>
          <div className="max-md:-mx-(--gutter) lg:order-first">
            <Image
              src={framedSwans}
              alt="Tableau d'Alain Arlettaz encadré, des cygnes blancs sur le lac, la ville et les montagnes sous un ciel d'orage"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        </section>

        <section
          aria-label="Informations pratiques"
          className="flex min-h-svh flex-col justify-center pr-[35px] lg:pr-[min(6%,86px)]"
        >
          <h2 className="text-4xl/[1.2] font-medium text-balance">
            Des cours pour chacun
          </h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[0.9375rem]/[1.55] tabular-nums [&_td]:border-b [&_td]:border-rule [&_td]:py-[0.55rem] [&_td]:pr-5 [&_td]:align-top [&_td:last-child]:pr-0 min-[372px]:[&_td+td]:whitespace-nowrap [&_th]:py-[0.55rem] [&_th]:text-xl [&_th]:font-medium [&_th]:tracking-[0.04em] [&_th]:text-ink-soft [&_tbody+tbody_th]:pt-6">
              <tbody>
                <tr>
                  <th colSpan={3} scope="colgroup">
                    Adultes
                  </th>
                </tr>
                <tr>
                  <td>8 cours de 3h 1 fois par semaine pendant 2 mois</td>
                  <td>380.- Chf.</td>
                  <td>(15.80 Chf./ heure)</td>
                </tr>
                <tr>
                  <td>16 cours de 3h 2 fois par semaine pendant 2 mois</td>
                  <td>550.- Chf.</td>
                  <td>(11.45 Chf./ heure)</td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <th colSpan={3} scope="colgroup">
                    Enfants
                  </th>
                </tr>
                <tr>
                  <td>8 cours de 2h</td>
                  <td>250.- Chf.</td>
                  <td>(15.60 Chf./ heure)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[28px]/[1.2]">Rejoins-nous à la…</p>
          <p className="mt-4 leading-[2.2] text-[rgb(15_45_74/0.9)]">
            Rue de Bourgogne 25, 1203 Genève
            <br />
            Bus{" "}
            <span className="bg-blue-400 px-1.5 py-px font-bold text-white">
              6
            </span>{" "}
            et{" "}
            <span className="bg-yellow-600 py-px pr-0.5 pl-px font-bold text-white">
              19
            </span>{" "}
            : Arrêt "Guye" ou "Les Ouches"
            <br />
            Bus{" "}
            <span className="bg-green-950 py-px pr-0.5 pl-px font-bold text-white">
              10
            </span>{" "}
            : Arrêt "Guye"
          </p>
          <BookingAction />
        </section>

        <section
          aria-label="Tableau d'Alain Arlettaz"
          className="flex min-h-svh flex-col justify-center"
        >
          <div className="max-md:-mx-(--gutter)">
            <Image
              src={bluePortrait}
              alt="Portrait peint d'une femme, la main sur le front, sur fond bleu"
              sizes="(min-width: 1024px) 85vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        </section>

        <section className="flex min-h-svh flex-col justify-center px-[35px] md:pl-0 lg:pr-[min(6%,86px)]">
          <div className="md:max-w-[600px] lg:max-w-[1100px]">
            <div className="flex flex-col items-start gap-2">
              <h2 className="text-4xl/[1.2] font-medium text-balance">
                Mur des coups de cœur
              </h2>
              <Image
                src={googleRating}
                alt="5 étoiles sur Google"
                className="h-[1.2em] w-auto text-4xl"
              />
            </div>
            <div className="mt-12 lg:mt-16 lg:columns-2 lg:gap-16 [&>figure]:mb-12 [&>figure]:break-inside-avoid lg:[&>figure]:mb-16 [&>figure:last-child]:mb-0">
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
        </section>

        <section id="booking">
          <h2 className="text-4xl/[1.2] font-medium text-balance">
            Calendrier de réservation
          </h2>
          <p className="mt-2 text-[28px]/[1.2]">
            Tu as pensé à venir avec quelqu'un ?
          </p>
          <p className="mt-4 text-[28px]/[1.2]">
            Si un nom te vient en tête, partage-lui le lien !
          </p>
          <ShareButton />
          <div className="mt-6 max-md:-mx-(--gutter)">
            <CalCalendar />
          </div>
        </section>

        <section className="flex min-h-svh flex-col justify-center px-[35px] md:pl-0 lg:pr-[min(6%,86px)]">
          <div className="md:max-w-[600px] lg:max-w-[1100px]">
            <h2 className="text-4xl/[1.2] font-medium text-balance">
              Dans la presse
            </h2>
            <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:items-start lg:gap-16">
              <div>
                <Testimonial author="- Tribune de Genève, « Alain Arlettaz expose à L'Arbalète »">
                  « Des rêves colorés, des émotions fortes, un style très
                  personnel. »
                </Testimonial>
                <div className="mt-4 max-md:-mx-[calc(35px+var(--gutter))]">
                  <Image
                    src={pressArbalete}
                    alt="Article de la Tribune de Genève, « Alain Arlettaz expose à L'Arbalète », Alain Arlettaz assis sur le trottoir à côté d'un de ses tableaux"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              </div>
              <div>
                <Testimonial author="- Mireille Schnorf, La Presse, « Le délire des songes »">
                  « Le trait a du métier, l'académie n'a pas de secrets pour
                  Alain Arlettaz »
                </Testimonial>
                <div className="mt-4 max-md:-mx-[calc(35px+var(--gutter))]">
                  <Image
                    src={pressSonges}
                    alt="Article de La Presse, « Le délire des songes », avec le tableau « Vision transparente »"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              </div>
              <div>
                <Testimonial author="- Coopération, « Soirée porte ouverte »">
                  « L'animation de groupe et la pédagogie active de M. Arlettaz
                  poussent chacun à donner le meilleur de lui-même »
                </Testimonial>
                <div className="mt-4 max-md:-mx-[calc(35px+var(--gutter))]">
                  <Image
                    src={pressPorteOuverte}
                    alt="Article de Coopération, « Soirée porte ouverte », Alain Arlettaz à côté d'un buste en plâtre"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              </div>
              <div>
                <Testimonial author="- Le Nouvelliste, « Femmes de mes rêves »">
                  « Arlettaz propose dans ses œuvres un monde onirique fait de
                  symboles et de couleurs. »
                </Testimonial>
                <div className="mt-4 max-md:-mx-[calc(35px+var(--gutter))]">
                  <Image
                    src={pressFemmes}
                    alt="Article du Nouvelliste, « Femmes de mes rêves », Alain Arlettaz pinceau en main devant une toile"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              </div>
              <div className="max-md:-mx-[calc(35px+var(--gutter))]">
                <Image
                  src={pressDrawing}
                  alt="La liberté de la presse, dessin d'Alain Arlettaz"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <div>
                <Testimonial author="- Marguette Bouvier, « Alain Arlettaz, surréaliste de Martigny »">
                  « Très travailleur, il croit au précepte : “Cent fois sur le
                  métier, remettez votre ouvrage”. »
                </Testimonial>
                <div className="mt-4 max-md:-mx-[calc(35px+var(--gutter))]">
                  <Image
                    src={pressSurrealiste}
                    alt="Article de Marguette Bouvier, « Alain Arlettaz, surréaliste de Martigny », avec un tableau et un portrait du peintre"
                    sizes="(min-width: 1024px) 40vw, 100vw"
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
                <div className="mt-4 max-md:-mx-[calc(35px+var(--gutter))]">
                  <Image
                    src={pressEnseignant}
                    alt="Article de Coopération Genève, « Peintre et enseignant », Alain Arlettaz assis dans son atelier"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              </div>
              <div>
                <Testimonial author="- M.-J. Fournier, Coopération Genève, « Le défi du peintre »">
                  « Selon un programme bien structuré, il fait avancer chacun
                  selon son rythme et le pousse à se dépasser constamment. »
                </Testimonial>
                <div className="mt-4 max-md:-mx-[calc(35px+var(--gutter))]">
                  <Image
                    src={pressDefi}
                    alt="Article de Coopération Genève, « Le défi du peintre », des élèves peignent à l'atelier"
                    sizes="(min-width: 1024px) 40vw, 100vw"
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
        { text: [{ text: "59 CHF", struck: true }], color: "#ff3b30" },
        { text: "30 CHF", color: "#34c759" },
        { text: "-49 %", color: "#30d158" },
      ]}
      icon={paintbrushTile}
      gildedIcon
      upright
      background="#b3c7f5"
      sectionId="booking"
    />
  </main>
);

export default Page;
