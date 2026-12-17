export const huContactFlow = {
  routes: {
    general: {
      label: "Általános levelezés",
      description: "Bemutatkozások, kérdések és beszélgetések.",
      goodFor: [
        "Bemutatkozás",
        "Általános kérdések",
        "Személyes levelezés",
      ],
    },
    support: {
      label: "Szakmai megkeresések",
      description: "Szakmai lehetőségek és szoftverfejlesztéssel kapcsolatos beszélgetések.",
      goodFor: [
        "Szoftverfejlesztés",
        "Projektmegkeresések",
        "Szakmai lehetőségek",
      ],
    },
    sponsors: {
      label: "Partnerségek",
      description: "Üzleti kapcsolatok és együttműködési lehetőségek.",
      goodFor: [
        "Szponzoráció",
        "Üzleti partnerségek",
        "Együttműködések",
      ],
    },
    technical: {
      label: "Technológia",
      description: "Beszélgetések szoftverekről, rendszerekről és mérnöki megoldásokról.",
      goodFor: [
        "Szoftverarchitektúra",
        "Mérnöki megoldások és adatok",
        "Infrastruktúra",
      ],
    },
  },
  topic: {
    useThisFor: "Ajánlott témák",
  },
  message: {
    validation: {
      required: "A mező kitöltése kötelező.",
      tooLong: "Túllépted a karakterkorlátot.",
      invalidEmail: "Adj meg egy érvényes e-mail-címet.",
      invalidText: "A mező nem támogatott karaktereket tartalmaz.",
      blankLines: "A bekezdések között legfeljebb egy üres sor lehet.",
    },
    changeRoute: "Vissza a témákhoz",
    yourRoute: "Levelezés",
    useThisFor: "Ajánlott témák",
    goesTo: "Címzett",
    yourMessage: "Üzeneted",
    heading: "Üzenet írása",
    allFieldsRequired: "Minden mező kitöltése kötelező",
    name: "Név",
    namePlaceholder: "Neved",
    email: "E-mail",
    emailPlaceholder: "te@pelda.hu",
    subject: "Tárgy",
    subjectPlaceholder: "Az üzenet tárgya",
    messageLabel: "Üzenet",
    messagePlaceholder: "Írd ide az üzeneted.",
    opensEmailApp: "Megnyitja az alapértelmezett levelezőprogramot.",
    openEmail: "E-mail megnyitása",
  },
} as const;
