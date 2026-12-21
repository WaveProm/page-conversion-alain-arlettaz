import Image from "next/image";
import CalCalendar from "@/components/cal";
import { CallConversion } from "@/components/callConversion";
import ReviewsSection from "@/components/reviewCard";

export default function Page() {
  return (
    <main>
      <section className="relative min-h-screen h-[120vh] overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0">
          <Image
            src="/hero.png"
            alt=""
            fill
            priority
            className="object-cover object-center scale-[1.2]"
          />
          <div className="absolute inset-0 bg-black/70" />
          <img
            src="/logo.svg"
            alt="Logo de l'école"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none brightness-0 invert mix-blend-overlay opacity-50"
          />
        </div>

        <div className="translate-y-24 relative mx-auto flex min-h-screen w-full flex-col px-6 py-6 sm:px-10 sm:py-8 lg:px-16 lg:py-10">
          <img
            src="/logo.svg"
            alt="Logo de l'école"
            className="absolute right-0 top-0 h-12 w-auto brightness-0 invert lg:h-22 m-8 -translate-y-24"
          />
          <img
            src="/ge.svg"
            alt="Drapeau genève"
            className="absolute left-0 top-0 h-14 w-auto lg:h-22 lg:ml-16 -translate-y-24"
          />

          <div className="mt-auto w-full pb-6 sm:pb-8 lg:pb-10">
            <div className="w-full">
              <p className="mb-5 uppercase font-medium text-white/80">
                Vous avez toujours rêvé de peindre, sans jamais oser franchir le
                pas ?
              </p>

              <h1 className="lg:max-w-1/2 text-2xl font-extralight tracking-tight text-white sm:text-3xl lg:text-4xl">
                Vivez votre premier vrai déclic en peinture, progressez en 3h et
                lancez-vous pour seulement 40 CHF.
              </h1>

              <h2 className="mt-4 max-w-[78ch] text-sm leading-relaxed text-white sm:text-base lg:text-xl">
                Débutant ou non, vous serez guidé pas à pas dans une initiation
                adaptée à votre niveau.
              </h2>

              <ul className="mt-7 max-w-[72ch] space-y-2 text-md font-light leading-relaxed text-white/80">
                <li>❈ Matériel entièrement fourni</li>
                <li>❈ 3h à seulement 40 CHF</li>
                <li>❈ 8 personnes par cours</li>
                <li>❈ Sans engagement</li>
              </ul>

              <div className="flex flex-row items-center gap-6 mt-8">
                <img src="/google.svg" className="h-14" />
                <p className="text-2xl text-[#b99759] translate-y-0.5">
                  École ouverte <br />{" "}
                  <span className="text-[26px]">Depuis 1992</span>
                </p>
              </div>
              <div className="mt-8 max-w-[78ch]">
                <p className="text-sm font-light leading-relaxed text-white/92 sm:text-base lg:text-[1.05rem] italic translate-y-2">
                  <span className="not-italic">❈</span> Réservez en 30 secondes
                  pour vivre cette expérience
                </p>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2 md:gap-10">
                    <a
                      href="#reserver"
                      className="inline-flex items-center justify-center border border-gold bg-[#002416] px-6 py-3 uppercase text-[12px] font-medium tracking-[0.12em] text-white transition hover:brightness-110 "
                    >
                      Je réserve mon initiation
                    </a>
                    <a
                      href="tel:0797410206"
                      className="inline-flex items-center justify-center border border-gold bg-transparent px-6 py-3 uppercase text-[12px] font-medium tracking-[0.12em] text-white transition hover:brightness-110 "
                    >
                      079 741 02 06
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cours" className="bg-[#efefef] text-[#0f2d4a]">
        <div className="mx-auto w-full max-w-[1800px] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
            <div className="relative w-full lg:ml-32 lg:w-1/2 lg:self-start">
              <div className="relative aspect-9/16 w-full">
                <Image
                  src="/alain.png"
                  alt="Alain Arlettaz dans son atelier"
                  fill
                  className="object-contain object-top lg:translate-y-2"
                  style={{
                    WebkitFilter:
                      "saturate(1.25) drop-shadow(6px 10px 10px rgba(0, 0, 0, 0.25)) drop-shadow(6px 10px 10px rgba(50, 50, 93, 0.35))",
                    filter:
                      "saturate(1.25) drop-shadow(6px 10px 10px rgba(0, 0, 0, 0.25)) drop-shadow(6px 10px 10px rgba(50, 50, 93, 0.35))",
                  }}
                />
              </div>
            </div>

            <div className="max-w-180 lg:self-start">
              <h2 className="text-2xl font-light leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                Votre professeur,{" "}
                <span className="text-[#b99759]">Alain Arlettaz</span>
              </h2>

              <p className="mt-6 text-base font-light leading-relaxed sm:text-lg">
                <span className="italic text-gray-500">
                  Diplômé des Beaux-Arts de Milan en 1983, il ouvre son
                  atelier-école à Genève en 1992.
                </span>
                <br />
                <br />
                Depuis presque 40 ans, il accompagne des élèves de tous niveaux
                dans l’apprentissage de la peinture.
                <br />
                <br />
                <span className="italic text-gray-500">
                  « Quand on commence la peinture, le plus difficile est souvent
                  la toile blanche et le premier geste »
                </span>
                <br />
                <br />
                Avec Alain, vous êtes guidé de façon rassurante, avec des
                repères concrets dès les premières minutes.
                <br />
                <br />
                Techniques, outils, créativité et ambiance de groupe conviviale
                :
                <br />
                <br />
                tout est réuni pour vous aider à progresser avec plaisir dans
                une atmosphère d’échange et de bonne humeur.
              </p>

              <div className="mt-7 flex justify-start">
                <img
                  src="/logo.svg"
                  alt="Signature Alain Arlettaz"
                  className="w-auto h-12 lg:h-18"
                />
              </div>

              <div className="mt-7">
                <div className="flex flex-wrap gap-2 md:gap-10">
                  <a
                    href="#reserver"
                    className="inline-flex items-center justify-center border border-gold bg-[#002416] px-6 py-3 uppercase text-[12px] font-medium tracking-[0.12em] text-white transition hover:brightness-110 "
                  >
                    Je résèrve mon initiation
                  </a>
                  <a
                    href="tel:0797410206"
                    className="inline-flex items-center justify-center border border-gold bg-transparent px-6 py-3 uppercase text-[12px] font-medium tracking-[0.12em] text-[#002416] transition hover:brightness-110 "
                  >
                    079 741 02 06
                  </a>
                </div>
                <p className="text-sm mt-1 font-light leading-relaxed text-[#0f2d4a]">
                  • 8 personnes maximum par cours <br /> • Sans engagement
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cours" className="bg-white text-[#0f2d4a]">
        <div className="mx-auto w-full max-w-[1800px] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
            <div className="relative w-full lg:ml-32 lg:w-114 lg:self-start">
              <img
                src="/3.jpg"
                alt="Alain Arlettaz dans son atelier"
                className="h-auto w-full object-contain lg:translate-y-2"
                style={{
                  WebkitFilter:
                    "saturate(1.25) drop-shadow(6px 10px 10px rgba(0, 0, 0, 0.25)) drop-shadow(6px 10px 10px rgba(50, 50, 93, 0.35))",
                  filter:
                    "saturate(1.25) drop-shadow(6px 10px 10px rgba(0, 0, 0, 0.25)) drop-shadow(6px 10px 10px rgba(50, 50, 93, 0.35))",
                }}
              />
            </div>

            <div>
              <h2 className="text-2xl lg:text-4xl mb-12">
                Comment se déroule votre initiation ?
              </h2>

              <div className="flex flex-col max-w-170 gap-2">
                <h3 className="text-md uppercase font-medium tracking-wider text-[#002416]">
                  Venez les mains <span className="text-gold">libres</span>
                </h3>

                <div className="h-px w-full bg-[#0f2d4a]/15" />

                <p className="leading-relaxed text-gray-700 mb-6">
                  Tout le matériel est fourni pour commencer simplement, sans
                  stress ni préparation.
                </p>

                <h3 className="text-md uppercase font-medium tracking-wider text-[#002416]">
                  Même si vous <span className="text-gold">débutez</span>
                </h3>

                <div className="h-px w-full bg-[#0f2d4a]/15" />

                <p className="leading-relaxed text-gray-700 mb-6">
                  Vous serez accompagné pour dépasser la toile blanche et oser
                  le premier coup de pinceau.
                </p>

                <h3 className="text-md uppercase font-medium tracking-wider text-[#002416]">
                  Peignez et progressez en{" "}
                  <span className="text-gold">3h</span>
                </h3>

                <div className="h-px w-full bg-[#0f2d4a]/15" />

                <p className="leading-relaxed text-gray-700 mb-6">
                  Vous vivrez une vraie initiation avec suffisamment de temps
                  pour sentir vos premiers progrès.
                </p>

                <h3 className="text-md uppercase font-medium tracking-wider text-[#002416]">
                  Repartez avec votre première{" "}
                  <span className="text-gold">œuvre</span>
                </h3>

                <div className="h-px w-full bg-[#0f2d4a]/15" />

                <p className="leading-relaxed text-gray-700 mb-6">
                  Vous repartirez fier de votre réalisation en une séance, avec
                  le plaisir d’avoir enfin commencé.
                </p>

                <div className="flex flex-wrap gap-2 md:gap-10">
                  <a
                    href="#reserver"
                    className="w-fit inline-flex items-center justify-center border border-gold bg-[#002416] px-8 py-3 uppercase text-[12px] font-medium tracking-widest text-white transition hover:brightness-110"
                  >
                    Je résèrve mon initiation
                  </a>
                  <a
                    href="tel:0797410206"
                    className="w-fit inline-flex items-center justify-center border border-gold bg-transparent px-8 py-3 uppercase text-[12px] font-medium tracking-widest text-[#002416] transition hover:brightness-110"
                  >
                    079 741 02 06
                  </a>
                </div>
                <p className="text-sm mt-1 font-light leading-relaxed text-[#0f2d4a]">
                  • 8 personnes maximum par cours <br /> • Sans engagement
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cours" className="bg-[#efefef] text-[#0f2d4a]">
        <div className="mx-auto w-full max-w-[1800px] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
            <div className="relative aspect-4/5 lg:w-2/3 lg:ml-32">
              <img
                src="/9.jpg"
                alt="Cours de peinture et dessin en atelier"
                className="object-contain"
                style={{
                  WebkitFilter:
                    "saturate(1.25) drop-shadow(6px 10px 10px rgba(0, 0, 0, 0.25)) drop-shadow(6px 10px 10px rgba(50, 50, 93, 0.35))",
                  filter:
                    "saturate(1.25) drop-shadow(6px 10px 10px rgba(0, 0, 0, 0.25)) drop-shadow(6px 10px 10px rgba(50, 50, 93, 0.35))",
                }}
              />
            </div>

            <div className="max-w-190">
              <h2 className="text-2xl font-light leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                Qu'allez-vous découvrir ?
              </h2>

              <p className="mt-6 text-base font-light leading-relaxed">
                Vous n’avez pas besoin de savoir dès maintenant quelle technique
                vous convient le mieux.
              </p>
              <p className="mt-6 text-base font-light leading-relaxed">
                L’initiation existe justement pour vous orienter vers la
                peinture qui vous correspond :
              </p>

              <ul className="mt-6 max-w-[72ch] space-y-2 text-base font-light leading-relaxed text-gray-700">
                <li>
                  ❈ La peinture à l’huile pour explorer une technique riche
                </li>
                <li>❈ La peinture intuitive pour exprimer votre créativité</li>
                <li>❈ L'aquarelle pour une approche fluide et subtile</li>
              </ul>

              <div className="mt-6">
                <div className="flex flex-wrap gap-2 md:gap-10">
                  <a
                    href="#reserver"
                    className="inline-flex items-center justify-center border border-gold bg-[#002416] px-6 py-3 uppercase text-[12px] font-medium tracking-[0.12em] text-white transition hover:brightness-110 "
                  >
                    Je résèrve mon initiation
                  </a>
                  <a
                    href="tel:0797410206"
                    className="inline-flex items-center justify-center border border-gold bg-transparent px-6 py-3 uppercase text-[12px] font-medium tracking-[0.12em] text-[#002416] transition hover:brightness-110 "
                  >
                    079 741 02 06
                  </a>
                </div>
                <p className="text-sm mt-1 font-light leading-relaxed text-[#0f2d4a]">
                  • 8 personnes maximum par cours <br /> • Sans engagement
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="commencer" className="bg-white text-[#0f2d4a] lg:ml-32">
        <div className="mx-auto w-full max-w-[1800px] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="max-w-245">
            <h2 className="text-2xl font-light leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              Comment commencer ?
            </h2>
          </div>

          <div className="mt-12 flex max-w-190 flex-col gap-12">
            <article>
              <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                1. Réservez votre créneau
              </h3>
              <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
              <p className="mt-4 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                Choisissez simplement votre horaire à l’aide du{" "}
                <a href="#reserver" className="underline text-blue-700">
                  calendrier ci-dessous
                </a>
                .
              </p>
            </article>

            <article>
              <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                2. Venez sereinement à l’atelier
              </h3>
              <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
              <p className="mt-4 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                Tout le matériel est fourni et vous êtes accueilli pour
                commencer dans les meilleures conditions.
              </p>
            </article>

            <article>
              <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                3. Vivez votre initiation
              </h3>
              <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
              <p className="mt-4 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                Pendant 3h, pratiquez dans une ambiance chaleureuse, ressentez
                vos premiers progrès et repartez avec votre œuvre.
              </p>
            </article>

            <div className="mt-6">
              <div className="flex flex-wrap gap-2 md:gap-10">
                <a
                  href="#reserver"
                  className="inline-flex items-center justify-center border border-gold bg-[#002416] px-6 py-3 uppercase text-[12px] font-medium tracking-[0.12em] text-white transition hover:brightness-110 "
                >
                  Je résèrve mon initiation
                </a>
                <a
                  href="tel:0797410206"
                  className="inline-flex items-center justify-center border border-gold bg-transparent px-6 py-3 uppercase text-[12px] font-medium tracking-[0.12em] text-[#002416] transition hover:brightness-110 "
                >
                  079 741 02 06
                </a>
              </div>
              <p className="text-sm mt-1 font-light leading-relaxed text-[#0f2d4a]">
                • 8 personnes maximum par cours <br /> • Sans engagement
              </p>
            </div>

            <div className="pt-2">
              <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                Informations pratiques
              </h3>
              <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
              <div className="mt-4 space-y-3 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                <p>Cours le mardi : 10:00 – 13:00 & 18:00 – 21:00</p>
                <p>Cours le mercredi : 10:00 – 13:00 & 18:00 – 21:00</p>
                <p>Adresse : Rue de Bourgogne 25, 1203 Genève</p>
                <p>
                  Accès : <br></br>Bus{" "}
                  <span className="bg-blue-400 text-white p-px pr-1.5 pl-1.5 font-bold">
                    6
                  </span>{" "}
                  et{" "}
                  <span className="bg-yellow-600 text-white p-px pr-0.5 font-bold">
                    19
                  </span>{" "}
                  : Arrêt "Guye" ou "Les Ouches"
                  <br></br> Bus{" "}
                  <span className="bg-green-950 text-white p-px pr-0.5 font-bold">
                    10
                  </span>{" "}
                  : Arrêt "Guye"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="reserver" className="h-screen bg-[#efefef]">
        <CalCalendar />
      </section>
      <section id="avis" className="px-6 bg-[#00100a]">
        <h2 className="pt-12 text-left md:text-center text-2xl font-light leading-tight tracking-tight sm:text-3xl lg:text-4xl text-white">
          Ce qu'en disent nos élèves
        </h2>
        <div className="h-px bg-white/20 lg:mx-94 my-4 " />
        <ReviewsSection />
      </section>

      <section id="tableaux" className="bg-[#00100a] px-6 pt-12">
        <h2 className="pt-12 text-left md:text-center text-2xl font-light leading-tight tracking-tight sm:text-3xl lg:text-4xl text-white">
          Quelque tableaux d'Alain Arlettaz
        </h2>
        <div className="h-px bg-white/20 lg:mx-94 mt-4 " />

        <div className="mx-auto w-full max-w-400 py-14 lg:px-16 lg:py-20">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[400px_400px] lg:justify-center lg:gap-4">
            <div className="space-y-6 lg:space-y-10">
              <img
                src="/3.jpg"
                alt="Tableau 3"
                loading="lazy"
                className="block w-full md:max-w-100 h-auto"
                style={{ filter: "saturate(1.2) brightness(1.1)" }}
              />

              <img
                src="/1.jpg"
                alt="Tableau 1"
                loading="lazy"
                className="block w-full md:max-w-100 h-auto"
                style={{ filter: "saturate(1.2) brightness(1.1)" }}
              />

              <img
                src="/5.jpg"
                alt="Tableau 5"
                loading="lazy"
                className="block w-full md:max-w-100 h-auto"
                style={{ filter: "saturate(1.2) brightness(1.1)" }}
              />

              <img
                src="/7.jpg"
                alt="Tableau 7"
                loading="lazy"
                className="block w-full md:max-w-100 h-auto"
                style={{ filter: "saturate(1.2) brightness(1.1)" }}
              />

              <img
                src="/9.jpg"
                alt="Tableau 9"
                loading="lazy"
                className="block w-full md:max-w-100 h-auto"
                style={{ filter: "saturate(1.2) brightness(1.1)" }}
              />
            </div>

            <div className="space-y-6 lg:space-y-10 lg:pt-16">
              <img
                src="/2.jpg"
                alt="Tableau 2"
                loading="lazy"
                className="block w-full md:max-w-100 h-auto"
                style={{ filter: "saturate(1.2) brightness(1.1)" }}
              />
              <img
                src="/4.jpg"
                alt="Tableau 4"
                loading="lazy"
                className="block w-full md:max-w-100 h-auto"
                style={{ filter: "saturate(1.2) brightness(1.1)" }}
              />
              <img
                src="/6.jpg"
                alt="Tableau 6"
                loading="lazy"
                className="block w-full md:max-w-100 h-auto"
                style={{ filter: "saturate(1.2) brightness(1.1)" }}
              />
              <img
                src="/8.jpg"
                alt="Tableau 8"
                loading="lazy"
                className="block w-full md:max-w-100 h-auto"
                style={{ filter: "saturate(1.2) brightness(1.1)" }}
              />
              <img
                src="/10.jpg"
                alt="Tableau 10"
                loading="lazy"
                className="block w-full md:max-w-100 h-auto"
                style={{ filter: "saturate(1.2) brightness(1.1)" }}
              />
            </div>
          </div>
        </div>
      </section>
      <CallConversion />
    </main>
  );
}
