import type { WorkContent } from "@/features/work/types";

export const huWork: WorkContent = {
  eyebrow: "Szakmai együttműködés",
  title: "Együttműködés",
  description: "Alapítókat, magánszemélyeket és szervezeteket támogatok digitális termékek fejlesztésében, szoftverrendszerek javításában, valamint technológiai és médiapartnerségek kialakításában.",
  offerings: {
    web: {
      title: "Webfejlesztés és digitális élmények",
      description: "Weboldalak és webáruházak, amelyek érthetően mutatják be vállalkozását, egyszerűsítik a tartalomkezelést és segítik a látogatók tájékozódását.",
      capabilities: [
        "Weboldalfejlesztés",
        "E-kereskedelem",
        "Tartalomkezelő rendszerek",
        "SEO és akadálymentesség",
        "Nemzetköziesítés",
        "Digitális dizájn",
      ],
    },
    product: {
      title: "Szoftver- és termékfejlesztés",
      description: "A konkrét termékötlettől a működő MVP-ig vagy alkalmazásig, a felhasználók számára szükséges funkciókkal és munkafolyamatokkal.",
      capabilities: [
        "MVP-fejlesztés",
        "SaaS-platformok",
        "Egyedi alkalmazások",
        "Ügyfélportálok",
        "Közösségi platformok",
        "Belső üzleti eszközök",
      ],
    },
    infrastructure: {
      title: "Infrastruktúra és automatizálás",
      description: "Szolgáltatások összekapcsolása, adatok rendszerezése és ismétlődő feladatok automatizálása az egyszerűbb üzemeltetés és karbantartás érdekében.",
      capabilities: [
        "API-k és integrációk",
        "Adatbázis-architektúra",
        "Hitelesítés és hozzáférés-kezelés",
        "Munkafolyamat-automatizálás",
        "Analitika és mérés",
        "Telepítés és megbízhatóság",
      ],
    },
    sponsorships: {
      title: "Média és szponzoráció",
      description: "Releváns termékek és márkák bemutatása a közönségemnek szponzorált tartalmakkal és egyedileg egyeztetett együttműködésekkel.",
      capabilities: [
        "Szponzorált tartalmak",
        "Termékbemutatók",
        "Márkakampányok",
        "Tartalmi együttműködések",
        "Digitális elérés",
        "Affiliate együttműködések",
      ],
    },
    partnerships: {
      title: "Stratégiai partnerségek",
      description: "Hosszú távú együttműködések közös termékek, célközönségek vagy üzleti lehetőségek mentén, egyeztetett felelősségi körökkel.",
      capabilities: [
        "Hosszú távú együttműködések",
        "Közös vállalkozások",
        "Ajánlási partnerségek",
        "Márkanagyköveti programok",
        "Termékpartnerségek",
        "Vállalkozói együttműködések",
      ],
    },
    advisory: {
      title: "Tanácsadás",
      description: "Technikai döntések tisztázása, projektkövetelmények meghatározása és gyakorlati fejlesztési lehetőségek azonosítása egyedileg egyeztetett tanácsadás keretében.",
      capabilities: [
        "Technikai stratégia",
        "Szoftverarchitektúra",
        "Terméktervezés",
        "Technikai auditok",
        "Digitális transzformáció",
        "Projektkövetelmények meghatározása",
      ],
    },
  },
  process: {
    "title": "Az együttműködés folyamata",
    "steps": [
      {
        "id": "define",
        "title": "Meghatározás",
        "description": "A célok, követelmények és korlátok tisztázása. A projekttervező segít az előkészítésben."
      },
      {
        "id": "scope",
        "title": "Tervezés",
        "description": "A feladatok, prioritások, időkeret és üzleti feltételek egyeztetése a fejlesztés előtt."
      },
      {
        "id": "build",
        "title": "Fejlesztés",
        "description": "A megbeszélt megoldás lépésenkénti fejlesztése és ellenőrzése."
      },
      {
        "id": "deliver",
        "title": "Átadás",
        "description": "A megbeszélt eredmények elkészítése és átadása. A folyamatos támogatás külön megállapodás tárgya."
      }
    ]
  },
  inquire: "Érdeklődés",
  builder: {
    title: "Az ötlettől a projektig",
    description: "Határozza meg projektjét, válassza ki a szükséges funkciókat, és fedezze fel a különböző dizájnirányokat. Készítsen strukturált projektösszefoglalót a közös egyeztetéshez.",
    action: "Projekt konfigurálása",
  },
  correspondence: {
    title: "Kezdjünk beszélgetést",
    description: "Minden projekt és partnerség egyedi. Keressen meg ötleteivel, igényeivel vagy együttműködési lehetőségeivel.",
    action: "Kapcsolatfelvétel",
  },
};
