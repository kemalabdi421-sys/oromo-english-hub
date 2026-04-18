import { GrammarModule } from "../types";

export const grammarModules: GrammarModule[] = [
  {
    id: "nouns",
    titleEn: "Nouns",
    titleOr: "Maqaa",
    icon: "Book",
    rules: [
      {
        id: "nouns-plural",
        titleEn: "Pluralization",
        titleOr: "Baay'ee (Dachaa)",
        descriptionEn: 'In English, "-s" or "-es" is often added. In Afaan Oromo, suffixes like "-oota", "-lee", or "-wwan" are used.',
        descriptionOr: 'Afaan Oromoo keessatti bifa dachaa agarsiisuuf dhumarratti "-oota", "-lee", ykn "-wwan" itti daballa.',
        examples: [
          { english: "Book -> Books", afaanOromo: "Kitaaba -> Kitaabota", explanationEn: "Added -ota suffix.", explanationOr: "Suffixii -ota itti daballe." },
          { english: "Boy -> Boys", afaanOromo: "Gurbaa -> Gurboota", explanationEn: "Added -oota suffix.", explanationOr: "Suffixii -oota itti daballe." },
          { english: "City -> Cities", afaanOromo: "Magaalaa -> Magaalota", explanationEn: "Notice the -ota suffix.", explanationOr: "Suffixii -ota hubadhu." }
        ]
      },
      {
        id: "nouns-gender",
        titleEn: "Gender",
        titleOr: "Kornayaa",
        descriptionEn: "English uses he/she/it. Afaan Oromo uses markers or distinct words for masculine/feminine.",
        descriptionOr: "Afaan Oromoo keessatti maqaan kornayaa dhiiraa fi dubartii gargar baasee agarsiisa.",
        examples: [
          { english: "The boy is eating.", afaanOromo: "Gurbaan ni nyaata.", explanationEn: "Gurbaa (Boy) is masculine.", explanationOr: "Gurbaan dhiira." },
          { english: "The girl is eating.", afaanOromo: "Intalli ni nyaatti.", explanationEn: "Intala (Girl) is feminine.", explanationOr: "Intalli dubartii." },
        ]
      }
    ],
    quizzes: [
      {
        id: "q1",
        question: 'What is the plural of "Kitaaba" (Book) in Afaan Oromo?',
        options: ["Kitaabaa", "Kitaabota", "Kitaabas", "Kitaabolee"],
        correctAnswer: 1,
        explanation: '"Kitaabota" is the standard plural form for "Kitaaba".',
        language: "en"
      },
      {
        id: "q2",
        question: 'How do you say "The girl is eating" in Afaan Oromo?',
        options: ["Gurbaan ni nyaata.", "Intalli ni nyaatti.", "Isaan ni nyaatu.", "Inni ni nyaata."],
        correctAnswer: 1,
        explanation: '"Intalli" (The girl) is feminine, so the verb ends in "ti".',
        language: "en"
      }
    ]
  },
  {
    id: "verbs",
    titleEn: "Verbs & Tenses",
    titleOr: "Gochaa fi Yeroo",
    icon: "Activity",
    rules: [
      {
        id: "verbs-present",
        titleEn: "Present Tense",
        titleOr: "Yeroo Ammee",
        descriptionEn: "Describes actions happening now or habitual actions.",
        descriptionOr: "Gocha yeroo ammaa raawwatamaa jiru ykn amaleeffannaa ibsa.",
        examples: [
          { english: "I read.", afaanOromo: "Nan dubbisa.", explanationEn: "Present simple.", explanationOr: "Yeroo ammee." },
          { english: "I am reading.", afaanOromo: "Dubbisaan jira.", explanationEn: "Present continuous.", explanationOr: "Amma raawwatamaa jira." },
          { english: "He reads.", afaanOromo: "Inni ni dubbisa.", explanationEn: "Subject 'Inni' with verb 'dubbisa'.", explanationOr: "Bamaqaa 'Inni' fi gocha 'dubbisa'." }
        ]
      },
      {
        id: "verbs-past",
        titleEn: "Past Tense",
        titleOr: "Yeroo Darbe",
        descriptionEn: "Actions that were completed in the past.",
        descriptionOr: "Gochaawwan kanaan dura raawwataman ibsa.",
        examples: [
          { english: "I went.", afaanOromo: "Nan deeme.", explanationEn: "Simple past.", explanationOr: "Yeroo darbe." },
          { english: "He ate.", afaanOromo: "Inni ni nyaate.", explanationEn: "Past form of eat.", explanationOr: "Bifa darbe gocha nyaachuu." }
        ]
      }
    ],
    quizzes: [
      {
        id: "q3",
        question: '"Nan deema" (I go) is in which tense?',
        options: ["Past", "Future", "Present", "Continuous"],
        correctAnswer: 2,
        explanation: '"Nan deema" expresses a present or habitual action.',
        language: "en"
      }
    ]
  },
  {
    id: "pronouns",
    titleEn: "Pronouns",
    titleOr: "Bamaqaa",
    icon: "Users",
    rules: [
      {
        id: "pronouns-personal",
        titleEn: "Personal Pronouns",
        titleOr: "Bamaqaa Namummaa",
        descriptionEn: "Words used in place of specific names.",
        descriptionOr: "Maqaa bakka bu'uun kan tajaajilan.",
        examples: [
          { english: "I", afaanOromo: "Ani", explanationEn: "First person singular.", explanationOr: "Nama duraa tokkee." },
          { english: "You", afaanOromo: "Ati / Isin", explanationEn: "Second person (singular/respectful).", explanationOr: "Nama lammaffaa." },
          { english: "We", afaanOromo: "Nuyi / Nu'i", explanationEn: "First person plural.", explanationOr: "Nama duraa dachaa." }
        ]
      }
    ],
    quizzes: []
  },
  {
    id: "adjectives",
    titleEn: "Adjectives",
    titleOr: "Addeessituu",
    icon: "Star",
    rules: [
      {
        id: "adj-placement",
        titleEn: "Placement",
        titleOr: "Bakka",
        descriptionEn: "In English, adjectives usually come BEFORE nouns. In Afaan Oromo, they come AFTER.",
        descriptionOr: "Ingiliffa keessatti addeessituun maqaa dura dhufa. Afaan Oromoo keessatti immoo maqaa booda dhufa.",
        examples: [
          { english: "Red car", afaanOromo: "Konkolaataa diimaa", explanationEn: "Color (Red) comes first.", explanationOr: "Halluun (Diimaa) booda dhufa." },
          { english: "Big house", afaanOromo: "Mana guddaa", explanationEn: "Size (Big) comes first.", explanationOr: "Hangi (Guddaa) booda dhufa." }
        ]
      }
    ],
    quizzes: [
      {
        id: "q4",
        question: 'How do you say "Small dog" in Afaan Oromo?',
        options: ["Xiqqaa saree", "Saree xiqqaa", "Sareen xiqqaa", "Xiqqaan saree"],
        correctAnswer: 1,
        explanation: 'In Afaan Oromo, the noun "Saree" comes before the adjective "xiqqaa".',
        language: "en"
      }
    ]
  },
  {
    id: "prepositions",
    titleEn: "Prepositions",
    titleOr: "Walqabsiiftuu",
    icon: "Zap",
    rules: [
      {
        id: "prep-common",
        titleEn: "Common Prepositions",
        titleOr: "Walqabsiiftuuwwan Beekamoo",
        descriptionEn: "Words like in, on, at, under.",
        descriptionOr: "Jechoota akka keessa, irra, jala jiran.",
        examples: [
          { english: "In the house", afaanOromo: "Mana keessa", explanationEn: "In = keessa", explanationOr: "Keessa = In" },
          { english: "On the table", afaanOromo: "Minjaala irra", explanationEn: "On = irra", explanationOr: "Irra = On" },
          { english: "Under the tree", afaanOromo: "Muka jala", explanationEn: "Under = jala", explanationOr: "Jala = Under" }
        ]
      }
    ],
    quizzes: []
  }
];