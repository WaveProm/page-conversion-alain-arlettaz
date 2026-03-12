import Image from "next/image";

const REVIEWS = [
  {
    name: "Alexandra",
    photo: "/avis/alexandra.png",
    rating: "5.0",
    review: `Prof excellent! Plein d’humour. Grace à ces cours j’étais accepté à l’école des beaux arts en Italie ! Je conseille à tout le monde !`,
  },
  {
    name: "Jonathan",
    photo: "/avis/jonathan.png",
    rating: "5.0",
    review: `Je remercie Alain Arlettaz de me faire progresser à chaque séance, grâce à son regard d’expert, ses conseils avisés et ses suggestions pertinentes. Nos discussions autour de l’art et de certain.e.s artistes, connu.e.s ou non, sont également tres enrichissantes. Le petit plus : les cours se terminent toujours par un apéro convivial, animé par les histoires passionnantes et amusantes du maestro.`,
  },
  {
    name: "Damian",
    photo: "/avis/damian.png",
    rating: "5.0",
    review: `Format de cours assez libre. On peut venir et faire ce que l'on a envie, tout en recevant des conseils du regard aiguisé du prof. Je suis venu sans experience et ai énormement progressé en l'espace de 6 mois. Très bonne ambiance entre étudiant. En général nous étions 4 ou 5 pendant le cours. On se partage des conseils et des verres de vins. Je recommande à quiconque veut faire du dessin ou de la peinture et passer un bon moment.`,
  },
  {
    name: "Mark",
    photo: "/avis/mark.png",
    rating: "5.0",
    review: `Atelier spacieux et lumineux, animé par un professeur compétent et passionné. Grâce à son excellente pédagogie et à l’ambiance conviviale, j’ai pu améliorer ma technique tout en développant ma créativité. Une expérience que je recommande sans hésitation.`,
  },
  {
    name: "Air",
    photo: "/avis/air.png",
    rating: "5.0",
    review: `J'ai vraiment apprécié ce cours de peinture ! Le professeur a expliqué les techniques clairement.
Je le recommande vivement aux débutants comme aux amateurs. Le prix est raisonnable.`,
  },
  {
    name: "Bob",
    photo: "/avis/bobthebob.png",
    rating: "5.0",
    review: `D'excellents cours libres dans un bel atelier. Un endroit idéal pour se ressourcer et déconnecter du quotidien.`,
  },
  {
    name: "Alexandre",
    photo: "/avis/alexandre.png",
    rating: "5.0",
    review: `Cours donné par un professeur avec grande expérience
Grâce à son expertise j’ai pus développer ma technique mais aussi et surtout ma créativité`,
  },
  {
    name: "Birgin",
    photo: "/avis/birgin.png",
    rating: "5.0",
    review: `Atelier grand et lumineux, professeur compétant et ambiance agréable.`,
  },
  {
    name: "Brigitte",
    photo: "/avis/brigitte.png",
    rating: "5.0",
    review: `Très bon professeur, toujours encourageant, ambiance sympathique.`,
  },
  {
    name: "Jayprakash",
    photo: "/avis/jonathan.png",
    rating: "5.0",
    review: `Excellent pédagogie dans une ambiance
De bonnes et de bonnes humeur.`,
  },
  {
    name: "Carlos",
    photo: "/avis/carlos.png",
    rating: "5.0",
    review: `Excellente expérience, a recommander !`,
  },
  {
    name: "Corine",
    photo: "/avis/corine.png",
    rating: "5.0",
    review: `Excellent professeur !`,
  },
  {
    name: "Artin",
    photo: "/avis/artin.png",
    rating: "5.0",
    review: `Excellente ambiance.`,
  },
];

function ReviewCardMd({ name, photo, review, rating = "5.0", className = "" }) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span
      key={i}
      className={i < Number(rating) ? "text-[#d2ba86]" : "text-gray-400"}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 245"
        className="w-4.5 h-auto"
        fill="#FBBC05"
      >
        <path d="m56,237 74-228 74,228L10,96h240" />
      </svg>
    </span>
  ));

  return (
    <div className={`w-full md:w-2/3 py-6 ${className}`}>
      <div className="flex items-center space-x-4">
        <Image
          src={photo}
          alt={`Photo de ${name}`}
          loading="lazy"
          width={36}
          height={36}
          className="rounded-full w-10 h-10 object-cover"
        />
        <div>
          <p className="font-medium text-white">{name}</p>
          <div className="flex flex-row items-center">
            <p className="mr-1 mt-px text-white font-medium">{rating}</p>
            {stars}
          </div>
        </div>
      </div>
      <p className="text-sm mr-1 mt-1 text-white leading-tight whitespace-pre-line">
        {review}
      </p>
    </div>
  );
}

export default function ReviewSection() {
  return (
    <section className="bg-[#00100a] flex flex-col items-center gap-6 max-w-3xl mx-auto">
      {REVIEWS.map((r) => (
        <ReviewCardMd
          key={r.name}
          name={r.name}
          photo={r.photo}
          review={r.review}
          rating={r.rating}
        />
      ))}
    </section>
  );
}
