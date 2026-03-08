export const metadata = {
  title: "Mentions légales & Politique de confidentialité",
  robots: {
    index: false,
    follow: true,
  },
};

const informationsARemplirMlpc = {
  agence: {
    nomAgence: "WaveProm",
    emailAgence: "info@waveprom.com",
  },

  client: {
    nomEntrepriseCliente: "À compléter",
    formeJuridiqueEntrepriseCliente: "À compléter",
    adresseSiegeEntrepriseCliente: "À compléter",
    emailContactEntrepriseCliente: "À compléter",
    telephoneEntrepriseCliente: "À compléter",
    numerosLegauxEntrepriseCliente:
      "À compléter (IDE / RC / TVA si applicable)",
    nomResponsablePublication: "À compléter",
    urlPageConversion: "https://www.exemple.com",
  },

  hebergeur: {
    nomHebergeur: "À compléter",
    adresseHebergeur: "À compléter",
    contactHebergeur: "À compléter",
    paysOuZonesHebergement: "À compléter",
  },

  confidentialite: {
    lienGestionCookiesEtConsentement: "#",
    contactPrincipalDemandesConfidentialite:
      "À compléter (ex: privacy@client.com)",
    contactCopieAgencePourSuiviInterne: "info@waveprom.com",
  },

  juridique: {
    dateMiseAJourDocument: "05/03/2026",
    versionDocument: "1.0",
    droitApplicableEtForSiHorsSuisse: "À compléter si non CH",
    utiliserOptionDroitSuisseParDefaut: true,
    pageCibleAussiUnionEuropeenneOuRoyaumeUni: true,
  },

  dureesConservation: {
    dureeConservationPreuvesConsentement: "12 mois",
    dureeConservationDonneesFormulairesEtLeads:
      "24 mois après le dernier contact",
    dureeConservationDonneesPriseDeRendezVousCalCom:
      "24 mois après le dernier contact",
    dureeConservationLogsTechniquesEtSecurite: "6 mois",
    noteComplementaireAnalyticsEtMarketing:
      "Selon les paramètres de rétention configurés dans les outils et les besoins de reporting",
  },

  stackStandardUtilisee: {
    utiliseGtm: true,
    utiliseGa4: true,
    utiliseGoogleAds: true,
    utiliseFormulaires: true,
    utiliseCalCom: true,
    utiliseConsentModeGoogleV2: true,
    utiliseBanniereConsentementCmp: true,
    nomSolutionConsentementCmp:
      "À compléter (ex: Axeptio / Cookiebot / Complianz / etc.)",
  },
};

function LigneInfo({ label, value, href }) {
  if (href) {
    return (
      <p className="mb-1">
        <span className="font-medium text-[#424245]">{label} :</span>{" "}
        <a
          href={href}
          className="underline underline-offset-2 hover:text-[#1d1d1f]"
        >
          {value}
        </a>
      </p>
    );
  }

  return (
    <p className="mb-1">
      <span className="font-medium text-[#424245]">{label} :</span> {value}
    </p>
  );
}

function TitreSection({ children, id }) {
  return (
    <h2
      id={id}
      className="mt-8 mb-3 text-[13px] font-semibold tracking-tight text-[#1d1d1f]"
    >
      {children}
    </h2>
  );
}

function TitreSousSection({ children }) {
  return (
    <h3 className="mt-4 mb-2 text-[12px] font-semibold text-[#1d1d1f]">
      {children}
    </h3>
  );
}

