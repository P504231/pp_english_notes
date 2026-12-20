// Central Knowledge Registry for all 9 SSC CGL English Grammar Modules (60 Rules)

export const CHAPTERS = [
  { id: 'mod-1', number: 1, title: 'Subject–Verb Agreement & Determiners', color: '#4f46e5', description: 'Rules 1–8: Indefinite pronouns, Each/Every, Distributives, Both, Proximity, Fractions & Many a.' },
  { id: 'mod-2', number: 2, title: 'Nouns, Apostrophe & Superfluous Terms', color: '#0284c7', description: 'Rules 9–15: Numeral units, Compound nouns, Joint/Separate apostrophe, Uncountables & Redundancies.' },
  { id: 'mod-3', number: 3, title: 'Pronouns & Relative Pronouns', color: '#0d9488', description: 'Rules 16–24: Case parallelism, It is I, Than, Each other, One of, Who/Whom, One’s & 2-3-1 / 1-2-3.' },
  { id: 'mod-4', number: 4, title: 'Tenses & Conditional Sentences', color: '#059669', description: 'Rules 25–29: Present/Past conditionals, had had, Simple Past vs Present Perfect, It is high time & Wishes.' },
  { id: 'mod-5', number: 5, title: 'Modals, Gerunds, Participles & Infinitives', color: '#d97706', description: 'Rules 30–38: Modal rules, Should, Had better, Used to, With a view to, Possessive + Gerund & Bare Infinitive.' },
  { id: 'mod-6', number: 6, title: 'Confusing Verbs, Auxiliaries & Stative Verbs', color: '#ea580c', description: 'Rules 39–43: Lie/Lay, Hang, Rise/Raise, Noun/Verb pairs, Separate auxiliaries & Stative verbs.' },
  { id: 'mod-7', number: 7, title: 'Adjectives, Adverbs & Inversion', color: '#dc2626', description: 'Rules 44–51: Comparatives, Multipliers, Enough, Very/Much, Too much/Much too, MPT & Inversion.' },
  { id: 'mod-8', number: 8, title: 'Articles', color: '#9333ea', description: 'Rules 52–55: Proper nouns, Superlatives/Ordinals, Single vs Double article & Omissions.' },
  { id: 'mod-9', number: 9, title: 'Conjunctions & High-Yield Prepositions', color: '#e11d48', description: 'Rules 56–60: Until/Unless/Whether, Since/For, Transitive verbs, Between/Among, In/Into & Fixed prepositions.' },
];

