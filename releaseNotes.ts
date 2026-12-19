export interface ReleaseNote {
  version: string;
  optionalTitle?: string;
  whatsNew: (string | string[])[];
  bugFixes: (string | string[])[];
  adjustments: (string | string[])[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: "1.0.3",
    optionalTitle: "Fehlerbehebungen",
    whatsNew: [
        "Werwölfe: Stirbt der Jäger, darf er jetzt einen Spieler seiner Wahl mit in den Tod nehmen."
    ],
    bugFixes: [
        "Werwölfe: Sind am Ende alle Spieler tot, endet das Spiel jetzt mit \"Niemand hat überlebt!\" statt gar nicht.",
        "Werwölfe: Das Opfer der Werwölfe stirbt jetzt auch dann, wenn es keine Hexe (mehr) gibt oder ihre Tränke aufgebraucht sind.",
        "Bombenkommando: Die Drähte richten sich jetzt richtig nach der letzten Ziffer der Seriennummer.",
        "Bombenkommando: Auf Touchgeräten gibt ein falscher Tipp auf den Knopf nur noch einen Fehler statt zwei.",
        "Flaschendrehen: Namen, Titel und Knöpfe überlappen sich nicht mehr, auch nicht bei vielen Spielern oder langen Namen.",
        "Die App sieht jetzt auch offline richtig aus, wenn sie vorher einmal geöffnet wurde."
    ],
    adjustments: []
  },
    {
    version: "1.0.2",
    optionalTitle: "Konflikt-Update",
    whatsNew: [],
    bugFixes: [],
    adjustments: [
        "LocalStorage-Einträge wurden umbenannt, um Konflikte mit anderen Seiten von by-dp.de zu vermeiden.",
        "Hinweis: Alte, im LocalStorage gespeicherte Kartensets funktionieren durch diese Änderung leider nicht mehr."
    ]
  },
    {
    version: "1.0.1",
    optionalTitle: "",
    whatsNew: ["Für Safari-Nutzer wird eine Warnung angezeigt, dass die App auf nicht gut funktionieren wird."],
    bugFixes: ["In Flaschendrehen sollten sich nun keine Fragen mehr wiederholen."],
    adjustments: []
  },
  {
    version: "1.0.0",
    optionalTitle: "Erster Release",
    whatsNew: [
      "Willkommen zur ersten Version der Party Spielesammlung!",
      "Folgende Spiele sind enthalten:",
      [
        "Impostor Party",
        "Werwölfe",
        "Wort-Akrobaten",
        "Agenten Undercover",
        "Bombenkommando",
        "Flaschendrehen",
        "Moralischer Kompass",
        "Krimi Klub",
      ],
      "Erstelle und teile deine eigenen Kartensets in den meisten Spielen.",
    ],
    bugFixes: [],
    adjustments: []
  }
];

export const CURRENT_VERSION = RELEASE_NOTES[0].version;