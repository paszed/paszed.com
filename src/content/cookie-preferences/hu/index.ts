export const huCookiePreferences = {
  trigger: "Adatvédelmi beállítások",
  title: "Adatvédelmi beállítások",
  description: "A paszed.com opcionális elemzéseinek és böngészőadatainak kezelése.",
  closeLabel: "Adatvédelmi beállítások bezárása",
  status: {
    saved: "Adatvédelmi beállítások mentve.",
    cleared: "Elemzési munkamenetadatok törölve.",
    error: "A beállítások mentése sikertelen.",
  },
  manage: {
    title: "Beállítások kezelése",
    description: "Válaszd ki, mely opcionális adatkezeléseket engedélyezed.",
  },
  essential: {
    title: "Feltétlenül szükséges",
    status: "Mindig aktív",
    description: "Az alapvető webhelyfunkciókhoz és a személyes beállításokhoz szükséges.",
  },
  analytics: {
    title: "Webhelyelemzés",
    switchLabel: "Opcionális webhelyelemzés engedélyezése",
    description: "Az opcionális elemzés csak hozzájárulás esetén rögzít oldalmegtekintéseket, navigációs és böngészőadatokat.",
  },
  storage: {
    title: "Böngészőadatok",
    action: "Kezelés",
    description: "Az adatvédelmi beállításokat a localStorage, a munkamenet elemzési adatait a sessionStorage tárolhatja.",
    sessionTitle: "Elemzési munkamenetadatok",
    sessionPresent: "Ebben a böngészőmunkamenetben tárolva",
    sessionAbsent: "Nincsenek elemzési adatok",
    clear: "Törlés",
  },
  notice: "Az opcionális böngészőelemzés alapértelmezés szerint ki van kapcsolva.",
  privacyPolicy: "Adatvédelmi tájékoztató",
  reject: "Opcionálisak elutasítása",
  save: "Beállítások mentése",
} as const;