export const TOPICS = [
  // Module 1
  {
    id: 'indefinite-each-distributives',
    chapterId: 'mod-1',
    title: 'Indefinite Pronouns, Each/Every & Distributives (Rules 1–4)',
    aliases: ['Indefinite Pronouns', 'Each vs Every', 'Either Neither', 'Both', 'Question Tags'],
    summary: 'Singular verb/possessive rules for Everybody/Nothing, Each vs Every, Either/Neither/None, and positive-only Both.',
    subtopics: ['Rule 1: Indefinite Pronouns', 'Rule 2: Each vs Every', 'Rule 3: Either/Neither/Any/None', 'Rule 4: Both'],
    content: [
      {
        heading: 'Rule 1: Indefinite Pronouns (Everybody, Everything, Nobody, Nothing)',
        lead: 'All -body/-one (persons) and -thing (things) pronouns are strictly singular and take a Singular Verb + Singular Possessive (his when gender is unspecified).',
        points: [
          { label: 'Nothing/Nobody + but (except) + Plural Noun', text: 'Here "but" acts as a preposition, so the verb agrees with Nothing/Nobody (singular). Match Nobody to persons and Nothing to things.' },
          { label: 'Never Before a Noun', text: 'Do not place a pronoun directly before a noun (Everyone section ✗ → Every section ✓).' },
          { label: 'Question Tags', text: '-body/-one takes plural "they" + plural verb; -thing takes "it". Nobody/Nothing are negative → positive tag (Nobody was present, were they?).' }
        ],
        examples: [
          { wrong: 'Everybody are ready to do their work.', right: 'Everybody is ready to do his work.' },
          { wrong: 'Nothing but some students were present.', right: 'Nobody but some students was present.' }
        ]
      },
      {
        heading: 'Rule 2: Each vs. Every | Rule 3: Distributives | Rule 4: Both',
        table: {
          headers: ['Determiner', 'Scope / Usage', 'Verb & Pairing Rule', 'Classic Exam Example'],
          rows: [
            ['Each', '2 or >2 (pronoun/adjective); emphasizes individuals', 'Singular Verb + his; Each of + the + Plural Noun + Singular Verb', 'Each of the girls was present.'],
            ['Every', '>2 only (adjective only; never before "of")', 'Singular Verb + his; collective sense', 'Every part of the banana tree is used.'],
            ['Either / Neither', 'Strictly for 2 (Either +, Neither −)', 'Singular Verb; "Neither of the two" is valid', 'Neither of the two students did the work.'],
            ['Any / None', 'Strictly for >2 (Any +, None −)', 'SSC convention: None takes Singular Verb', 'None of the three sons came.'],
            ['Both', 'Plural (2 only); POSITIVE sentences only', 'Plural Verb; pairs strictly with "and" (never "as well as")', 'Replace "Both...not" → "Neither of them went."']
          ]
        },
        callout: 'Mains Trap: Never just delete "not" in a negative "Both" sentence (that reverses meaning). Replace "Both of them did not go" with "Neither of them went."'
      }
    ],
    facts: [
      { type: 'Formula', q: 'What verb and question tag go with "Nobody" in "Nobody was present, ___?"', a: 'Singular verb (was), but positive plural question tag: "were they?"' },
      { type: 'Difference', q: 'How do Each and Every differ before "of the + Plural Noun"?', a: 'Each can be used before "of" (Each of the girls was present); Every is an adjective only and can never precede "of".' },
      { type: 'Trap', q: 'Correct: "Both of them did not go to the cinema."', a: '"Neither of them went to the cinema." (Both is positive-only; replace Both...not with Neither).' }
    ]
  },
  {
    id: 'proximity-qualifiers-fractions-many',
    chapterId: 'mod-1',
    title: 'Proximity, Qualifiers, Fractions & Many a (Rules 5–8)',
    aliases: ['Rule of Proximity', 'Correlative Conjunctions', 'Prepositional Phrases', 'Fractions', 'Many a', 'More than one'],
    summary: 'Nearest-subject agreement for Either...or, Noun1+Prep+Noun2, Fractions after "of", and Many a / More than one.',
    subtopics: ['Rule 5: Rule of Proximity', 'Rule 6: Main Subject vs Qualifier', 'Rule 7: Fractions & Percentages', 'Rule 8: Many / More than one'],
    content: [
      {
        heading: 'Rule 5: Correlative Conjunctions & Rule of Proximity',
        lead: 'With Either...or, Neither...nor, and Not only...but also, the verb and possessive agree with the nearest subject.',
        points: [
          { label: 'Prepositional Trap', text: 'In "neither the colour nor the size of the clothes", the nearer main subject is "size" (singular) → suits.' },
          { label: 'Splitting but...also', text: '"Not only Ram but his friends were also present" is valid.' },
          { label: 'Standalone Neither of...', text: 'Fix the main verb to singular (Neither of the scout leaders knows how to trap... or how to prepare...).' }
        ],
        examples: [
          { wrong: 'Neither the colour or the size of the clothes suit me.', right: 'Neither the colour nor the size of the clothes suits me.' }
        ]
      },
      {
        heading: 'Rule 6: Main Subject vs. Qualifier | Rule 7: Fractions',
        points: [
          { label: 'Rule 6 (Noun 1 + Prep + Noun 2)', text: 'Verb agrees with Noun 1 (before the first preposition), never with objects inside prepositional phrases. Collective noun + of + plural noun (a flock of birds) → singular verb.' },
          { label: 'Rule 7 (Fractions Exception)', text: 'Fraction + of + Singular Noun → Singular Verb | Fraction + of + Plural Noun/Pronoun → Plural Verb. Numerator ≥ 2 requires plural denominator (two-thirds, never two-third).' }
        ],
        examples: [
          { wrong: 'A letter of recommendation from the Principal and the Head have helped him.', right: '...has helped him.' },
          { wrong: 'Two-third of the pillar have rotted away.', right: 'Two-thirds of the pillar has rotted away.' }
        ]
      },
      {
        heading: 'Rule 8: Many, Many a, More than one',
        table: {
          headers: ['Determiner Pattern', 'Noun Form', 'Verb Form'],
          rows: [
            ['Many / A great many / A good many / A number of', 'Plural Noun', 'Plural Verb'],
            ['Many a / Many an', 'Singular Noun', 'Singular Verb'],
            ['More than one', 'Singular Noun', 'Singular Verb'],
            ['More than two', 'Plural Noun', 'Plural Verb'],
            ['More + Plural Noun + than one', 'Plural Noun', 'Plural Verb']
          ]
        }
      }
    ],
    facts: [
      { type: 'Formula', q: 'What noun and verb follow "Many a" vs. "More + Plural Noun + than one"?', a: 'Many a + Singular Noun + Singular Verb; More + Plural Noun + than one + Plural Verb.' },
      { type: 'Trap', q: 'In "Two-thirds of the pillar ___ rotted away", which verb fits?', a: 'has (singular) — fractions agree with the noun AFTER "of" (pillar), and numerator ≥ 2 requires "thirds".' }
    ]
  },

  // Module 2
  {
    id: 'numeral-repeated-fractional-nouns',
    chapterId: 'mod-2',
    title: 'Numeral Units, Repeated Nouns & Fractional Units (Rules 9–11)',
    aliases: ['Numeral Units', 'Noun Preposition Noun', 'Fractional Units', 'One and a half'],
    summary: 'Five thousand vs thousands of, day by day, pile on pile, and one and a half hours vs an hour and a half.',
    subtopics: ['Rule 9: Numeral Units', 'Rule 10: Noun + Prep + Same Noun', 'Rule 11: Fractional Units'],
    content: [
      {
        heading: 'Rules 9, 10 & 11 Quick Reference',
        table: {
          headers: ['Rule / Pattern', 'Structure', 'Example'],
          rows: [
            ['Definite Numeral + Unit + Noun', 'Singular Unit (acts as adjective)', 'five thousand rupees, two dozen eggs (no -s, no of)'],
            ['Indefinite Unit + of + Plural Noun', 'Plural Unit (acts as noun)', 'thousands of rupees, hundreds of people'],
            ['Noun + Preposition + Same Noun', 'Both singular + Singular Verb', 'woman after woman, day by day, pile on pile of books was'],
            ['One/Two + and a half + Noun', 'Plural Noun + Plural Verb', 'One and a half years have passed.'],
            ['A/An + Noun + and a half', 'Singular Noun + Singular Verb', 'An hour and a half has passed.']
          ]
        },
        examples: [
          { wrong: 'She donated five thousands rupees.', right: 'She donated five thousand rupees.' },
          { wrong: 'Piles on piles of books were arranged.', right: 'Pile on pile of books was arranged.' },
          { wrong: 'One and a half years has passed.', right: 'One and a half years have passed.' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'Compare "One and a half years ___" vs. "A year and a half ___".', a: 'One and a half years HAVE passed (plural); A year and a half HAS passed (singular).' },
      { type: 'Trap', q: 'Why is "two dozen eggs" preferred over "two dozens of eggs"?', a: 'A definite numeral before a unit makes the unit an adjective (singular, no -s, no of).' }
    ]
  },
  {
    id: 'compound-apostrophe-uncountables',
    chapterId: 'mod-2',
    title: 'Compound Nouns, Apostrophe, Uncountables & Redundancy (Rules 12–15)',
    aliases: ['Compound Nouns', 'Apostrophe', 'Joint Possession', 'Uncountable Nouns', 'Superfluous Expressions'],
    summary: 'Sisters-in-law vs sister-in-law’s, somebody else’s, brick/equipment/personnel & fixed noun forms.',
    subtopics: ['Rule 12: Compound Nouns', 'Rule 13: Apostrophe Rules', 'Rule 14: Uncountable & Collective', 'Rule 15: Superfluous Expressions'],
    content: [
      {
        heading: 'Rule 12: Compound Nouns — Plural vs. Possessive',
        points: [
          { label: 'Pluralization', text: 'Add -s/-es to the root word: sons-in-law, passers-by, lookers-on, maid-servants, step-daughters, book fairs, spoonfuls, members of Parliament, girl students, men-of-war.' },
          { label: 'Possessive (’s)', text: 'Always attach ’s to the LAST word: sister-in-law’s, sisters-in-law’s, commander-in-chief’s.' },
          { label: 'Man/Woman Traps', text: 'Man/Woman + Profession → pluralize BOTH (men-servants, women-doctors). Man/Woman + feeling → pluralize SECOND only (man-haters, woman-lovers). Also: have-nots, whereabouts.' }
        ]
      },
      {
        heading: 'Rule 13: Apostrophe (’s) Rules',
        points: [
          { label: 'Indefinite Pronoun + else', text: 'Attach ’s only to "else": somebody else’s (never somebody’s else).' },
          { label: 'No Double Apostrophe', text: 'Replace one consecutive ’s with "of": Ram’s uncle’s friend ✗ → Friend of Ram’s uncle ✓. Two apostrophes joined by and/or are valid.' },
          { label: 'Joint vs. Separate Possession', text: 'Joint possession: ’s on the SECOND noun only (Ram and Sita’s house). Separate possession: ’s on BOTH nouns (Mala’s and Priya’s accounts).' }
        ]
      },
      {
        heading: 'Rule 14: Uncountables | Rule 15: Superfluous & Fixed Forms',
        points: [
          { label: 'Uncountable / Inherently Plural', text: 'Brick (building material) & Equipment = uncountable (never bricks/equipments; tools is countable). Personnel (staff) = plural (never personnels) vs. Personal (adj). Authority (power) vs. Authorities (officials).' },
          { label: 'Drop Redundant Modifiers', text: 'blunder (no big/mistake), mob (no angry), cousin (no brother/sister when gender is clear).' },
          { label: 'Fixed Exam Forms', text: 'pass marks (not passing marks), link road (not linking road), pickpocket (not pickpocketer), signature (handwritten name; sign = symbol), coward (noun; never coward person) vs. cowardly (adj) vs. cowardice (abstract noun).' }
        ],
        examples: [
          { wrong: 'The train carried army personnels and equipments.', right: 'The train carried army personnel and equipment.' },
          { wrong: 'Put your sign on the document; he is a coward person.', right: 'Put your signature on the document; he is a coward.' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'Compare joint possession vs. separate possession with apostrophes.', a: 'Joint: ’s on second noun only (Mala and Priya’s joint account). Separate: ’s on both nouns (Mala’s and Priya’s accounts).' },
      { type: 'Trap', q: 'What is the difference between coward, cowardly, and cowardice?', a: 'coward = noun (he is a coward); cowardly = adjective (a cowardly act); cowardice = abstract noun.' }
    ]
  },

  // Module 3
  {
    id: 'personal-pronoun-cases',
    chapterId: 'mod-3',
    title: 'Personal Pronoun Cases, It is I, Than & Reciprocals (Rules 16–20)',
    aliases: ['Possessive Adjective', 'Possessive Pronoun', 'Objective Case', 'It is I', 'Than', 'Each other vs One another'],
    summary: 'my vs mine, case after let/prepositions, It is I who am, comparison after than, and each other vs one another.',
    subtopics: ['Rule 16: my vs mine', 'Rule 17: Case Parallelism & Reflexive', 'Rule 18: It is + Subjective', 'Rule 19: Case after Than', 'Rule 20: Reciprocals'],
    content: [
      {
        heading: 'Rules 16–20: Core Pronoun Case Rules',
        points: [
          { label: 'Rule 16 (Possessive Adj vs Pronoun)', text: 'Possessive Adjectives (my, our, your, his, her, its, their) need a following noun. Possessive Pronouns (mine, ours, yours, his, hers, theirs) stand alone.' },
          { label: 'Rule 17 (Prepositions/Let & Reflexive)', text: 'Prepositions (for, between) and verbs (let, ordered) always take Objective Case (me, him, her, us, them). A Reflexive Pronoun (myself, himself) can never be the subject.' },
          { label: 'Rule 18 (It is / It was + Subjective)', text: 'Use Subjective Case (I, he, she, we, they) after dummy "It is/was". In "It is I who ___", verb agrees with I (am). In supposition, match case: If I were he.' },
          { label: 'Rule 19 (After Than)', text: 'Compare equal cases: Subject vs Subject → Subjective (He is better than I). Non-living object (chocolates) cannot be compared with a person → I like chocolates more than he.' },
          { label: 'Rule 20 (Reciprocal Pronouns)', text: 'Each other = 2 (implied pairs like "his knees"); One another = >2.' }
        ],
        examples: [
          { wrong: 'These books are for you and I; Ram and myself will go.', right: 'These books are for you and me; Ram and I will go.' },
          { wrong: 'It is me who is to blame; if I were him, I’d help.', right: 'It is I who am to blame; if I were he, I’d help.' },
          { wrong: 'His knees knocked against one another.', right: 'His knees knocked against each other.' }
        ]
      }
    ],
    facts: [
      { type: 'Formula', q: 'Which case follows "It is / It was" and prepositions like "between"?', a: 'It is / It was → Subjective Case (It is I who am). Between / for / let → Objective Case (between you and me).' },
      { type: 'Trap', q: 'Correct: "I like chocolates more than him."', a: '"I like chocolates more than he." (You cannot compare chocolates with a person; compare Subject I with Subject he).' }
    ]
  },
  {
    id: 'relative-pronouns-one-arrangement',
    chapterId: 'mod-3',
    title: 'Relative Pronouns, Who/Whom, One’s & 2–3–1 Rule (Rules 21–24)',
    aliases: ['One of', 'Only one of', 'Who vs Whom', 'One’s', '2-3-1 Rule', '1-2-3 Rule'],
    summary: 'Antecedent agreement for One of vs Only one of, Who vs Whom pairing shortcut, One’s vs His, and 2-3-1 / 1-2-3 order.',
    subtopics: ['Rule 21: One of / Only one of', 'Rule 22: Who vs Whom', 'Rule 23: One / One’s / Ones', 'Rule 24: 2-3-1 vs 1-2-3'],
    content: [
      {
        heading: 'Rule 21: One of vs. Only one of vs. One of our only',
        table: {
          headers: ['Pattern', 'Verb & Possessive', 'Example'],
          rows: [
            ['One of + Plural Noun (no relative pronoun)', 'Singular Verb', 'One of the boys is absent.'],
            ['One of + Plural Noun + who/which/that', 'Plural Verb (+ their)', 'One of our officers who are alert.'],
            ['Only one of + Plural Noun + that', 'Singular Verb (+ his)', 'Only one of our officers that is alert.'],
            ['One of our only + Plural Noun + who', 'Plural Verb', 'One of our only officers who are alert.']
          ]
        }
      },
      {
        heading: 'Rules 22–24: Who/Whom, One’s & Pronoun Arrangement',
        points: [
          { label: 'Rule 22 (Who vs Whom Shortcut)', text: 'Who = Subject; Whom = Object (always "whom" right after a preposition: by whom, with whom). Pair every Subject with its finite Verb (ignore infinitives): unpaired verb left → who; all paired → whom.' },
          { label: 'Rule 23 (One, One’s, Ones)', text: 'General "one" (= anyone) → possessive one’s, reflexive oneself. Numeral "One of the + Plural Noun" → possessive his (never one’s/their). "Ones" = plural pronoun (the red ones).' },
          { label: 'Rule 24 (2–3–1 vs 1–2–3)', text: 'Normal singular: 2–3–1 (You, he and I). Confessional/guilt OR any plural pronoun (we, you, they): 1–2–3 (I, you and he). Possessive priority: 1st > 2nd > 3rd (any group with I/we → our; you + 3rd → your).' }
        ],
        examples: [
          { wrong: 'He is the man whom everybody thought has stolen the purse.', right: '...who everybody thought has stolen the purse.' },
          { wrong: 'One should do his duty; one of the boys forgot one’s book.', right: 'One should do one’s duty; one of the boys forgot his book.' },
          { wrong: 'You, he and I are responsible for the mistake.', right: 'I, you and he are responsible for the mistake.' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'What verb follows "One of the boys who..." vs "Only one of the boys that..."?', a: 'One of the boys who → Plural Verb (are); Only one of the boys that → Singular Verb (is).' },
      { type: 'Formula', q: 'When do you use 2–3–1 vs. 1–2–3 pronoun order?', a: 'Normal singular = 2–3–1 (You, he and I). Confessional/guilt OR plural pronouns = 1–2–3 (I, you and he).' }
    ]
  },

  // Module 4
  {
    id: 'conditionals-tenses-wishes',
    chapterId: 'mod-4',
    title: 'Conditionals, Past Markers, High Time & Wishes (Rules 25–29)',
    aliases: ['Conditionals', 'Type 2', 'Type 3', 'had had', 'Simple Past', 'It is high time', 'I wish'],
    summary: 'Zero double-future rule, Type 2 vs Type 3 conditionals, double had, specific past markers & imaginary were.',
    subtopics: ['Rule 25: Present/Future Conditionals', 'Rule 26: Type 2 & 3 + had had', 'Rule 27: Simple Past vs Present Perfect', 'Rules 28–29: High Time & Wishes'],
    content: [
      {
        heading: 'Rules 25–26: Conditional Formulas',
        table: {
          headers: ['Conditional Type', 'If / Subordinate Clause', 'Main (Principal) Clause'],
          rows: [
            ['Type 1 (Open Future)', 'If / Unless / When + Simple Present (V1/V5)', 'Subject + will/shall + V1 (no double future!)'],
            ['Type 2 (Unlikely)', 'If + Subject + V2 (or were)', 'Subject + would + V1'],
            ['Type 3 (Unreal Past)', 'If + Subject + had + V3 (use "had had" for possession)', 'Subject + would/should/might + have + V3']
          ]
        },
        callout: 'Principal Clause Precedence: Always adjust the "if" clause to match the main clause. Example: "If we had had Mohan in our team, we would have won."'
      },
      {
        heading: 'Rules 27–29: Past Time Markers, High Time & Wishes',
        points: [
          { label: 'Rule 27 (Specific Past Markers)', text: 'yesterday, last night, 2 years ago, or historical facts → Simple Past (V2) only (never Present Perfect or standalone Past Perfect).' },
          { label: 'Rule 28 (It is time / high time / about time)', text: 'With Subject + Verb → Simple Past (V2): It is high time we painted our house. Directly with "to" → to + V1: It is time to go.' },
          { label: 'Rule 29 (I wish / as if / as though)', text: 'Always take Simple Past (V2) and plural "were" (never "was") for all subjects, even when the main clause is Simple Present.' }
        ],
        examples: [
          { wrong: 'He has left for London last night; Newton has discovered gravity.', right: 'He left for London last night; Newton discovered gravity.' },
          { wrong: 'He behaves as if he knows everything / was my boss.', right: 'He behaves as if he knew everything / were my boss.' }
        ]
      }
    ],
    facts: [
      { type: 'Formula', q: 'Why is "had had" used in "If we had had Mohan in our team, we would have won"?', a: 'In Type 3 conditionals, the if-clause needs had + V3. When the main verb is "have" (possession), V3 of have is "had", producing "had had".' },
      { type: 'Formula', q: 'Which tense follows "It is high time + Subject" and "as if / as though"?', a: 'Simple Past (V2), and always plural "were" (never "was") for imaginary states.' }
    ]
  },

  // Module 5
  {
    id: 'modals-used-to-better',
    chapterId: 'mod-5',
    title: 'Modals, Should, Had Better & Used to (Rules 30–33)',
    aliases: ['Modal Verbs', 'Should', 'Had better', 'Used to'],
    summary: 'Bare V1 after modals, redundancy traps, conditional Should, Had better, and 3 distinct roles of Used to.',
    subtopics: ['Rule 30: Modal Redundancies', 'Rule 31: Should', 'Rule 32: Ought to/Must/Had better', 'Rule 33: 3 Roles of Used to'],
    content: [
      {
        heading: 'Rules 30–32: Modals & Redundancy Traps',
        points: [
          { label: 'Rule 30 (Core Structure)', text: 'All modals take bare V1 (never to+V1, V3, or bare adjective; insert "be" before adjectives: should be honest). Never pair can/could with able/capable, or may/might with possible/possibly/likely.' },
          { label: 'Rule 31 (Should)', text: 'Conditional inversion: Should + Subject + V1 (= If). Past unfulfilled duty: should + have + V3. In Narration, "shall" becomes "should" for duty/advice, "would" for simple future.' },
          { label: 'Rule 32 (Had better)', text: 'Present-tense modal (= should) → always takes bare V1 (never V3, never to + V1).' }
        ],
        examples: [
          { wrong: 'He could not be able to attend; it may likely rain.', right: 'He could not attend; it may rain.' },
          { wrong: 'You had better gone / to stop taking medicines.', right: 'You had better go / stop taking medicines.' }
        ]
      },
      {
        heading: 'Rule 33: Three Roles of "Used to"',
        table: {
          headers: ['Role', 'Pattern', 'Example'],
          rows: [
            ['1. Modal (past habit)', 'Subject + used to + V1', 'He used to work hard.'],
            ['2. Adjective (accustomed to)', 'be/get + used to + Noun / Gerund (V-ing)', 'He is used to working hard.'],
            ['3. Passive Main Verb (utilized)', 'be + used + to + V1', 'Camels are used to carry loads.']
          ]
        }
      }
    ],
    facts: [
      { type: 'Difference', q: 'Compare "He used to work" vs. "He got used to working" vs. "Camels are used to carry".', a: '1) Past habit modal (V1); 2) Accustomed to adjective (V-ing); 3) Passive verb meaning utilized (to + V1).' },
      { type: 'Trap', q: 'Which verb form follows "had better"?', a: 'Bare infinitive (V1) without "to" — e.g., You had better go.' }
    ]
  },
  {
    id: 'gerunds-participles-bare-infinitive',
    chapterId: 'mod-5',
    title: 'Gerunds, Participles & Bare Infinitives (Rules 34–38)',
    aliases: ['Gerund', 'Participle', 'Bare Infinitive', 'With a view to', 'Insist on', 'Couldn’t help'],
    summary: 'With a view to + V-ing, Possessive + Gerund vs Objective + Participle, Make/Bid active vs passive & Help/See.',
    subtopics: ['Rule 34: Prepositional Phrases + V-ing', 'Rule 35: Possessive + Gerund', 'Rule 36: Insist on', 'Rules 37–38: Bare Infinitive'],
    content: [
      {
        heading: 'Rules 34–36: Gerunds & Participles',
        points: [
          { label: 'Rule 34 (to + Gerund)', text: 'With a view to, looking forward to, accustomed to → "to" is a preposition, so use Noun or Gerund (V-ing), never V1.' },
          { label: 'Rule 35 (Possessive vs Objective)', text: 'Possessive (my, his, her, Ram’s) + Gerund (V-ing as noun: Due to my being a newcomer; I don’t mind his staying late). Objective (me, him, her) + Participle (V-ing as adj: I saw him leaving).' },
          { label: 'Rule 36 (Insist)', text: 'Insist on + Possessive + Gerund for an action. Drop redundant obligation modals (should/must) inside "insist that" clauses.' }
        ]
      },
      {
        heading: 'Rules 37–38: Bare Infinitive (V1 Without "to")',
        points: [
          { label: 'Active vs Passive (Make/Bid)', text: 'Active: make/made, bid/bade, let, but (except), than take bare V1 (made him do chores; Let the boy do). Passive: was made TO + V1 / was bade TO + V1 take full "to + V1".' },
          { label: 'Help & See/Saw', text: 'Help → V1 OR to + V1 (never V-ing). See/Saw → V1 OR V-ing (never to + V1).' },
          { label: 'Couldn’t help / stop', text: 'Couldn’t help BUT + Bare V1 | Couldn’t help (no but) + V-ing | Couldn’t stop [oneself] FROM + V-ing.' }
        ],
        examples: [
          { wrong: 'The lady made her servant to do chores; he couldn’t help but shedding tears.', right: '...made her servant do chores; he couldn’t help but shed tears.' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'Compare "make/bid" in Active Voice vs. Passive Voice.', a: 'Active: bare V1 (He made me do it). Passive: full to + V1 (I was made to do it).' },
      { type: 'Formula', q: 'Which verb form follows "With a view to" and "Looking forward to"?', a: 'Gerund (V-ing) or a Noun — never V1.' }
    ]
  },

  // Module 6
  {
    id: 'confusing-verbs-auxiliaries-stative',
    chapterId: 'mod-6',
    title: 'Confusing Verbs, Auxiliaries & Stative Verbs (Rules 39–43)',
    aliases: ['Lie vs Lay', 'Hang', 'Rise vs Raise', 'Effect vs Affect', 'Stative Verbs', 'Separate Auxiliaries'],
    summary: 'V1-V2-V3 traps (Lie/Lay, Flow/Fly, Broadcast), -ce/-se pairs, separate auxiliaries & stative verbs.',
    subtopics: ['Rule 39: Confusing V1-V2-V3', 'Rule 40: Noun vs Verb Pairs', 'Rule 41: Separate Auxiliaries', 'Rules 42–43: Stative Verbs'],
    content: [
      {
        heading: 'Rule 39: High-Frequency Confusing Verb Forms',
        table: {
          headers: ['Verb Meaning', 'V1', 'V2', 'V3'],
          rows: [
            ['Lie (tell untruth)', 'lie', 'lied', 'lied'],
            ['Lie (rest/recline)', 'lie', 'lay', 'lain'],
            ['Lay (put/eggs/foundation)', 'lay', 'laid', 'laid'],
            ['Hang (execute) / Hang (suspend)', 'hang', 'hanged / hung', 'hanged / hung'],
            ['Rise (go up) / Raise (lift)', 'rise / raise', 'rose / raised', 'risen / raised'],
            ['Flow (water) / Fly (air)', 'flow / fly', 'flowed / flew', 'flowed / flown'],
            ['Find (locate) / Found (establish)', 'find / found', 'found / founded', 'found / founded'],
            ['Unchanging (never -ed)', 'broadcast, cast, cost, cut, telecast, forecast', 'Same', 'Same']
          ]
        }
      },
      {
        heading: 'Rules 40–43: Noun/Verb Pairs, Auxiliaries & Stative Verbs',
        points: [
          { label: 'Rule 40 (-ce = N, -se = V)', text: 'advice/advise, practice/practise, licence/license. Effect (N) vs Affect (V); Fallout (N) vs Fall out (phrasal V); Complaint (N) vs Complain (V). Revenge as V takes Reflexive + on.' },
          { label: 'Rule 41 (Separate Auxiliaries & Verbs)', text: 'Different subject numbers need separate auxiliaries (Two were killed and one was injured). Different auxiliaries needing different verb forms need both (has helped and will help).' },
          { label: 'Rules 42–43 (Stative Verbs)', text: 'Stative verbs (be, taste, smell, look, feel) take an Adjective (tasted sweet, not sweetly). Action verbs take an Adverb. No -ing for possession/perception (have/see/hear) unless meaning shifts to an action (having tea, seeing the PM, hearing a case). "Furniture needs to be polished."' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'State V1-V2-V3 for Lie (rest), Lay (put), and Hang (execute vs suspend).', a: 'Lie (rest): lie-lay-lain | Lay (put): lay-laid-laid | Hang (execute): hanged-hanged | Hang (suspend): hung-hung.' },
      { type: 'Trap', q: 'Correct: "The river has overflown its banks; this pen costed ten rupees."', a: '"The river has overflowed its banks; this pen cost ten rupees."' }
    ]
  },

  // Module 7
  {
    id: 'adjectives-adverbs-comparison',
    chapterId: 'mod-7',
    title: 'Comparatives, Enough, Very/Much & Too much (Rules 44–49)',
    aliases: ['Double Comparative', 'Twice as tall as', 'Enough', 'Very vs Much', 'Too much vs Much too', 'So vs Such'],
    summary: 'No double comparatives, comparatively + positive, two qualities of one person, enough placement & very/much.',
    subtopics: ['Rules 44–46: Comparatives', 'Rule 47: Enough', 'Rule 48: Very vs Much', 'Rule 49: Too much vs Much too'],
    content: [
      {
        heading: 'Rules 44–49: Adjective & Adverb Degree Traps',
        points: [
          { label: 'Rule 44 (No Double Degree)', text: 'Never use "more wiser" or "most smartest". "much better" is valid. Omit "the" before a superlative adverb (He behaved best).' },
          { label: 'Rule 45 (Comparatively & Multipliers)', text: 'Comparatively/Relatively + Positive Degree. Twice/Thrice/Two times + as + Positive + as (twice as tall as). Drop "equally" before as...as. Place "all" before demonstratives (all these mangoes). Money = uncountable (much); rupees = countable (many).' },
          { label: 'Rule 46 (Two Qualities of One Person)', text: 'Use more + Positive + than + Positive (never -er): She is more smart than beautiful.' },
          { label: 'Rule 47 (Enough)', text: 'Enough + Noun (enough money) | Positive Adjective + enough (tall enough).' },
          { label: 'Rule 48 (Very vs Much)', text: 'Very + Positive / V-ing (very shocking incident). Much + Comparative / V3 (much shocked person).' },
          { label: 'Rule 49 (Too much / Much too & So / Such)', text: 'Too much (Adj) + Noun | Much too (Adv) + Adjective (negative). So + Adj/Adv | Such + (a/an) + Noun (such an idiot).' }
        ],
        examples: [
          { wrong: 'He is twice taller than his brother; she is smarter than beautiful.', right: 'He is twice as tall as his brother; she is more smart than beautiful.' },
          { wrong: 'The task is too much difficult; he is so an idiot.', right: 'The task is much too difficult; he is such an idiot.' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'Compare "too much" vs. "much too" and "very" vs. "much".', a: 'too much + Noun; much too + Adjective. very + Positive/V-ing; much + Comparative/V3.' },
      { type: 'Formula', q: 'How do you compare two qualities of the same person?', a: 'more + Positive Degree + than + Positive Degree (e.g., more brave than wise).' }
    ]
  },
  {
    id: 'adverb-position-inversion',
    chapterId: 'mod-7',
    title: 'Adverb Position (MPT), Only & Inversion (Rules 50–51)',
    aliases: ['MPT Order', 'Only', 'Inversion', 'Adverbs of Frequency'],
    summary: 'Frequency adverb placement, Manner-Place-Time order, Only placement, and negative adverb inversion.',
    subtopics: ['Rule 50: Frequency, MPT & Only', 'Rule 51: Inversion'],
    content: [
      {
        heading: 'Rule 50: Position of Adverbs | Rule 51: Inversion',
        points: [
          { label: 'Adverbs of Frequency', text: 'always, often, never, seldom, rarely, hardly, scarcely go BEFORE the main verb (or between auxiliary and main verb).' },
          { label: 'MPT Order', text: 'Manner → Place → Time: "She sang beautifully (M) at the party (P) last night (T)."' },
          { label: 'Placement of "Only"', text: 'Place immediately before the word it modifies (The death of his only son; Only he spoke).' },
          { label: 'Inversion (Sentence Start Only)', text: 'Assertive sentence starting with negative/emphatic adverb (never, not, few, little, hardly, scarcely, too, so) → Adverb + Auxiliary + Subject + Main Verb.' }
        ],
        examples: [
          { wrong: 'Never he does help me; so hoarse his voice was...', right: 'Never does he help me; So hoarse was his voice...' }
        ]
      }
    ],
    facts: [
      { type: 'Formula', q: 'What is the standard order of Manner, Place, and Time adverbs?', a: 'MPT Order: Manner → Place → Time.' },
      { type: 'Formula', q: 'What structure is triggered when a sentence begins with "Never" or "Hardly"?', a: 'Inversion: Negative Adverb + Auxiliary Verb + Subject + Main Verb (e.g., Never does he help me).' }
    ]
  },

  // Module 8
  {
    id: 'articles-rules',
    chapterId: 'mod-8',
    title: 'Articles: Proper Nouns, Comparatives & Omissions (Rules 52–55)',
    aliases: ['Articles', 'The higher the cooler', 'Single vs Double Article', 'Omission of Articles'],
    summary: 'A Mr. Ram, the Shakespeare of India, parallel comparatives, single/double articles & fixed omissions.',
    subtopics: ['Rule 52: Proper Nouns', 'Rule 53: Superlatives & Comparatives', 'Rule 54: Single vs Double Article', 'Rule 55: Omissions'],
    content: [
      {
        heading: 'Rules 52–55: High-Yield Article Rules',
        points: [
          { label: 'Rule 52 (Proper Nouns)', text: 'Known proper noun = no article (Newton). A/An + proper noun = unknown person (A Mr. Ram). The + proper/role noun = qualities (the Shakespeare of India; The judge in him).' },
          { label: 'Rule 53 (Comparatives & Ordinals)', text: 'Superlatives & Ordinals take "the". Comparatives: with "than" → no the; with "of the two" → use "the"; parallel increase/decrease → The + Comp ..., the + Comp ... (The higher you go, the cooler you feel).' },
          { label: 'Rule 54 (Single vs Double Article)', text: 'One unit or one person holding two roles → article before FIRST noun only (a singer and artist; a cup and saucer). Two articles = two distinct people.' },
          { label: 'Rule 55 (Omissions)', text: 'No article in universal sense (Man is mortal), before languages (French vs The French = people), and in phrases: in detail, in confusion (vs in a dilemma), in problem, by bus/train, on fire.' }
        ],
        examples: [
          { wrong: 'The higher you go, cooler you feel.', right: 'The higher you go, the cooler you feel.' },
          { wrong: 'He is a singer and an artist; a cup and a saucer.', right: 'He is a singer and artist; a cup and saucer.' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'Compare "French" vs. "The French" and "in confusion" vs. "in a dilemma".', a: 'French = language, The French = French people. "in confusion" takes no article; "in a dilemma" takes "a".' },
      { type: 'Trap', q: 'What is the difference between "a singer and artist" vs "a singer and an artist"?', a: 'One article = one person with both roles; two articles = two different people.' }
    ]
  },

  // Module 9
  {
    id: 'conjunctions-since-for',
    chapterId: 'mod-9',
    title: 'Until/Unless/Whether & Since/For (Rules 56–57)',
    aliases: ['Until vs Unless', 'Whether vs If', 'Since vs For', 'Few doubts'],
    summary: 'Time vs condition, no "not" in until/unless, cloze polarity shortcut, and Since/For tense rules.',
    subtopics: ['Rule 56: Until, Unless, If, Whether', 'Rule 57: Since vs For'],
    content: [
      {
        heading: 'Rule 56: Until, Unless, If, Whether, That & Provided',
        points: [
          { label: 'Core Meanings', text: 'Until = time | Unless = condition (if + not) | If = condition OR doubt | Whether = doubt | That = certainty | Provided = condition.' },
          { label: 'No Double Negative', text: 'Never put "not" inside the until/unless clause (allowed in the main clause).' },
          { label: 'If + will & Or not', text: '"If + will" is wrong for condition, but valid for doubt (I don’t know if he will come). With "or not", use only "whether".' },
          { label: 'Few doubts vs A few doubts', text: 'Few doubts (near-zero = certainty) → that. A few doubts (some = uncertainty) → whether.' },
          { label: 'Cloze Polarity Shortcut', text: 'If/Provided = same polarity (+/+ or −/−); Unless = opposite polarity (+/−).' }
        ]
      },
      {
        heading: 'Rule 57: Since vs. For',
        points: [
          { label: 'Point vs Duration', text: 'Since = definite point (always singular: since 2014, since last week, since childhood). For = duration (for 4 hours, for the last two weeks).' },
          { label: 'Clause After Since', text: 'Simple Past (V2), never Past Perfect: "has been working since I left."' },
          { label: 'Tense Trap', text: 'Simple Continuous + since/for is wrong → use Perfect Continuous. "Time immemorial" never takes "for" (prefer "from" in fill-in-the-blanks).' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'Which conjunction pairs with "few doubts" vs. "a few doubts"?', a: 'Few doubts (certainty) → that; A few doubts (uncertainty) → whether.' },
      { type: 'Formula', q: 'Which tense follows "since" when used as a conjunction?', a: 'Simple Past (V2), never Past Perfect (e.g., He has been studying since I left).' }
    ]
  },
  {
    id: 'transitive-confusing-fixed-prepositions',
    chapterId: 'mod-9',
    title: 'Transitive Verbs, Confusing Pairs & Fixed Prepositions (Rules 58–60)',
    aliases: ['Transitive Verbs', 'Made of vs Made from', 'Between vs Among', 'In vs Into', 'Die of', 'Of vs Off'],
    summary: 'No preposition after discuss/despite/resemble, Made of/from, Between vs Among, In vs Into & Die/Dispose/Put out.',
    subtopics: ['Rule 58: Transitive Verbs', 'Rule 59: Confusing Pairs', 'Rule 60: Of vs Off & Fixed Prepositions'],
    content: [
      {
        heading: 'Rule 58: Transitive Verbs Taking NO Preposition',
        points: [
          { label: 'Verb vs Noun Trap', text: 'Transitive verbs take no preposition; their noun forms do: attack vs attack on | order vs order for | emphasise vs emphasis on.' },
          { label: 'Drop Superfluous Prepositions', text: 'describe / discuss (no about), await (no for), despite (no of), investigate / inspect (no into), violate (no against), invade (no on), resemble (no with/to — contrast: similar/identical/akin TO).' }
        ]
      },
      {
        heading: 'Rule 59: High-Yield Confusing Preposition Pairs',
        table: {
          headers: ['Pair', 'Usage Rule & Classic Examples'],
          rows: [
            ['Made of / Made from', 'of = physical/no basic change (iron, plastic) | from = chemical/irreversible (curd from milk, glass from sand)'],
            ['Beside / Besides', 'beside = next to | besides = in addition to'],
            ['Between / Among', 'Use BETWEEN even for >2 when items are named with "and" (between India, America and Russia), or with distinguish/difference/link/choose'],
            ['In / Into', 'in = same medium (swimming in the river) | into = change of medium/state (dived into the river; translate into English)'],
            ['Enter / Throw', 'Enter physical place = NO preposition (entered the room); figurative = enter into (an agreement). Throw always takes "in" (in the dustbin).']
          ]
        }
      },
      {
        heading: 'Rule 60: Of vs. Off & Fixed Prepositions',
        points: [
          { label: 'Die Prepositions', text: 'die of (disease, hunger, starvation) | die in (accident, violence) | die from (wound, injury, overeating) | die with (shame, grief) | die for (country). Contrast: suffer FROM.' },
          { label: 'Single "of" (despite separation)', text: 'dispose of, get rid of, rob of (by for thief), deprived of, devoid of.' },
          { label: 'Double "off"', text: 'switch off, take off, see off, ward off (contrast: rid OF).' },
          { label: 'Key Contrasts', text: 'Extinguish fire = put out / blow out (never put off = postpone, blow off = destroy). dispense with (not of/off). vexed with (a person) vs vexed at (a thing).' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'Distinguish between die of, die from, die in, and die for.', a: 'die of = disease/hunger | die from = wound/injury/overeating | die in = accident/violence | die for = country.' },
      { type: 'Trap', q: 'When is "between" used for more than two nouns?', a: 'When items are individually named and joined with "and" (between India, America and Russia) or after words like distinguish, difference, relationship, link.' }
    ]
  }
];

export const CHAPTER_MAP = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));
export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
