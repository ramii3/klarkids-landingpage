// ============================================================
// KANAL-TIPPS – hier bearbeitest du die Themen und Kanäle.
//
// So geht's:
// - Kanal hinzufügen: einen Block { ... } kopieren, unter einen
//   anderen setzen und die Texte ändern. Komma dazwischen nicht vergessen.
// - Kanal entfernen: den ganzen Block { ... } löschen.
// - Thema hinzufügen: ein ganzes Thema kopieren und anpassen.
//   "id" muss eindeutig sein: nur Kleinbuchstaben, keine Leerzeichen.
// - Reihenfolge ändern: Blöcke verschieben.
//
// Felder eines Kanals:
//   name   – so heißt der Kanal
//   link   – Adresse des Kanals, am besten https://www.youtube.com/@handle
//            (das @handle wird dann automatisch unter dem Namen angezeigt)
//   alter  – zum Beispiel "ab 6 Jahren"
//   text   – ein, zwei Sätze, warum der Kanal gut ist
//
// Danach speichern und die Seite neu laden. Fertig.
// Texte immer in "Anführungszeichen". Steht im Text selbst ein ", schreib \".
// ============================================================

window.KANAL_THEMEN = [
    {
        id: "zeichnen",
        emoji: "✏️",
        titel: "Zeichnen lernen",
        satz: "Tiere, Figuren und Comics – Strich für Strich.",
        farbe: "#FFE9D6",
        kanaele: [
            {
                name: "Einfaches Zeichnen für Kinder",
                link: "https://www.youtube.com/channel/UCQOpyiVZmpWUZxxk3MqF-9g",
                alter: "ab 4 Jahren",
                text: "Schritt-für-Schritt-Anleitungen mit einfachen Linien – am Ende gibt es Vorlagen zum Ausmalen."
            },
            {
                name: "SketchoLino",
                link: "https://www.youtube.com/channel/UCMOG9ad8MQo0Tl1vq2PnM-g",
                alter: "ab 5 Jahren",
                text: "Niedliche Tiere, Dinosaurier und lustige Figuren – bis hin zu 3D-Zeichnungen."
            },
            {
                name: "Zeichnen Lernen",
                link: "https://www.youtube.com/channel/UCtA9S8F6akXc3yRlmr8uRag",
                alter: "ab 8 Jahren",
                text: "Einfache Motive für Anfänger, dazu Techniken wie Perspektive und Schattierung."
            }
        ]
    },
    {
        id: "gitarre",
        emoji: "🎸",
        titel: "Gitarre lernen",
        satz: "Die ersten Akkorde und Lieder – ganz ohne Noten-Frust.",
        farbe: "#FDE2E2",
        kanaele: [
            {
                name: "Jimmy! Der Gitarren-Chef",
                link: "https://www.youtube.com/channel/UCZbYKwk2Ae7QTTwJQ3Bb56w",
                alter: "ab 6 Jahren",
                text: "Eine Gitarrenschule speziell für Kinder: Noten, Akkorde und die ersten Soli."
            },
            {
                name: "Gitarre Einfach Lernen",
                link: "https://www.youtube.com/@GitarreEinfachLernen",
                alter: "ab 8 Jahren",
                text: "Akustikgitarre für Anfänger – jedes Lied in drei Geschwindigkeiten zum Mitspielen."
            },
            {
                name: "GitarrenTunes",
                link: "https://www.youtube.com/c/GitarrentunesDe",
                alter: "ab 12 Jahren",
                text: "Ein kostenloser Anfängerkurs mit fast 50 Videos – eher für Ältere."
            }
        ]
    },
    {
        id: "klavier",
        emoji: "🎹",
        titel: "Klavier lernen",
        satz: "Vom ersten Ton bis zum ersten eigenen Lied.",
        farbe: "#E6E8FB",
        kanaele: [
            {
                name: "Einfach Klavier",
                link: "https://www.youtube.com/channel/UCHHaJ7C5aWC1dlGNY7H-dBg",
                alter: "ab 7 Jahren",
                text: "Einfache Klavier-Tutorials, gemacht für Anfänger."
            },
            {
                name: "Floh im Ohr TV",
                link: "https://www.youtube.com/results?search_query=Floh+im+Ohr+TV+Klavier+lernen+f%C3%BCr+Kinder",
                alter: "ab 6 Jahren",
                text: "Klavier lernen für Kinder in Folgen – auch ohne Klavierunterricht verständlich."
            },
            {
                name: "klavieranfaenger",
                link: "https://www.youtube.com/user/klavieranfaenger",
                alter: "ab 10 Jahren",
                text: "Klavier selbst lernen ohne Privatlehrer – mit Tipps für Einsteiger."
            }
        ]
    },
    {
        id: "fussball",
        emoji: "⚽",
        titel: "Fußballtricks",
        satz: "Tricks, die man im Garten üben kann – Schritt für Schritt.",
        farbe: "#DDF3E4",
        kanaele: [
            {
                name: "360Football",
                link: "https://www.youtube.com/results?search_query=360Football+Tricks+f%C3%BCr+Kinder",
                alter: "ab 6 Jahren",
                text: "Jan und Nic zeigen Fußball-Tricks für Kinder zum Nachmachen, Schritt für Schritt erklärt."
            },
            {
                name: "Fußballkinder.Training",
                link: "https://www.youtube.com/c/fussballkinder",
                alter: "ab 6 Jahren",
                text: "Übungen für Dribbling, Passspiel und Torschuss – aus dem echten Kindertraining."
            },
            {
                name: "1x1sport",
                link: "https://www.youtube.com/results?search_query=1x1sport+Fu%C3%9Fballtricks+f%C3%BCr+Kinder",
                alter: "ab 7 Jahren",
                text: "Clevere Tricks fürs 1 gegen 1 – mit Übungen für den eigenen Style."
            },
            {
                name: "freekickerz",
                link: "https://www.youtube.com/results?search_query=freekickerz",
                alter: "ab 9 Jahren",
                text: "Tricks, Freistöße und Challenges – Deutschlands größter Fußball-Kanal."
            }
        ]
    },
    {
        id: "schach",
        emoji: "♟️",
        titel: "Schach lernen",
        satz: "Strategisch denken – spielerisch gelernt.",
        farbe: "#ECE7E1",
        kanaele: [
            {
                name: "GRENKE Chess Kids",
                link: "https://www.youtube.com/@grenkechesskids4056",
                alter: "ab 6 Jahren",
                text: "Der erste deutsche Kinderschach-Kanal: Großmeister Sebastian Siebrecht erklärt die Regeln."
            },
            {
                name: "Schachschule Regez",
                link: "https://www.youtube.com/@schachschuleregez9066",
                alter: "ab 7 Jahren",
                text: "Lernvideos von einem ehemaligen Junioren-Nationaltrainer der Schweiz."
            },
            {
                name: "Schachfamilie",
                link: "https://www.youtube.com/channel/UCB42iiPAtLMERHI1lTM7lmw",
                alter: "ab 6 Jahren",
                text: "Schach für Kinder – mit Humor erklärt."
            }
        ]
    },
    {
        id: "zaubern",
        emoji: "🪄",
        titel: "Zaubertricks",
        satz: "Die ganze Familie beim Abendessen verblüffen.",
        farbe: "#EFE3FB",
        kanaele: [
            {
                name: "YouMagic4kids",
                link: "https://www.youtube.com/@YouMagic4kids",
                alter: "ab 6 Jahren",
                text: "Zaubertricks für Kinder – von ganz leicht bis ganz schön schwer."
            },
            {
                name: "Zaubertricks lernen",
                link: "https://www.youtube.com/@Zaubertrickslernen",
                alter: "ab 8 Jahren",
                text: "Karten- und Alltagstricks, mit Auflösung erklärt."
            }
        ]
    },
    {
        id: "weltraum",
        emoji: "🚀",
        titel: "Weltraum & Planeten",
        satz: "Sterne, Raketen, schwarze Löcher – unendlich spannend.",
        farbe: "#DCE6F7",
        kanaele: [
            {
                name: "Stiftung Planetarium Berlin",
                link: "https://www.youtube.com/channel/UCxfKw9fgaZcKHBG1LnA0Zxg",
                alter: "ab 6 Jahren",
                text: "Von den Berliner Planetarien – mit dem Kinderpodcast „Abgespaced – Der Weltraum von A bis Z“."
            },
            {
                name: "100SekundenPhysik",
                link: "https://www.youtube.com/@100SekundenPhysik",
                alter: "ab 10 Jahren",
                text: "Kurze Erklärungen zu Physik und Weltall – für wissbegierige ältere Kinder."
            }
        ]
    },
    {
        id: "kochen",
        emoji: "🍳",
        titel: "Kochen & Backen",
        satz: "Das erste eigene Rezept – und alle dürfen probieren.",
        farbe: "#FFF3C7",
        kanaele: [
            {
                name: "Kinderleichte Becherküche",
                link: "https://www.youtube.com/@becherkueche",
                alter: "ab 4 Jahren",
                text: "Backen mit farbigen Messbechern und Bildern – klappt sogar, bevor Kinder lesen können."
            },
            {
                name: "Kinder-Kochkurs.com",
                link: "https://www.youtube.com/channel/UCcNDYuVhUm9MKBJkAn4066Q",
                alter: "6–14 Jahre",
                text: "Küchenbasics für Anfänger und Tipps für geübte Kinderköche."
            },
            {
                name: "Kochenkinderleicht",
                link: "https://www.youtube.com/c/kochenkinderleicht",
                alter: "ab 8 Jahren",
                text: "Einfache, gesunde Rezepte mit verständlichen Anleitungen."
            },
            {
                name: "Familienkost",
                link: "https://www.youtube.com/@familienkost",
                alter: "mit Eltern",
                text: "Eine Ernährungsberaterin und Mama zeigt Familienrezepte zum gemeinsamen Kochen."
            }
        ]
    },
    {
        id: "programmieren",
        emoji: "💻",
        titel: "Programmieren",
        satz: "Mit Scratch das erste eigene Spiel bauen.",
        farbe: "#D9F2F0",
        kanaele: [
            {
                name: "Scratch Spiele programmieren",
                link: "https://www.youtube.com/@ScratchSpieleprogrammieren",
                alter: "9–16 Jahre",
                text: "Eigene Computerspiele bauen – von Anfänger bis Fortgeschritten aufgebaut."
            },
            {
                name: "Der Scratch-Kanal",
                link: "https://www.youtube.com/channel/UCNc2uw7INArwMLD1AJ4oGnQ",
                alter: "ab 8 Jahren",
                text: "Einfache Anleitungen für Scratch – gemacht für Kinder und Anfänger."
            }
        ]
    }
];
