import Image from "next/image";
import CalCalendar from "@/components/cal";
import ReviewsSection from "@/components/reviewCard";

export default function Page() {
  return (
    <main>
      <section className="relative min-h-screen overflow-hidden bg-neutral-950 text-white">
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

        <div className="relative mx-auto flex min-h-screen w-full flex-col px-6 py-6 sm:px-10 sm:py-8 lg:px-16 lg:py-10">
          <img
            src="/logo.svg"
            alt="Logo de l'école"
            className="absolute right-0 top-0 h-12 w-auto brightness-0 invert lg:h-22 m-8"
          />
          <img
            src="/ge.svg"
            alt="Drapeau genève"
            className="absolute left-0 top-0 h-14 w-auto lg:h-30 lg:ml-16"
          />

          <div className="mt-auto w-full pb-6 sm:pb-8 lg:pb-10">
            <div className="w-full">
              <p className="mb-5 uppercase font-medium text-white/80">
                Vous avez toujours rêvé de peindre, sans jamais oser franchir le
                pas ?
              </p>

              <h1 className="lg:max-w-1/2 text-2xl font-extralight tracking-tight text-white sm:text-3xl lg:text-4xl">
                C’est le moment : vivez votre premier vrai déclic en peinture,
                progressez en 3h et lancez-vous pour seulement 40 CHF.
              </h1>

              <h2 className="mt-7 max-w-[78ch] text-sm leading-relaxed text-white sm:text-base lg:text-xl">
                Débutant ou non, vous serez guidé pas à pas dans une initiation
                adaptée à votre niveau.
              </h2>

              <ul className="mt-7 max-w-[72ch] space-y-2 text-md font-light leading-relaxed text-white/80">
                <li>❈ Sans engagement sur un cycle</li>
                <li>❈ Matériel entièrement fourni</li>
                <li>❈ 3h à seulement 40 CHF</li>
                <li>❈ 8 personnes par cours</li>
              </ul>

              <div className="flex flex-row items-center gap-8 mt-12">
                <img src="/google.svg" className="h-14" />
                <p className="text-2xl text-[#b99759] translate-y-0.5">
                  École ouverte <br />{" "}
                  <span className="text-[26px]">Depuis 1992</span>
                </p>
              </div>
              <div className="mt-9 max-w-[78ch]">
                <p className="text-sm font-light leading-relaxed text-white/92 sm:text-base lg:text-[1.05rem] italic translate-y-2">
                  <span className="not-italic">❈</span> Réservez en 30 secondes
                  pour vivre cette expérience
                </p>

                <div className="mt-6">
                  <a
                    href="#reserver"
                    className="inline-flex items-center justify-center border border-[#aa8a4f] bg-[#002416] px-6 py-3 uppercase text-[12px] font-medium tracking-[0.12em] text-white transition hover:brightness-110 "
                  >
                    Je réserve mon initiation
                  </a>
                </div>

                <p className="mt-8 text-sm font-light leading-relaxed text-white/82">
                  Vous avez des questions ? Appelez l’école au{" "}
                  <a
                    href="tel:076666666"
                    className="text-white underline underline-offset-4"
                  >
                    076 666 66 66
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="professeur" className="bg-[#efefef] text-[#0f2d4a]">
        <div className="mx-auto w-full max-w-400 px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
            <div className="relative w-full lg:ml-32 lg:w-1/2 lg:self-start">
              <div className="relative aspect-9/16 w-full">
                <Image
                  src="/alain.png"
                  alt="Alain Arlettaz dans son atelier"
                  fill
                  className="object-contain object-top lg:translate-y-2"
                  style={{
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
                <a
                  href="#reserver"
                  className="inline-flex items-center justify-center border border-[#aa8a4f] bg-[#002416] px-6 py-3 uppercase text-[12px] font-medium tracking-[0.12em] text-white transition hover:brightness-110 "
                >
                  Je résèrve mon initiation
                </a>
                <p className="text-sm mt-1 font-light leading-relaxed text-[#0f2d4a]">
                  • 8 personnes maximum par cours <br /> • Sans engagement
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="deroulement" className="bg-white text-[#0f2d4a]">
        <div className="mx-auto w-full max-w-400 px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
          <h2 className="text-2xl lg:text-4xl mb-12">
            Comment se déroule votre initiation ?
          </h2>

          <div className="flex flex-col max-w-170 gap-2">
            <h3 className="text-md uppercase font-medium tracking-wider text-[#002416]">
              Venez les mains <span className="text-[#aa8a4f]">libres</span>
            </h3>

            <div className="h-px w-full bg-[#0f2d4a]/15" />

            <p className="leading-relaxed text-gray-700 mb-6">
              Tout le matériel est fourni pour commencer simplement, sans stress
              ni préparation.
            </p>

            <h3 className="text-md uppercase font-medium tracking-wider text-[#002416]">
              Même si vous <span className="text-[#aa8a4f]">débutez</span>
            </h3>

            <div className="h-px w-full bg-[#0f2d4a]/15" />

            <p className="leading-relaxed text-gray-700 mb-6">
              Vous serez accompagné pour dépasser la toile blanche et oser le
              premier geste.
            </p>

            <h3 className="text-md uppercase font-medium tracking-wider text-[#002416]">
              Peignez et progressez en{" "}
              <span className="text-[#aa8a4f]">3h</span>
            </h3>

            <div className="h-px w-full bg-[#0f2d4a]/15" />

            <p className="leading-relaxed text-gray-700 mb-6">
              Vous vivrez une vraie initiation avec suffisamment de temps pour
              sentir vos premiers progrès.
            </p>

            <h3 className="text-md uppercase font-medium tracking-wider text-[#002416]">
              Repartez avec votre première{" "}
              <span className="text-[#aa8a4f]">œuvre</span>
            </h3>

            <div className="h-px w-full bg-[#0f2d4a]/15" />

            <p className="leading-relaxed text-gray-700 mb-6">
              Vous repartirez fier de votre réalisation en une séance, avec le
              plaisir d’avoir enfin commencé.
            </p>

            <a
              href="#reserver"
              className="w-fit  inline-flex items-center justify-center border border-[#aa8a4f] bg-[#002416] px-8 py-3 uppercase text-[12px] font-medium tracking-widest text-white transition hover:brightness-110 "
            >
              Je résèrve mon initiation
            </a>
            <p className="text-sm mt-1 font-light leading-relaxed text-[#0f2d4a]">
              • 8 personnes maximum par cours <br /> • Sans engagement
            </p>
          </div>
        </div>
      </section>

      <section id="cours" className="bg-[#efefef] text-[#0f2d4a]">
        <div className="mx-auto w-full max-w-[1800px] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative aspect-[5/4] w-full overflow-hidden bg-neutral-200">
              <Image
                src="/cours-peinture.png"
                alt="Cours de peinture et dessin en atelier"
                fill
                className="object-cover object-center"
              />
            </div>

            <div className="max-w-[760px]">
              <h2 className="text-2xl font-light leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                Présentation des cours de peinture et dessin
              </h2>

              <p className="mt-6 text-base font-light leading-relaxed sm:text-lg">
                Explorez nos cours pensés pour développer vos compétences
                artistiques à votre rythme.
              </p>

              <div className="mt-8 space-y-7">
                <article>
                  <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                    Cours intuitif de peinture
                  </h3>
                  <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
                  <p className="mt-4 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                    Peignez librement pour stimuler votre créativité sans
                    contraintes techniques, en privilégiant le plaisir et la
                    détente.
                  </p>
                </article>

                <article>
                  <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                    Peinture à l&apos;huile
                  </h3>
                  <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
                  <p className="mt-4 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                    Apprenez à maîtriser le portrait, la perspective, le mélange
                    des couleurs pour développer votre style personnel avec des
                    techniques approfondies.
                  </p>
                </article>

                <article>
                  <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                    Aquarelle
                  </h3>
                  <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
                  <p className="mt-4 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                    Travaillez la transparence, les lavis et réalisez des
                    paysages ou natures mortes en utilisant les bases solides de
                    l’aquarelle.
                  </p>
                </article>

                <article>
                  <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                    Dessin
                  </h3>
                  <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
                  <p className="mt-4 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                    Étudiez la composition, les formes, la perspective et le
                    volume pour affiner votre capacité à représenter l’ombre, la
                    lumière et le portrait.
                  </p>
                </article>

                <div className="mt-6">
                  <a
                    href="#reserver"
                    className="inline-flex items-center justify-center bg-[#b99759] px-6 py-3 text-[11px] font-normal uppercase tracking-[0.12em] text-white transition hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-white/70 focus:ring-offset-2 focus:ring-offset-black/40 sm:px-7"
                  >
                    Je veux commencer la peinture
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="commencer" className="bg-white text-[#0f2d4a]">
        <div className="mx-auto w-full max-w-[1800px] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="max-w-[980px]">
            <h2 className="text-2xl font-light leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              Comment commencer ?
            </h2>
          </div>

          <div className="mt-12 flex max-w-[760px] flex-col gap-12">
            <article>
              <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                1. Réservation du cours
              </h3>
              <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
              <p className="mt-4 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                Réservez votre cours à seulement 40 CHF à l’aide du{" "}
                <a href="#reserver" className="underline text-blue-700">
                  calendrier ci-dessous
                </a>{" "}
                pour enfin commencer la peinture.
              </p>
            </article>

            <article>
              <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                2. Venue à l’atelier
              </h3>
              <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
              <p className="mt-4 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                Venez sans stress à l’atelier le jour de votre cours, car tout
                le matériel est fourni pour que vous profitiez de votre
                initiation.
              </p>
            </article>

            <article>
              <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                3. Expérience artistique
              </h3>
              <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
              <p className="mt-4 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                Vivez 3h d'expérience artistique dans une ambiance conviviale,
                rencontrez d'autre artistes et repartez avec première votre
                oeuvre.
              </p>
            </article>

            <div className="pt-2">
              <h3 className="text-sm font-medium uppercase tracking-[0.12em] leading-snug sm:text-[15px]">
                Informations pratiques
              </h3>
              <div className="mt-4 h-px w-full bg-[#0f2d4a]/15" />
              <div className="mt-4 space-y-3 text-sm font-light leading-relaxed text-[#0f2d4a]/90 sm:text-base">
                <p>Cours le mardi : 10:00 – 13:00 & 18:00 – 21:00</p>
                <p>Cours le mercredi : 10:00 – 13:00 & 18:00 – 21:00</p>
                <p>Adresse : Rue de Bourgogne 25, 1203 Genève</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="reserver" className="h-screen bg-[#efefef]">
        <CalCalendar />
      </section>
      <section id="avis" className="px-4 bg-[#00100a]">
        <ReviewsSection />
      </section>
    </main>
  );
}