export default function PageMentionsLegalesEtConfidentialite() {
  const data = informationsARemplirMlpc;

  const droitApplicable = data.juridique.utiliserOptionDroitSuisseParDefaut
    ? `Droit suisse, for au siège de ${data.client.nomEntrepriseCliente}, sous réserve de dispositions impératives contraires.`
    : data.juridique.droitApplicableEtForSiHorsSuisse;

  return (
    <main className="min-h-screen bg-[#f5f5f7] px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-5xl text-[12px] leading-[1.45] text-[#6e6e73]">
        <header className="mb-8">
          <h1 className="mb-3 text-[14px] font-semibold tracking-tight text-[#1d1d1f]">
            Mentions légales et politique de confidentialité
          </h1>

          <p className="mb-4">
            Document unique applicable à la page de conversion exploitée à l’URL
            indiquée ci-dessous. Les informations client et hébergeur sont
            centralisées dans l’en-tête et le footer pour faciliter les
            remplacements rapides.
          </p>

          <div className="border-b border-[#d2d2d7] pb-5">
            <TitreSousSection>
              En-tête — Informations à compléter
            </TitreSousSection>

            <LigneInfo
              label="Nom de l’entreprise cliente (éditeur de l’offre)"
              value={data.client.nomEntrepriseCliente}
            />
            <LigneInfo
              label="Forme juridique"
              value={data.client.formeJuridiqueEntrepriseCliente}
            />
            <LigneInfo
              label="Adresse du siège"
              value={data.client.adresseSiegeEntrepriseCliente}
            />
            <LigneInfo
              label="E-mail de contact"
              value={data.client.emailContactEntrepriseCliente}
            />
            <LigneInfo
              label="Téléphone"
              value={data.client.telephoneEntrepriseCliente}
            />
            <LigneInfo
              label="N° IDE / RC / TVA"
              value={data.client.numerosLegauxEntrepriseCliente}
            />
            <LigneInfo
              label="Responsable de publication"
              value={data.client.nomResponsablePublication}
            />
            <LigneInfo
              label="URL de la page de conversion"
              value={data.client.urlPageConversion}
              href={data.client.urlPageConversion}
            />

            <div className="mt-3" />

            <LigneInfo label="Hébergeur" value={data.hebergeur.nomHebergeur} />
            <LigneInfo
              label="Adresse hébergeur"
              value={data.hebergeur.adresseHebergeur}
            />
            <LigneInfo
              label="Contact hébergeur"
              value={data.hebergeur.contactHebergeur}
            />
            <LigneInfo
              label="Pays / zones d’hébergement"
              value={data.hebergeur.paysOuZonesHebergement}
            />

            <div className="mt-3" />

            <LigneInfo
              label="Agence technique / tracking"
              value={data.agence.nomAgence}
            />
            <LigneInfo label="E-mail agence" value={data.agence.emailAgence} />
            <LigneInfo
              label="Contact principal confidentialité"
              value={
                data.confidentialite.contactPrincipalDemandesConfidentialite
              }
            />
            <LigneInfo
              label="Lien gestion cookies / consentement"
              value={data.confidentialite.lienGestionCookiesEtConsentement}
              href={data.confidentialite.lienGestionCookiesEtConsentement}
            />
            <LigneInfo
              label="Date de mise à jour"
              value={data.juridique.dateMiseAJourDocument}
            />
            <LigneInfo label="Version" value={data.juridique.versionDocument} />
          </div>
        </header>

        <section>
          <TitreSection id="mentions-legales">1) Mentions légales</TitreSection>

          <TitreSousSection>1.1 Objet du document</TitreSousSection>
          <p className="mb-2">
            Le présent document regroupe les mentions légales et la politique de
            confidentialité applicables à la page de conversion visée en
            en-tête. Il est conçu pour un usage opérationnel sur landing page
            marketing avec stack Google et outils de conversion.
          </p>
          <p className="mb-2">
            Les informations d’identification de l’entreprise cliente, de
            l’hébergeur et les coordonnées officielles sont volontairement
            centralisées dans l’en-tête et le footer afin de simplifier la
            maintenance et le remplacement rapide d’un client à l’autre.
          </p>

          <TitreSousSection>1.2 Éditeur de l’offre (client)</TitreSousSection>
          <p className="mb-2">
            L’entreprise cliente identifiée dans l’en-tête est l’éditeur de
            l’offre commerciale présentée sur la page et responsable, notamment,
            des contenus métier et commerciaux publiés (textes, promesses,
            visuels, offres), de l’exactitude des informations relatives à ses
            produits ou services, ainsi que du traitement commercial des
            demandes reçues (leads, appels, rendez-vous, devis, suivi
            prospects/clients).
          </p>

          <TitreSousSection>
            1.3 Exploitation technique de la page et tracking (agence)
          </TitreSousSection>
          <p className="mb-2">
            La conception, l’exploitation technique de la page, l’intégration
            des outils de mesure et de marketing, ainsi que le paramétrage du
            tracking (notamment GTM, GA4, Google Ads, formulaires et
            intégrations de prise de rendez-vous) sont opérés par{" "}
            {data.agence.nomAgence}, sauf stipulation contractuelle contraire.
          </p>
          <p className="mb-2">
            Dans ce cadre, l’agence assure la partie technique, tracking, mesure
            et campagnes, tandis que l’entreprise cliente assure la partie
            commerciale, métier et relation prospects-clients.
          </p>
          <p className="mb-2">
            Selon les cas et les instructions contractuelles,{" "}
            {data.agence.nomAgence} peut intervenir en qualité de responsable de
            traitement pour certains traitements techniques/marketing qu’elle
            détermine, en qualité de sous-traitant lorsqu’elle agit uniquement
            sur instructions documentées du client, ou en co-responsabilité sur
            certaines opérations (qualification à préciser contractuellement si
            nécessaire).
          </p>

          <TitreSousSection>1.4 Propriété intellectuelle</TitreSousSection>
          <p className="mb-2">
            Sauf mention contraire, les contenus présents sur la page (textes,
            images, logos, éléments graphiques, structure) sont protégés par les
            droits de propriété intellectuelle et demeurent la propriété de
            leurs titulaires respectifs. Toute reproduction, représentation,
            adaptation ou exploitation, totale ou partielle, sans autorisation
            préalable écrite, est interdite, sauf usage légalement autorisé.
          </p>

          <TitreSousSection>
            1.5 Disponibilité et limitation de responsabilité
          </TitreSousSection>
          <p className="mb-2">
            La page est fournie en l’état. Des interruptions, maintenances,
            erreurs techniques ou indisponibilités temporaires peuvent survenir.
            Dans les limites autorisées par le droit applicable, l’entreprise
            cliente et/ou l’agence ne garantissent pas une disponibilité
            ininterrompue de la page et ne sauraient être tenues responsables
            des dommages indirects, pertes de données, pertes d’exploitation ou
            pertes d’opportunité résultant de l’utilisation du site.
          </p>
          <p className="mb-2">
            Les contenus et services de sites tiers accessibles par lien externe
            relèvent de la seule responsabilité de leurs éditeurs.
          </p>

          <TitreSousSection>1.6 Liens externes</TitreSousSection>
          <p className="mb-2">
            La page peut contenir des liens vers des sites ou services tiers.
            L’ouverture de ces liens se fait sous la seule responsabilité de
            l’utilisateur. Les politiques de confidentialité et conditions
            d’utilisation de ces tiers s’appliquent à leurs propres traitements.
          </p>

          <TitreSousSection>1.7 Droit applicable et for</TitreSousSection>
          <p className="mb-2">{droitApplicable}</p>
        </section>

        <section>
          <TitreSection id="politique-confidentialite">
            2) Politique de confidentialité
          </TitreSection>

          <TitreSousSection>2.1 Objet et portée</TitreSousSection>
          <p className="mb-2">
            La présente politique décrit la manière dont des données
            personnelles peuvent être collectées et traitées dans le cadre de
            l’utilisation de la page de conversion indiquée en en-tête,
            notamment via la navigation sur la page, les outils de mesure et
            marketing, les formulaires, la prise de rendez-vous, et les échanges
            ultérieurs avec l’entreprise cliente.
          </p>

          <TitreSousSection>
            2.2 Répartition des rôles (important)
          </TitreSousSection>
          <p className="mb-2">
            <span className="font-medium text-[#424245]">
              a) Traitements relevant principalement de l’entreprise cliente :
            </span>{" "}
            réception et qualification des leads, prise de contact commerciale,
            envoi d’offres/devis, relation client/prospect, exécution des
            prestations vendues.
          </p>
          <p className="mb-2">
            <span className="font-medium text-[#424245]">
              b) Traitements relevant principalement de l’agence (
              {data.agence.nomAgence}) :
            </span>{" "}
            exploitation technique de la landing page, implémentation et
            maintenance des tags/scripts, paramétrage de la mesure d’audience et
            du suivi marketing, gestion technique du consentement,
            activation/optimisation des outils publicitaires et de conversion
            selon le mandat.
          </p>
          <p className="mb-2">
            <span className="font-medium text-[#424245]">
              c) Sous-traitance / co-responsabilité :
            </span>{" "}
            la qualification exacte dépend du contrat, des comptes utilisés
            (client/agence) et du niveau d’instruction du client. En cas de
            contradiction entre le présent document et un contrat de traitement
            de données signé, le contrat prévaut pour la qualification des
            rôles.
          </p>

          <TitreSousSection>
            2.3 Catégories de données traitées
          </TitreSousSection>
          <ol className="mb-2 list-decimal space-y-2 pl-5">
            <li>
              <span className="font-medium text-[#424245]">
                Données de navigation et techniques :
              </span>{" "}
              adresse IP (ou informations réseau/connexion), identifiants
              techniques, journaux (logs), type d’appareil, système, navigateur,
              pages vues, événements de navigation, horodatages, source de
              trafic/campagne/clic publicitaire (si applicable), informations
              liées au consentement (statut, préférences, horodatage, preuve du
              consentement).
            </li>
            <li>
              <span className="font-medium text-[#424245]">
                Données communiquées via formulaires :
              </span>{" "}
              nom, prénom, e-mail, téléphone, entreprise, message/besoin
              exprimé, et toute autre information fournie volontairement dans
              les champs du formulaire.
            </li>
            <li>
              <span className="font-medium text-[#424245]">
                Données de prise de rendez-vous (Cal.com) :
              </span>{" "}
              informations nécessaires à la réservation d’un créneau (identité,
              coordonnées, disponibilités), objet du rendez-vous, informations
              communiquées avant le rendez-vous, métadonnées de réservation
              (date/heure, statut, annulation/replanification).
            </li>
            <li>
              <span className="font-medium text-[#424245]">
                Données de suivi commercial (côté client) :
              </span>{" "}
              historique de contact, qualification commerciale du lead, statut
              de suivi, notes de traitement internes dans la mesure autorisée
              par la loi.
            </li>
          </ol>

          <TitreSousSection>2.4 Finalités du traitement</TitreSousSection>
          <ol className="mb-2 list-decimal space-y-1 pl-5">
            <li>Afficher, sécuriser et maintenir la page de conversion.</li>
            <li>Mesurer l’audience et les performances (analytics).</li>
            <li>
              Attribuer les conversions et optimiser les campagnes
              marketing/publicitaires.
            </li>
            <li>Gérer le consentement cookies/traceurs.</li>
            <li>Traiter les demandes transmises via formulaires.</li>
            <li>Organiser des rendez-vous via Cal.com.</li>
            <li>
              Assurer le suivi commercial des demandes par l’entreprise cliente.
            </li>
            <li>
              Prévenir les abus, fraudes, erreurs techniques et incidents de
              sécurité.
            </li>
            <li>
              Respecter les obligations légales et documentaires, y compris la
              preuve du consentement lorsque requise.
            </li>
          </ol>

          <TitreSousSection>
            2.5 Bases de traitement (LPD / conformité applicable)
          </TitreSousSection>
          <p className="mb-2">
            Dans le cadre de la LPD suisse (nLPD), les traitements sont
            effectués de manière proportionnée, transparente et pour des
            finalités déterminées. Selon la nature du traitement, ils peuvent
            reposer notamment sur l’exécution de mesures précontractuelles et/ou
            d’une relation contractuelle, l’intérêt privé prépondérant (par
            exemple sécurité, fonctionnement, amélioration du service), et le
            consentement de la personne concernée lorsque requis.
          </p>
          {data.juridique.pageCibleAussiUnionEuropeenneOuRoyaumeUni && (
            <p className="mb-2">
              Si la page cible également des personnes situées dans l’Espace
              économique européen et/ou au Royaume-Uni, des exigences
              complémentaires (par exemple RGPD / UK GDPR et règles ePrivacy
              applicables) peuvent s’appliquer et ce document doit être complété
              en conséquence.
            </p>
          )}

          <TitreSousSection>
            2.6 Outils utilisés et traitements associés (stack standard)
          </TitreSousSection>
          <ol className="mb-2 list-decimal space-y-2 pl-5">
            {data.stackStandardUtilisee.utiliseGtm && (
              <li>
                <span className="font-medium text-[#424245]">
                  Google Tag Manager (GTM) :
                </span>{" "}
                utilisé pour déployer et gérer des balises/scripts sur la page,
                et orchestrer techniquement le déclenchement des tags selon les
                règles de consentement et de configuration.
              </li>
            )}
            {data.stackStandardUtilisee.utiliseGa4 && (
              <li>
                <span className="font-medium text-[#424245]">
                  Google Analytics 4 (GA4) :
                </span>{" "}
                utilisé pour la mesure d’audience, l’analyse de navigation, la
                mesure d’événements et l’évaluation de performance de la page.
                Selon le paramétrage du mandat, certaines fonctionnalités
                publicitaires et liaisons avec des produits Google peuvent être
                activées.
              </li>
            )}
            {data.stackStandardUtilisee.utiliseGoogleAds && (
              <li>
                <span className="font-medium text-[#424245]">Google Ads :</span>{" "}
                peut être utilisé pour mesurer les conversions, attribuer les
                performances publicitaires, optimiser la diffusion des
                campagnes, et effectuer du remarketing / gestion d’audiences si
                activé et autorisé selon le consentement applicable.
              </li>
            )}
            {data.stackStandardUtilisee.utiliseFormulaires && (
              <li>
                <span className="font-medium text-[#424245]">
                  Formulaires :
                </span>{" "}
                permettent la collecte directe des informations saisies
                volontairement par l’utilisateur afin de traiter une demande de
                contact, qualification, devis ou prise en charge commerciale.
              </li>
            )}
            {data.stackStandardUtilisee.utiliseCalCom && (
              <li>
                <span className="font-medium text-[#424245]">Cal.com :</span>{" "}
                peut être utilisé pour la prise de rendez-vous en ligne. Les
                données saisies dans l’outil sont traitées pour planifier et
                gérer la réservation, puis transmises aux personnes/équipes
                concernées pour assurer le rendez-vous.
              </li>
            )}
          </ol>

          <TitreSousSection>
            2.7 Cookies, traceurs et consentement (section clé — axée Google)
          </TitreSousSection>
          <p className="mb-2">
            La page peut utiliser des cookies et technologies similaires
            (traceurs, local storage, identifiants techniques) pour le
            fonctionnement essentiel de la page, la mesure d’audience, la
            publicité/mesure marketing, et la mémorisation des préférences de
            consentement.
          </p>

          <p className="mb-2">
            <span className="font-medium text-[#424245]">
              Catégories de traceurs (à adapter à la bannière) :
            </span>{" "}
            strictement nécessaires, mesure d’audience (analytics),
            marketing/publicité, et fonctionnels (si utilisés).
          </p>

          <p className="mb-2">
            <span className="font-medium text-[#424245]">
              Gestion du consentement :
            </span>{" "}
            lorsque requis, le dépôt/la lecture de traceurs non nécessaires et
            certains traitements marketing/analytics sont soumis au consentement
            préalable de l’utilisateur via une bannière / plateforme de gestion
            du consentement.
          </p>

          <p className="mb-2">
            L’utilisateur peut, à tout moment, accepter, refuser, retirer son
            consentement ou modifier ses préférences via le lien de gestion des
            cookies :{" "}
            <a
              href={data.confidentialite.lienGestionCookiesEtConsentement}
              className="underline underline-offset-2 hover:text-[#1d1d1f]"
            >
              {data.confidentialite.lienGestionCookiesEtConsentement}
            </a>
            .
          </p>

          {data.stackStandardUtilisee.utiliseConsentModeGoogleV2 && (
            <p className="mb-2">
              <span className="font-medium text-[#424245]">
                Google Consent Mode (v2) :
              </span>{" "}
              la page peut utiliser Google Consent Mode pour transmettre à
              Google l’état de consentement de l’utilisateur pour les
              traitements concernés (notamment analytics et publicité), selon le
              paramétrage mis en place via la bannière de consentement et les
              tags.
            </p>
          )}

          <p className="mb-2">
            Le recours au Consent Mode ne remplace pas, à lui seul, une gestion
            du consentement conforme lorsque celle-ci est requise.
          </p>

          {data.stackStandardUtilisee.utiliseBanniereConsentementCmp && (
            <p className="mb-2">
              <span className="font-medium text-[#424245]">
                Solution de consentement utilisée (CMP) :
              </span>{" "}
              {data.stackStandardUtilisee.nomSolutionConsentementCmp}.
            </p>
          )}

          <p className="mb-2">
            Lorsque requis, des éléments de preuve du consentement (horodatage,
            choix exprimé, version de bannière/politique, identifiant technique)
            peuvent être conservés à des fins de conformité et de gestion des
            litiges.
          </p>

          <TitreSousSection>2.8 Destinataires des données</TitreSousSection>
          <p className="mb-2">
            Les données peuvent être accessibles, selon les besoins, aux équipes
            autorisées de l’entreprise cliente (commercial, support, direction),
            aux équipes autorisées de {data.agence.nomAgence} (technique,
            tracking, marketing, support), à l’hébergeur du site, aux
            fournisseurs d’outils mentionnés dans la stack (notamment Google,
            Cal.com, solution de formulaire, solution de consentement le cas
            échéant), ainsi qu’à d’autres prestataires techniques nécessaires
            (sécurité, maintenance, analytics, CRM, communication), et aux
            autorités ou tiers légalement habilités en cas d’obligation légale.
          </p>
          <p className="mb-2">
            L’accès aux données est limité au strict besoin d’en connaître.
          </p>

          <TitreSousSection>
            2.9 Transferts de données à l’étranger
          </TitreSousSection>
          <p className="mb-2">
            Certains prestataires techniques et marketing (notamment services
            cloud et services Google) peuvent traiter des données en dehors de
            la Suisse et/ou de l’Espace économique européen. Le cas échéant, des
            mesures appropriées sont mises en place lorsque nécessaire (par
            exemple clauses contractuelles, garanties reconnues, paramétrages de
            sécurité, minimisation des données), sous réserve des règles et
            conditions applicables aux prestataires concernés.
          </p>

          <TitreSousSection>
            2.10 Durées de conservation (modèle à ajuster)
          </TitreSousSection>
          <ol className="mb-2 list-decimal space-y-1 pl-5">
            <li>
              Preuves de consentement :{" "}
              {data.dureesConservation.dureeConservationPreuvesConsentement}.
            </li>
            <li>
              Données formulaires / leads :{" "}
              {
                data.dureesConservation
                  .dureeConservationDonneesFormulairesEtLeads
              }
              .
            </li>
            <li>
              Données de rendez-vous (Cal.com) :{" "}
              {
                data.dureesConservation
                  .dureeConservationDonneesPriseDeRendezVousCalCom
              }
              .
            </li>
            <li>
              Logs techniques / sécurité :{" "}
              {
                data.dureesConservation
                  .dureeConservationLogsTechniquesEtSecurite
              }
              .
            </li>
            <li>
              Données analytics / marketing :{" "}
              {data.dureesConservation.noteComplementaireAnalyticsEtMarketing}.
            </li>
          </ol>
          <p className="mb-2">
            Au terme de la durée applicable, les données sont supprimées,
            anonymisées ou archivées de manière sécurisée selon le cas et les
            obligations légales applicables.
          </p>

          <TitreSousSection>2.11 Sécurité des données</TitreSousSection>
          <p className="mb-2">
            Des mesures techniques et organisationnelles appropriées sont mises
            en œuvre afin de protéger les données contre l’accès non autorisé,
            la perte, la divulgation, l’altération ou la destruction (contrôle
            d’accès, limitation des droits, gestion des comptes, sécurité
            applicative, sauvegardes, suivi des incidents, etc.). Aucune méthode
            de transmission ou de stockage n’étant totalement infaillible, une
            sécurité absolue ne peut toutefois être garantie.
          </p>

          <TitreSousSection>
            2.12 Données sensibles / excessives dans les formulaires
          </TitreSousSection>
          <p className="mb-2">
            Sauf demande expresse et base légale adaptée, il est recommandé de
            ne pas transmettre via les formulaires des données sensibles ou
            excessives (par exemple données de santé, informations financières
            sensibles, identifiants officiels, mots de passe). Si l’activité du
            client implique la collecte de données sensibles, ce modèle doit
            être adapté spécifiquement.
          </p>

          <TitreSousSection>
            2.13 Droits des personnes concernées
          </TitreSousSection>
          <p className="mb-2">
            Sous réserve des conditions et limites prévues par le droit
            applicable (notamment LPD, et le cas échéant RGPD), les personnes
            concernées peuvent demander l’accès à leurs données, la
            rectification de données inexactes, la suppression dans les cas
            prévus, la limitation ou l’opposition à certains traitements, le
            retrait du consentement pour les traitements fondés sur celui-ci
            (sans effet rétroactif) ainsi que, lorsque applicable, la
            remise/transmission des données.
          </p>
          <p className="mb-2">
            Les demandes peuvent être adressées au contact principal indiqué en
            footer. Une preuve d’identité peut être demandée en cas de doute
            raisonnable.
          </p>

          <TitreSousSection>
            2.14 Réclamation auprès d’une autorité
          </TitreSousSection>
          <p className="mb-2">
            Les personnes concernées peuvent également s’adresser à l’autorité
            compétente en matière de protection des données selon leur
            situation. En Suisse, il s’agit du Préposé fédéral à la protection
            des données et à la transparence (PFPDT).
          </p>

          <TitreSousSection>
            2.15 Modifications de la présente politique
          </TitreSousSection>
          <p className="mb-2">
            La présente politique peut être modifiée à tout moment afin de
            refléter des évolutions légales/réglementaires, des changements
            d’outils ou de prestataires, des changements de pratiques de
            traitement, ou des améliorations de formulation et de transparence.
            La version applicable est celle indiquée dans l’en-tête et le
            footer.
          </p>
        </section>

        <footer className="mt-8 border-t border-[#d2d2d7] pt-5">
          <TitreSousSection>
            Footer — Récapitulatif des informations (à laisser centralisé ici)
          </TitreSousSection>

          <div className="space-y-3">
            <div>
              <p className="font-medium text-[#1d1d1f]">
                Éditeur / Offre (Client)
              </p>
              <p>
                {data.client.nomEntrepriseCliente} —{" "}
                {data.client.formeJuridiqueEntrepriseCliente}
              </p>
              <p>{data.client.adresseSiegeEntrepriseCliente}</p>
              <p>
                Contact : {data.client.emailContactEntrepriseCliente} |{" "}
                {data.client.telephoneEntrepriseCliente}
              </p>
              <p>Identifiants : {data.client.numerosLegauxEntrepriseCliente}</p>
            </div>

            <div>
              <p className="font-medium text-[#1d1d1f]">Hébergement</p>
              <p>
                {data.hebergeur.nomHebergeur} —{" "}
                {data.hebergeur.adresseHebergeur}
              </p>
              <p>Contact : {data.hebergeur.contactHebergeur}</p>
              <p>Pays / zones : {data.hebergeur.paysOuZonesHebergement}</p>
            </div>

            <div>
              <p className="font-medium text-[#1d1d1f]">
                Agence technique / tracking / exploitation de la page
              </p>
              <p>{data.agence.nomAgence}</p>
              <p>{data.agence.emailAgence}</p>
            </div>

            <div>
              <p className="font-medium text-[#1d1d1f]">
                Gestion des droits / confidentialité
              </p>
              <p>
                Contact principal :{" "}
                {data.confidentialite.contactPrincipalDemandesConfidentialite}
              </p>
              <p>
                Copie agence (process interne) :{" "}
                {data.confidentialite.contactCopieAgencePourSuiviInterne}
              </p>
            </div>

            <div>
              <p className="font-medium text-[#1d1d1f]">
                Gestion des cookies / consentement
              </p>
              <a
                href={data.confidentialite.lienGestionCookiesEtConsentement}
                className="underline underline-offset-2 hover:text-[#1d1d1f]"
              >
                {data.confidentialite.lienGestionCookiesEtConsentement}
              </a>
            </div>
          </div>

          <p className="mt-5 border-t border-[#d2d2d7] pt-3">
            Document mis à jour le {data.juridique.dateMiseAJourDocument} —
            Version {data.juridique.versionDocument}
          </p>

          <p className="mt-2">
            Modèle opérationnel à adapter selon l’activité du client, les outils
            effectivement activés, la zone géographique ciblée et la
            qualification contractuelle des rôles (responsable / sous-traitant /
            co-responsable).
          </p>
        </footer>
      </div>
    </main>
  );
}
