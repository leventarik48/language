// Language data structure for German, English, Dutch, Finnish
// Levels: A1, A2, B1, B2

export const languages = {
  german: {
    id: 'german',
    name: 'Deutsch',
    nativeName: 'German',
    flag: '🇩🇪',
    levels: ['A1', 'A2', 'B1', 'B2']
  },
  english: {
    id: 'english',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    levels: ['A1', 'A2', 'B1', 'B2']
  },
  dutch: {
    id: 'dutch',
    name: 'Nederlands',
    nativeName: 'Dutch',
    flag: '🇳🇱',
    levels: ['A1', 'A2', 'B1', 'B2']
  },
  finnish: {
    id: 'finnish',
    name: 'Suomi',
    nativeName: 'Finnish',
    flag: '🇫🇮',
    levels: ['A1', 'A2', 'B1', 'B2']
  }
};

export const lessons = {
  german: {
    A1: [
      {
        id: 'de-a1-1',
        title: 'Greetings and Introductions',
        vocabulary: ['Hallo', 'Guten Tag', 'Wie heißt du?', 'Ich heiße', 'Danke', 'Bitte'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Guten ___! Wie geht es dir?',
              answer: 'Tag',
              options: ['Tag', 'Nacht', 'Morgen']
            },
            {
              sentence: 'Ich ___ Maria.',
              answer: 'heiße',
              options: ['heiße', 'bin', 'haben']
            }
          ],
          wordCombination: [
            {
              words: ['Ich', 'heiße', 'Anna'],
              correctOrder: ['Ich', 'heiße', 'Anna'],
              translation: 'My name is Anna'
            },
            {
              words: ['dir?', 'Wie', 'es', 'geht'],
              correctOrder: ['Wie', 'geht', 'es', 'dir?'],
              translation: 'How are you?'
            }
          ],
          writing: [
            {
              prompt: 'Introduce yourself in German (name, age, where you live)',
              example: 'Ich heiße Max. Ich bin 25 Jahre alt. Ich wohne in Berlin.'
            }
          ],
          speaking: [
            {
              prompt: 'Say: "Hello, my name is [your name]"',
              text: 'Hallo, ich heiße [Name]'
            }
          ]
        }
      },
      {
        id: 'de-a1-2',
        title: 'Numbers and Colors',
        vocabulary: ['eins', 'zwei', 'drei', 'rot', 'blau', 'grün', 'gelb'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Der Apfel ist ___.',
              answer: 'rot',
              options: ['rot', 'blau', 'grün']
            }
          ],
          wordCombination: [
            {
              words: ['ist', 'Der', 'Himmel', 'blau'],
              correctOrder: ['Der', 'Himmel', 'ist', 'blau'],
              translation: 'The sky is blue'
            }
          ],
          writing: [
            {
              prompt: 'Write the numbers 1-10 in German'
            }
          ],
          speaking: [
            {
              prompt: 'Count from 1 to 5 in German',
              text: 'eins, zwei, drei, vier, fünf'
            }
          ]
        }
      }
    ],
    A2: [
      {
        id: 'de-a2-1',
        title: 'Daily Routines',
        vocabulary: ['aufstehen', 'frühstücken', 'arbeiten', 'essen', 'schlafen'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Ich ___ um 7 Uhr auf.',
              answer: 'stehe',
              options: ['stehe', 'esse', 'arbeite']
            }
          ],
          wordCombination: [
            {
              words: ['Ich', 'um', '8', 'Uhr', 'frühstücke'],
              correctOrder: ['Ich', 'frühstücke', 'um', '8', 'Uhr'],
              translation: 'I have breakfast at 8 o\'clock'
            }
          ],
          writing: [
            {
              prompt: 'Describe your daily routine'
            }
          ],
          speaking: [
            {
              prompt: 'Describe what you do in the morning',
              text: 'Am Morgen stehe ich auf, dusche und frühstücke'
            }
          ]
        }
      }
    ],
    B1: [
      {
        id: 'de-b1-1',
        title: 'Past Tense and Travel',
        vocabulary: ['reisen', 'besuchte', 'war', 'hatte', 'Erlebnis'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Letztes Jahr ___ ich in Spanien.',
              answer: 'war',
              options: ['war', 'bin', 'hatte']
            }
          ],
          wordCombination: [
            {
              words: ['habe', 'Ich', 'nach', 'Berlin', 'gereist'],
              correctOrder: ['Ich', 'habe', 'nach', 'Berlin', 'gereist'],
              translation: 'I traveled to Berlin'
            }
          ],
          writing: [
            {
              prompt: 'Write about a trip you took in the past'
            }
          ],
          speaking: [
            {
              prompt: 'Tell about your last vacation',
              text: 'In meinem letzten Urlaub war ich...'
            }
          ]
        }
      }
    ],
    B2: [
      {
        id: 'de-b2-1',
        title: 'Subjunctive and Opinions',
        vocabulary: ['würde', 'könnte', 'sollte', 'Meinung', 'diskutieren'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Ich ___ gerne nach Deutschland reisen.',
              answer: 'würde',
              options: ['würde', 'werde', 'war']
            }
          ],
          wordCombination: [
            {
              words: ['Meiner', 'nach', 'Meinung', 'sollten', 'wir', 'diskutieren'],
              correctOrder: ['Meiner', 'Meinung', 'nach', 'sollten', 'wir', 'diskutieren'],
              translation: 'In my opinion, we should discuss'
            }
          ],
          writing: [
            {
              prompt: 'Write your opinion about climate change'
            }
          ],
          speaking: [
            {
              prompt: 'Express your opinion about a current topic',
              text: 'Meiner Meinung nach...'
            }
          ]
        }
      }
    ]
  },
  english: {
    A1: [
      {
        id: 'en-a1-1',
        title: 'Basic Greetings',
        vocabulary: ['Hello', 'Good morning', 'Thank you', 'Please', 'Goodbye'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Good ___, how are you?',
              answer: 'morning',
              options: ['morning', 'night', 'afternoon']
            }
          ],
          wordCombination: [
            {
              words: ['My', 'is', 'name', 'John'],
              correctOrder: ['My', 'name', 'is', 'John'],
              translation: 'My name is John'
            }
          ],
          writing: [
            {
              prompt: 'Introduce yourself in English'
            }
          ],
          speaking: [
            {
              prompt: 'Say: "Hello, nice to meet you"',
              text: 'Hello, nice to meet you'
            }
          ]
        }
      }
    ],
    A2: [
      {
        id: 'en-a2-1',
        title: 'Present Simple',
        vocabulary: ['work', 'live', 'like', 'have', 'go'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'I ___ in London.',
              answer: 'live',
              options: ['live', 'lives', 'living']
            }
          ],
          wordCombination: [
            {
              words: ['every', 'work', 'I', 'day'],
              correctOrder: ['I', 'work', 'every', 'day'],
              translation: 'I work every day'
            }
          ],
          writing: [
            {
              prompt: 'Write about your job or studies'
            }
          ],
          speaking: [
            {
              prompt: 'Tell about your daily activities',
              text: 'Every day I wake up at...'
            }
          ]
        }
      }
    ],
    B1: [
      {
        id: 'en-b1-1',
        title: 'Past Simple and Experiences',
        vocabulary: ['went', 'visited', 'saw', 'met', 'enjoyed'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Last year I ___ to Paris.',
              answer: 'went',
              options: ['went', 'go', 'going']
            }
          ],
          wordCombination: [
            {
              words: ['visited', 'I', 'the', 'museum', 'yesterday'],
              correctOrder: ['I', 'visited', 'the', 'museum', 'yesterday'],
              translation: 'I visited the museum yesterday'
            }
          ],
          writing: [
            {
              prompt: 'Write about a memorable experience'
            }
          ],
          speaking: [
            {
              prompt: 'Tell about your last holiday',
              text: 'On my last holiday I...'
            }
          ]
        }
      }
    ],
    B2: [
      {
        id: 'en-b2-1',
        title: 'Conditionals and Hypotheses',
        vocabulary: ['would', 'could', 'should', 'might', 'hypothetically'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'If I had more time, I ___ travel more.',
              answer: 'would',
              options: ['would', 'will', 'can']
            }
          ],
          wordCombination: [
            {
              words: ['known', 'had', 'I', 'I', 'would', 'have', 'told', 'you', 'If'],
              correctOrder: ['If', 'I', 'had', 'known', 'I', 'would', 'have', 'told', 'you'],
              translation: 'If I had known, I would have told you'
            }
          ],
          writing: [
            {
              prompt: 'Write about what you would do if you won the lottery'
            }
          ],
          speaking: [
            {
              prompt: 'Express a hypothetical situation',
              text: 'If I could...'
            }
          ]
        }
      }
    ]
  },
  dutch: {
    A1: [
      {
        id: 'nl-a1-1',
        title: 'Greetings',
        vocabulary: ['Hallo', 'Goedemorgen', 'Dank je', 'Alsjeblieft', 'Tot ziens'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Goede___, hoe gaat het?',
              answer: 'morgen',
              options: ['morgen', 'nacht', 'dag']
            }
          ],
          wordCombination: [
            {
              words: ['Mijn', 'is', 'naam', 'Pieter'],
              correctOrder: ['Mijn', 'naam', 'is', 'Pieter'],
              translation: 'My name is Pieter'
            }
          ],
          writing: [
            {
              prompt: 'Introduce yourself in Dutch'
            }
          ],
          speaking: [
            {
              prompt: 'Say: "Hello, nice to meet you"',
              text: 'Hallo, leuk je te ontmoeten'
            }
          ]
        }
      }
    ],
    A2: [
      {
        id: 'nl-a2-1',
        title: 'Daily Activities',
        vocabulary: ['werken', 'eten', 'slapen', 'spelen', 'lezen'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Ik ___ elke dag.',
              answer: 'werk',
              options: ['werk', 'eet', 'slaap']
            }
          ],
          wordCombination: [
            {
              words: ['Ik', 'in', 'Amsterdam', 'woon'],
              correctOrder: ['Ik', 'woon', 'in', 'Amsterdam'],
              translation: 'I live in Amsterdam'
            }
          ],
          writing: [
            {
              prompt: 'Write about your daily routine'
            }
          ],
          speaking: [
            {
              prompt: 'Describe your typical day',
              text: 'Elke dag word ik wakker om...'
            }
          ]
        }
      }
    ],
    B1: [
      {
        id: 'nl-b1-1',
        title: 'Past Tense',
        vocabulary: ['was', 'had', 'ging', 'zag', 'deed'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Gisteren ___ ik naar de stad.',
              answer: 'ging',
              options: ['ging', 'ga', 'gaan']
            }
          ],
          wordCombination: [
            {
              words: ['heb', 'Ik', 'een', 'film', 'gezien'],
              correctOrder: ['Ik', 'heb', 'een', 'film', 'gezien'],
              translation: 'I have seen a film'
            }
          ],
          writing: [
            {
              prompt: 'Write about something you did last week'
            }
          ],
          speaking: [
            {
              prompt: 'Tell about your last vacation',
              text: 'Op mijn laatste vakantie...'
            }
          ]
        }
      }
    ],
    B2: [
      {
        id: 'nl-b2-1',
        title: 'Complex Sentences',
        vocabulary: ['hoewel', 'omdat', 'daarom', 'waardoor', 'ondanks'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Ik ga naar buiten, ___ het regent.',
              answer: 'hoewel',
              options: ['hoewel', 'omdat', 'daarom']
            }
          ],
          wordCombination: [
            {
              words: ['Omdat', 'het', 'was', 'moe', 'ik', 'ging', 'ik', 'slapen', 'laat'],
              correctOrder: ['Omdat', 'ik', 'moe', 'was', 'ging', 'ik', 'laat', 'slapen'],
              translation: 'Because I was tired, I went to sleep late'
            }
          ],
          writing: [
            {
              prompt: 'Write an opinion about environmental issues'
            }
          ],
          speaking: [
            {
              prompt: 'Express a complex opinion',
              text: 'Hoewel ik begrijp dat...'
            }
          ]
        }
      }
    ]
  },
  finnish: {
    A1: [
      {
        id: 'fi-a1-1',
        title: 'Basic Greetings',
        vocabulary: ['Hei', 'Moi', 'Kiitos', 'Ole hyvä', 'Näkemiin'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Hyvää ___, mitä kuuluu?',
              answer: 'päivää',
              options: ['päivää', 'yötä', 'huomenta']
            }
          ],
          wordCombination: [
            {
              words: ['Minun', 'on', 'nimeni', 'Matti'],
              correctOrder: ['Minun', 'nimeni', 'on', 'Matti'],
              translation: 'My name is Matti'
            }
          ],
          writing: [
            {
              prompt: 'Introduce yourself in Finnish'
            }
          ],
          speaking: [
            {
              prompt: 'Say: "Hello, nice to meet you"',
              text: 'Hei, hauska tavata'
            }
          ]
        }
      }
    ],
    A2: [
      {
        id: 'fi-a2-1',
        title: 'Daily Life',
        vocabulary: ['työskennellä', 'syödä', 'nukkua', 'lukea', 'katsoa'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Minä ___ Helsingissä.',
              answer: 'asun',
              options: ['asun', 'syön', 'nukun']
            }
          ],
          wordCombination: [
            {
              words: ['Minä', 'kahvia', 'joka', 'juon', 'aamu'],
              correctOrder: ['Minä', 'juon', 'kahvia', 'joka', 'aamu'],
              translation: 'I drink coffee every morning'
            }
          ],
          writing: [
            {
              prompt: 'Write about your daily routine'
            }
          ],
          speaking: [
            {
              prompt: 'Describe your typical day',
              text: 'Joka päivä minä herään...'
            }
          ]
        }
      }
    ],
    B1: [
      {
        id: 'fi-b1-1',
        title: 'Past Tense',
        vocabulary: ['oli', 'meni', 'teki', 'näki', 'sanoi'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Eilen minä ___ kauppaan.',
              answer: 'menin',
              options: ['menin', 'menen', 'mennä']
            }
          ],
          wordCombination: [
            {
              words: ['Minä', 'olen', 'Suomessa', 'asunut', 'viisi', 'vuotta'],
              correctOrder: ['Minä', 'olen', 'asunut', 'Suomessa', 'viisi', 'vuotta'],
              translation: 'I have lived in Finland for five years'
            }
          ],
          writing: [
            {
              prompt: 'Write about something you did last month'
            }
          ],
          speaking: [
            {
              prompt: 'Tell about your last summer',
              text: 'Viime kesänä minä...'
            }
          ]
        }
      }
    ],
    B2: [
      {
        id: 'fi-b2-1',
        title: 'Conditionals',
        vocabulary: ['jos', 'vaikka', 'koska', 'siksi', 'jotta'],
        exercises: {
          fillInBlank: [
            {
              sentence: 'Jos minulla ___ aikaa, matkustaisin enemmän.',
              answer: 'olisi',
              options: ['olisi', 'on', 'oli']
            }
          ],
          wordCombination: [
            {
              words: ['Jos', 'tietänut', 'olisin', 'olisin', 'kertonut', 'sinulle'],
              correctOrder: ['Jos', 'olisin', 'tietänut', 'olisin', 'kertonut', 'sinulle'],
              translation: 'If I had known, I would have told you'
            }
          ],
          writing: [
            {
              prompt: 'Write about what you would do with unlimited resources'
            }
          ],
          speaking: [
            {
              prompt: 'Express a hypothetical situation',
              text: 'Jos voisin...'
            }
          ]
        }
      }
    ]
  }
};

export default lessons;
