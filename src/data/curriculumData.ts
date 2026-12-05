import { Chapter, GrammarTopic, WritingModule, ReadingPassage } from '../types';

export const PROSE_CHAPTERS: Chapter[] = [
  {
    id: 'prose-1',
    title: 'A Letter to God',
    author: 'G.L. Fuentes',
    category: 'prose',
    number: 1,
    overview: 'A moving story of an unwavering, childlike faith in God by a hardworking Latin American farmer named Lencho whose crops are destroyed by a devastating hailstorm.',
    objectives: [
      'Understand the power of absolute, unquestioning faith.',
      'Analyze irony in literature through the post office employees’ act.',
      'Examine Lencho’s character as a symbol of simple, hardworking peasantry.'
    ],
    context: 'Set in a remote valley in Latin America where agriculture depends entirely on rain or snowfall.',
    explanation: 'Lencho’s cornfield needs rain. When a hailstorm destroys everything, he writes a letter asking God for 100 pesos. The postmaster and employees collect 70 pesos to preserve his faith. Lencho receives it but suspects them of stealing the rest.',
    stanzaOrParagraphs: [
      { heading: 'The Hailstorm', text: 'The field was white as salt. Every leaf was gone and the corn was totally destroyed.' },
      { heading: 'The Letter', text: 'Lencho wrote to God: "If you don’t help me, my family and I will go hungry this year."' },
      { heading: 'The Postmaster', text: 'Moved by his faith, the postmaster collected money from his employees to help him.' }
    ],
    vocabulary: [
      { word: 'Crest', meaning: 'Top of a hill' },
      { word: 'Amiable', meaning: 'Friendly and pleasant' },
      { word: 'Resolute', meaning: 'Purposeful and determined' }
    ],
    themes: ['Unwavering Faith', 'Human Empathy', 'Vulnerability of Agriculture'],
    characterAnalysis: [
      { name: 'Lencho', traits: ['Hardworking', 'Innocent', 'Religious'], description: 'A farmer with absolute faith in divine justice.' }
    ],
    literaryDevices: [{ device: 'Irony', explanation: 'The helpers are accused of theft by the person they helped.', example: 'Post office employees as a bunch of crooks.' }],
    ncertQuestions: [{ question: 'Why does Lencho write to God?', answer: 'To ask for 100 pesos after his crops were ruined by hail.' }],
    pyqs: [{ year: '2024', question: 'Explain the irony in A Letter to God.', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'Why did Lencho not suspect anyone else?', options: ['He only trusted God', 'He knew the postman', 'He was naive', 'He did not check'], answer: 'He only trusted God', explanation: 'Absolute faith leaves no room for human doubt.' }],
    mcqs: [
      { id: 101, question: 'Where was Lencho’s house?', options: ['Valley crest', 'High mountain', 'City center', 'River bank'], correctIndex: 0, explanation: 'On the crest of a low hill.' },
      { id: 102, question: 'What destroyed the crops?', options: ['Rain', 'Hailstorm', 'Wind', 'Drought'], correctIndex: 1, explanation: 'A massive hailstorm.' },
      { id: 103, question: 'How much money did he ask for?', options: ['50 pesos', '70 pesos', '100 pesos', '500 pesos'], correctIndex: 2, explanation: '100 pesos.' },
      { id: 104, question: 'How much was collected?', options: ['50', '70', '90', '100'], correctIndex: 1, explanation: '70 pesos.' },
      { id: 105, question: 'What did Lencho call the workers?', options: ['Angels', 'Crooks', 'Friends', 'Saints'], correctIndex: 1, explanation: 'A bunch of crooks.' }
    ],
    summary: 'A farmer’s absolute faith tested by nature and human kindness.'
  },
  {
    id: 'prose-2',
    title: 'Nelson Mandela: Long Walk to Freedom',
    author: 'Nelson Rolihlahla Mandela',
    category: 'prose',
    number: 2,
    overview: 'An excerpt from Mandela’s autobiography detailing South Africa’s historic transition to democracy and the end of apartheid.',
    objectives: ['Understand the struggle against apartheid.', 'Explore courage and freedom.', 'Analyze reconciliation over retaliation.'],
    context: 'May 10, 1994 inauguration in Pretoria.',
    explanation: 'Mandela reflects on decades of racial oppression, pays homage to freedom fighters, defines true courage, and emphasizes that the oppressor must be liberated just as surely as the oppressed.',
    stanzaOrParagraphs: [
      { heading: 'The Historic Dawn', text: '10th May dawned bright and clear with world leaders gathering in Pretoria.' },
      { heading: 'Twin Obligations', text: 'Every man has obligations to his family and to his community.' }
    ],
    vocabulary: [{ word: 'Apartheid', meaning: 'Racial segregation system' }, { word: 'Reconciliation', meaning: 'Restoring friendly relations' }],
    themes: ['Triumph of Liberty', 'Forgiveness', 'True Courage'],
    characterAnalysis: [{ name: 'Nelson Mandela', traits: ['Visionary', 'Resilient', 'Magnanimous'], description: 'Spent 27 years in prison to lead his nation to freedom.' }],
    literaryDevices: [{ device: 'Metaphor', explanation: 'Oppression as an abyss.', example: 'Long walk to freedom.' }],
    ncertQuestions: [{ question: 'What twin obligations does Mandela mention?', answer: 'Obligations to family and to people/country.' }],
    pyqs: [{ year: '2023', question: 'How did Mandela’s view of freedom change?', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'Why must the oppressor be liberated?', options: ['They are imprisoned by hatred', 'They broke laws', 'They need money', 'They asked for it'], answer: 'They are imprisoned by hatred', explanation: 'Prejudice traps the oppressor.' }],
    mcqs: [
      { id: 111, question: 'Date of inauguration?', options: ['10 May 1994', '15 Aug 1947', '26 Jan 1950', '11 June 1999'], correctIndex: 0, explanation: '10 May 1994.' },
      { id: 112, question: 'Terms as President?', options: ['One', 'Two', 'Three', 'Life'], correctIndex: 0, explanation: 'One term.' },
      { id: 113, question: 'What did jets demonstrate?', options: ['War', 'Loyalty to democracy', 'Speed', 'Air show'], correctIndex: 1, explanation: 'Military loyalty to democracy.' },
      { id: 114, question: 'Courage is:', options: ['No fear', 'Triumph over fear', 'Born with you', 'Foolishness'], correctIndex: 1, explanation: 'Triumph over fear.' },
      { id: 115, question: 'Anthems sung?', options: ['One', 'Two', 'Three', 'None'], correctIndex: 1, explanation: 'Two national anthems.' }
    ],
    summary: 'An inspiring testament to human endurance and the birth of a rainbow nation.'
  },
  {
    id: 'prose-3',
    title: 'Two Stories About Flying',
    author: 'Liam O’Flaherty & Frederick Forsyth',
    category: 'prose',
    number: 3,
    overview: 'Two gripping accounts of overcoming fear: a young seagull taking his first flight and a pilot flying through a stormy night.',
    objectives: ['Overcome fear and hesitation.', 'Appreciate instinct and courage in crisis.'],
    context: 'Part I: A timid seagull afraid of cliffs. Part II: Dakota pilot flying through black storm clouds.',
    explanation: 'Part I: Starving on the ledge, the young seagull is forced by hunger to dive, discovering his wings can fly. Part II: A pilot risks flying through a monstrous storm, guided mysteriously by a black aeroplane with no lights.',
    stanzaOrParagraphs: [
      { heading: 'His First Flight', text: 'His parents scolded and threatened him, but he was too terrified to leap until hunger drove him.' },
      { heading: 'The Black Aeroplane', text: 'The compass died, radio was dead, and storm clouds surrounded him like black mountains.' }
    ],
    vocabulary: [{ word: 'Brink', meaning: 'Edge of a cliff' }, { word: 'Monstrosity', meaning: 'Large terrifying thing' }],
    themes: ['Overcoming Fear', 'Instinct for Survival', 'Mystery and Faith'],
    characterAnalysis: [{ name: 'Young Seagull', traits: ['Fearful', 'Hesitant', 'Determined'], description: 'Learns courage through necessity.' }],
    literaryDevices: [{ device: 'Suspense', explanation: 'The mysterious black aeroplane pilot.', example: 'Who was the other pilot?' }],
    ncertQuestions: [{ question: 'Why was the young seagull afraid to fly?', answer: 'He believed his wings would never support him.' }],
    pyqs: [{ year: '2023', question: 'How did the young seagull overcome his fear?', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'What does the black aeroplane symbolize?', options: ['An alien ship', 'Mystery and guardian angel in crisis', 'A ghost plane', 'A weather balloon'], answer: 'Mystery and guardian angel in crisis', explanation: 'Symbolizes unexpected guidance when all instruments fail.' }],
    mcqs: [
      { id: 121, question: 'Author of Part I?', options: ['Liam O’Flaherty', 'Frederick Forsyth', 'G.L. Fuentes', 'Roald Dahl'], correctIndex: 0, explanation: 'Liam O’Flaherty.' },
      { id: 122, question: 'What forced the seagull to fly?', options: ['Hunger', 'Pushing', 'Wind', 'Mother’s call'], correctIndex: 0, explanation: 'Starving hunger.' },
      { id: 123, question: 'What was the pilot flying?', options: ['Boeing', 'Dakota DS 088', 'Spitfire', 'Helicopter'], correctIndex: 1, explanation: 'Old Dakota DS 088.' },
      { id: 124, question: 'Destination of pilot?', options: ['Paris to England', 'London to Rome', 'New York', 'Delhi'], correctIndex: 0, explanation: 'Paris to England.' },
      { id: 125, question: 'Were lights on the black plane?', options: ['Yes', 'No', 'Flashing', 'Red'], correctIndex: 1, explanation: 'No lights on its wings.' }
    ],
    summary: 'Courage is born when fear is confronted and conquered.'
  },
  {
    id: 'prose-4',
    title: 'From the Diary of Anne Frank',
    author: 'Anne Frank',
    category: 'prose',
    number: 4,
    overview: 'Excerpts from the diary of Anne Frank, a Jewish girl hiding from the Nazis in Amsterdam during World War II.',
    objectives: ['Understand the historical reality of the Holocaust.', 'Appreciate a young girl’s profound psychological maturity.'],
    context: 'Hiding in the Secret Annex during the Nazi occupation of Netherlands.',
    explanation: 'Anne decides to keep a diary named "Kitty" because "paper has more patience than people". She details her school life, her strict math teacher Mr. Keesing (whom she witty-punished by writing essays on talking), and her inner emotional world.',
    stanzaOrParagraphs: [
      { heading: 'Paper has more patience', text: 'Anne writes that since she has no true confidante, her diary will be her best friend.' },
      { heading: 'Mr. Keesing’s Punishment', text: 'For talking too much, Mr. Keesing gives her essays like "Quack, Quack, Quack, Said Mistress Chatterbox".' }
    ],
    vocabulary: [{ word: 'Confidant', meaning: 'Trusted person you share secrets with' }, { word: 'Incorrigible', meaning: 'Not able to be corrected' }],
    themes: ['Solitude and Friendship', 'Holocaust Resilience', 'Youthful Wit'],
    characterAnalysis: [{ name: 'Anne Frank', traits: ['Witty', 'Articulate', 'Reflective'], description: 'A precocious 13-year-old diarist.' }],
    literaryDevices: [{ device: 'Epistolary style', explanation: 'Written as diary entries addressed to Kitty.', example: 'Dear Kitty...' }],
    ncertQuestions: [{ question: 'Why does Anne want to keep a diary?', answer: 'Because she lacks a true close friend to confide in.' }],
    pyqs: [{ year: '2024', question: 'How did Anne justify her being a chatterbox in her essay?', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'What does Anne’s writing reveal about her character?', options: ['She was rebellious', 'She was mature, intelligent, and humorous', 'She hated school', 'She was lonely'], answer: 'She was mature, intelligent, and humorous', explanation: 'Her witty essays turned punishments into triumphs.' }],
    mcqs: [
      { id: 131, question: 'What did Anne name her diary?', options: ['Kitty', 'Katie', 'Kiran', 'Kathy'], correctIndex: 0, explanation: 'Kitty.' },
      { id: 132, question: 'Who was Mr. Keesing?', options: ['Principal', 'Math teacher', 'History teacher', 'Father'], correctIndex: 1, explanation: 'Math teacher.' },
      { id: 133, question: 'What was her third essay about?', options: ['Chatterbox', 'Incorrigible Chatterbox', 'Quack Quack Quack', 'Three Little Ducklings'], correctIndex: 3, explanation: 'Quack, Quack, Quack, Said Mistress Chatterbox.' },
      { id: 134, question: 'Age of Anne when she started diary?', options: ['10', '13', '15', '16'], correctIndex: 1, explanation: '13 years old.' },
      { id: 135, question: 'Who helped write the third poem?', options: ['San', 'Margot', 'Mother', 'Father'], correctIndex: 0, explanation: 'Her friend San who was good at poetry.' }
    ],
    summary: 'A poignant, immortal record of human spirit amid wartime persecution.'
  },
  {
    id: 'prose-5',
    title: 'Glimpses of India',
    author: 'Lucio Rodrigues, Lokesh Abrol, Arup Kumar Dutta',
    category: 'prose',
    number: 5,
    overview: 'Three distinct travelogue accounts highlighting the cultural heritage of Goa, Coorg, and Assam.',
    objectives: ['Explore diverse cultural landscapes of India.', 'Appreciate traditional Goan bakers, Coorgi martial bravery, and Assamese tea lore.'],
    context: 'Cultural diversity of India across three regions.',
    explanation: 'Part I (A Baker from Goa) describes Portuguese heritage and traditional village bakers (paders). Part II (Coorg) details coffee country, independent martial race, and cardamom forests. Part III (Tea from Assam) explores sprawling tea gardens and tea legends.',
    stanzaOrParagraphs: [
      { heading: 'Goan Baker', text: 'The jingling thud of the baker’s bamboo staff still heralds his morning arrival in Goan villages.' },
      { heading: 'Coorgi Bravery', text: 'Coorg, home to evergreen rainforests, spices, and fiercely independent warriors of Greek or Arabic descent.' }
    ],
    vocabulary: [{ word: 'Pader', meaning: 'Goan baker' }, { word: 'Kuppia', meaning: 'Long black coat worn by Coorgis' }],
    themes: ['Cultural Diversity', 'Traditional Heritage', 'Geographical Wonders'],
    characterAnalysis: [{ name: 'Goan Baker', traits: ['Nostalgic', 'Traditional', 'Prosperous'], description: 'Symbol of Portuguese culinary legacy.' }],
    literaryDevices: [{ device: 'Descriptive Imagery', explanation: 'Vivid descriptions of aroma and scenery.', example: 'Fragrance of freshly baked loaves.' }],
    ncertQuestions: [{ question: 'What is the baker called in Goa?', answer: 'Pader.' }],
    pyqs: [{ year: '2023', question: 'Describe the cultural significance of Coorg’s people and their origin.', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'Why are Goan bakers still nostalgic about the good old Portuguese days?', options: ['Portuguese bread was tastier', 'Baking was a highly profitable and respected profession', 'They miss Portugal', 'They hate modern bread'], answer: 'Baking was a highly profitable and respected profession', explanation: 'The profession was lucrative and central to village celebrations.' }],
    mcqs: [
      { id: 141, question: 'Where is Coorg located?', options: ['Karnataka', 'Kerala', 'Goa', 'Assam'], correctIndex: 0, explanation: 'Between Mysore and coastal Mangalore in Karnataka.' },
      { id: 142, question: 'What is the traditional Goan baker known as?', options: ['Pader', 'Baker', 'Chef', 'Bol'], correctIndex: 0, explanation: 'Pader.' },
      { id: 143, question: 'Famous beverage of Assam?', options: ['Coffee', 'Tea', 'Wine', 'Juice'], correctIndex: 1, explanation: 'Tea.' },
      { id: 144, question: 'Coorgis are said to be of which descent?', options: ['Greek or Arabic', 'Roman', 'British', 'Persian'], correctIndex: 0, explanation: 'Greek or Arabic.' },
      { id: 145, question: 'What is "Bol" in Goa?', options: ['Bread', 'Cake', 'Curry', 'Music'], correctIndex: 0, explanation: 'Sweet bread.' }
    ],
    summary: 'A vibrant celebration of India’s multicultural mosaic through Goa, Coorg, and Assam.'
  },
  {
    id: 'prose-6',
    title: 'Mijbil the Otter',
    author: 'Gavin Maxwell',
    category: 'prose',
    number: 6,
    overview: 'An entertaining account of Gavin Maxwell keeping an unusual pet otter named Mijbil in Kamusah, Iraq, and flying back to London.',
    objectives: ['Understand animal behavior and human-animal bonding.', 'Appreciate descriptive narrative travel writing.'],
    context: 'Marshy regions of Tigris in Iraq and flight to London.',
    explanation: 'Maxwell brings home an otter named Mijbil. Mij loves playing with water taps, marbles, and ping-pong balls. The story details the hilarious chaos of transporting Mij on an airplane to London in a box.',
    stanzaOrParagraphs: [
      { heading: 'Finding Mij', text: 'Mijbil was brought in a sack, resembling a medieval dragon with symmetrical brown velvet scales.' },
      { heading: 'The Plane Journey', text: 'When the box opened, Mij escaped inside the aircraft cabin, causing hilarious panic among passengers.' }
    ],
    vocabulary: [{ word: 'Flick', meaning: 'Quick light movement' }, { word: 'Hostile', meaning: 'Unfriendly' }],
    themes: ['Human-Animal Friendship', 'Exotic Pets', 'Adventure and Humor'],
    characterAnalysis: [{ name: 'Gavin Maxwell', traits: ['Patient', 'Observant', 'Animal Lover'], description: 'Caring author who builds deep bond with Mij.' }],
    literaryDevices: [{ device: 'Simile', explanation: 'Comparing otter to mythical creatures.', example: 'Resembling a small medieval dragon.' }],
    ncertQuestions: [{ question: 'What happened when the box was opened on the plane?', answer: 'Mij vanished out of the box, causing panic in the cabin.' }],
    pyqs: [{ year: '2024', question: 'How did Mijbil spend his time in London?', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'What does Maxwell’s experience with Mijbil teach us about wild animals?', options: ['They should be kept in cages', 'They possess unique intelligence and require specialized understanding', 'They make bad pets always', 'They are easy to transport'], answer: 'They possess unique intelligence and require specialized understanding', explanation: 'Otters have intense curiosity and water-play needs.' }],
    mcqs: [
      { id: 151, question: 'Where did Maxwell get Mijbil?', options: ['London', 'Tigris marshes, Iraq', 'Africa', 'India'], correctIndex: 1, explanation: 'Tigris marshes.' },
      { id: 152, question: 'What did Mijbil love playing with?', options: ['Marbles and water', 'Balls only', 'Food', 'Leash'], correctIndex: 0, explanation: 'Water taps and marbles.' },
      { id: 153, question: 'Airline used for flight?', options: ['British Airways', 'Air India', 'Tigris Airlines', 'Air Emirates'], correctIndex: 0, explanation: 'British airline to London.' },
      { id: 154, question: 'What did the otter resemble?', options: ['Dog', 'Cat', 'Small dragon', 'Beaver'], correctIndex: 2, explanation: 'Small medieval dragon.' },
      { id: 155, question: 'What startled air hostess?', options: ['Otter on her knee', 'Scream', 'Box opening', 'Water spill'], correctIndex: 0, explanation: 'Mij disappeared and reappeared near her feet.' }
    ],
    summary: 'A delightful memoir of an inquisitive otter and his human companion.'
  },
  {
    id: 'prose-7',
    title: 'Madam Rides the Bus',
    author: 'Vallikkannan',
    category: 'prose',
    number: 7,
    overview: 'The inspiring story of an 8-year-old village girl named Valli who harbors a deep desire to ride a bus to the nearest town.',
    objectives: ['Explore childhood curiosity and determination.', 'Understand maturity and worldly observations through a child’s eyes.'],
    context: 'A rural village setting in South India.',
    explanation: 'Valli saves every stray coin, meticulously calculates bus fares and timings, and embarks on a solo bus journey to town. On the way, she enjoys the scenery and refuses a polite stranger’s offer of a cold drink. On the return trip, she is heartbroken to see a dead cow that had earlier been running merrily.',
    stanzaOrParagraphs: [
      { heading: 'Valli’s Plan', text: 'Valli watched the bus pass every hour, noting every detail to orchestrate her secret journey.' },
      { heading: 'The Return Journey', text: 'She saw the same cow lying dead by the roadside, teaching her a sobering lesson about mortality.' }
    ],
    vocabulary: [{ word: 'Wistful', meaning: 'Having feeling of vague or regretful longing' }, { word: 'Haughty', meaning: 'Arrogantly superior' }],
    themes: ['Childhood Ambition', 'Curiosity', 'The Circle of Life and Death'],
    characterAnalysis: [{ name: 'Valli', traits: ['Courageous', 'Meticulous', 'Independent'], description: 'An 8-year-old girl with immense self-respect and determination.' }],
    literaryDevices: [{ device: 'Contrast', explanation: 'Joyful beginning vs. sorrowful cow ending.', example: 'The dead cow on the return trip.' }],
    ncertQuestions: [{ question: 'What was Valli’s deepest desire?', answer: 'To ride the bus between her village and the town.' }],
    pyqs: [{ year: '2023', question: 'How did Valli save money for her bus ride?', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'Why did Valli refuse the conductor’s offer of a cold drink?', options: ['She had no money', 'She was afraid of strangers and acted with strict self-reliance', 'She did not like cold drinks', 'She was in a hurry'], answer: 'She was afraid of strangers and acted with strict self-reliance', explanation: 'She saved every coin for the fare and avoided accepting favors.' }],
    mcqs: [
      { id: 161, question: 'How old was Valli?', options: ['7', '8', '10', '12'], correctIndex: 1, explanation: '8 years old.' },
      { id: 162, question: 'Fare for one way?', options: ['20 paise', '30 paise', '50 paise', '1 rupee'], correctIndex: 1, explanation: '30 paise one way.' },
      { id: 163, question: 'What shocked Valli on the return trip?', options: ['Bus breakdown', 'A dead cow', 'Lost money', 'Rainstorm'], correctIndex: 1, explanation: 'The cow she saw earlier was lying dead.' },
      { id: 164, question: 'What did the conductor call her?', options: ['Child', 'Madam', 'Valli', 'Girl'], correctIndex: 1, explanation: 'Madam.' },
      { id: 165, question: 'How long was the bus ride one way?', options: ['30 minutes', '45 minutes', '1 hour', '2 hours'], correctIndex: 1, explanation: '45 minutes.' }
    ],
    summary: 'A young girl’s courageous bus trip that opens her eyes to the poignant realities of life and death.'
  },
  {
    id: 'prose-8',
    title: 'The Sermon at Benares',
    author: 'Betty Friedan (Adapted)',
    category: 'prose',
    number: 8,
    overview: 'The story of Gautama Buddha achieving enlightenment and imparting his first sermon at Benares on overcoming grief.',
    objectives: ['Understand the universality of death and human sorrow.', 'Appreciate Buddha’s philosophical wisdom on letting go of grief.'],
    context: 'Ancient India, Kisa Gotami’s grief over her dead son.',
    explanation: 'Prince Siddhartha leaves luxury upon witnessing sickness, age, and death, becoming the Buddha. Kisa Gotami loses her only son and begs Buddha for medicine. Buddha asks her to bring a handful of mustard seeds from a house where no death has ever occurred. Failing to find such a house, she realizes death is common to all mortals.',
    stanzaOrParagraphs: [
      { heading: 'The Mustard Seed Task', text: 'Buddha tells Kisa Gotami to fetch mustard seeds from a home untouched by death.' },
      { heading: 'The Inevitability of Death', text: '“As ripe fruits are early in danger of falling, so mortals when born are always in danger of death.”' }
    ],
    vocabulary: [{ word: 'Lamentation', meaning: 'Passionate expression of grief' }, { word: 'Enlightenment', meaning: 'Spiritual understanding and awakening' }],
    themes: ['Inevitability of Death', 'Overcoming Grief', 'Wisdom and Peace'],
    characterAnalysis: [{ name: 'Kisa Gotami', traits: ['Grieving', 'Desperate', 'Enlightened'], description: 'A mother whose personal loss leads her to universal truth.' }],
    literaryDevices: [{ device: 'Parable', explanation: 'A storytelling method to impart moral philosophy.', example: 'The mustard seed test.' }],
    ncertQuestions: [{ question: 'What did Buddha ask Kisa Gotami to do?', answer: 'To bring a handful of mustard seeds from a house where no one had died.' }],
    pyqs: [{ year: '2024', question: 'How did Kisa Gotami realize that death is common to all?', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'Why was Kisa Gotami unable to find mustard seeds from the required house?', options: ['People were selfish', 'Death is universal; every family has suffered loss', 'She forgot what to look for', 'Seeds were unavailable'], answer: 'Death is universal; every family has suffered loss', explanation: 'Every household had experienced the death of a loved one.' }],
    mcqs: [
      { id: 171, question: 'Where did Buddha preach his first sermon?', options: ['Benares', 'Bodh Gaya', 'Kushinagar', 'Sarnath'], correctIndex: 0, explanation: 'Benares on the Ganges.' },
      { id: 172, question: 'Childhood name of Buddha?', options: ['Siddhartha', 'Rahul', 'Ashoka', 'Mahavira'], correctIndex: 0, explanation: 'Prince Siddhartha Gautam.' },
      { id: 173, question: 'What was Kisa Gotami asked to bring?', options: ['Lotus flower', 'Mustard seeds', 'Holy water', 'Gold coin'], correctIndex: 1, explanation: 'A handful of mustard seeds.' },
      { id: 174, question: 'Condition for mustard seeds?', options: ['From a rich house', 'From a house where no death occurred', 'Fresh seeds', 'From the palace'], correctIndex: 1, explanation: 'Where no one had ever died.' },
      { id: 175, question: 'What did Gotami realize in the end?', options: ['Death is common to all', 'Buddha was a magician', 'She must cry more', 'Life is meaningless'], correctIndex: 0, explanation: 'Death is inevitable for all mortals.' }
    ],
    summary: 'A timeless spiritual lesson on accepting mortality and freeing the mind from sorrow.'
  },
  {
    id: 'prose-9',
    title: 'The Proposal',
    author: 'Anton Chekhov',
    category: 'prose',
    number: 9,
    overview: 'A one-act farce by Russian playwright Anton Chekhov about wealthy neighbors whose marriage proposal is repeatedly derailed by petty arguments over land and dogs.',
    objectives: ['Analyze Russian farce and situational comedy.', 'Understand human absurdity in relationships.'],
    context: 'Rural Russia among landowners.',
    explanation: 'Lomov visits his neighbor Chubukov to propose to his daughter Natalya. Instead of proposing, Lomov starts arguing with Natalya over who owns Oxen Meadows. Later, they argue over whose hunting dog (Guess or Squeezer) is superior. Amidst the chaos, Chubukov forces them to get engaged.',
    stanzaOrParagraphs: [
      { heading: 'The Oxen Meadows Dispute', text: 'Lomov claims Meadows belong to his aunt’s granary; Natalya insists they belong to her family.' },
      { heading: 'The Dog Argument', text: 'The argument escalates from land ownership to dog pedigree, causing Lomov to faint.' }
    ],
    vocabulary: [{ word: 'Farce', meaning: 'A comic dramatic work using absurd situations' }, { word: 'Palpitation', meaning: 'Noticeably rapid heart beat' }],
    themes: ['Greed and Land Ownership', 'Absurdity of Human Quarrels', 'Matrimonial Expediency'],
    characterAnalysis: [
      { name: 'Lomov', traits: ['Hypochondriac', 'Nervous', 'Pompous'], description: 'A nervous landowner seeking marriage for social stability.' },
      { name: 'Natalya', traits: ['Argumentative', 'Pragmatic', 'Passionate'], description: 'Chubukov’s daughter who loves arguing.' }
    ],
    literaryDevices: [{ device: 'Hyperbole', explanation: 'Exaggerated physical ailments of Lomov.', example: 'My heart is bursting, my foot is numb.' }],
    ncertQuestions: [{ question: 'Why does Lomov visit Chubukov?', answer: 'To propose marriage to his daughter Natalya.' }],
    pyqs: [{ year: '2023', question: 'Justify the title of the play "The Proposal".', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'What does Chekhov satirize through the characters in "The Proposal"?', options: ['Russian aristocracy and petty materialism', 'Farming methods', 'Dog breeding', 'Russian winter'], answer: 'Russian aristocracy and petty materialism', explanation: 'Satirizes how wealthy landowners prioritize land and dogs over genuine affection.' }],
    mcqs: [
      { id: 181, question: 'Who is the author?', options: ['Anton Chekhov', 'Shakespeare', 'George Bernard Shaw', 'Oscar Wilde'], correctIndex: 0, explanation: 'Anton Chekhov.' },
      { id: 182, question: 'What are they first fighting over?', options: ['Oxen Meadows', 'Money', 'Dogs', 'House'], correctIndex: 0, explanation: 'Oxen Meadows ownership.' },
      { id: 183, question: 'Name of Lomov’s dog?', options: ['Guess', 'Squeezer', 'Tracker', 'Bolt'], correctIndex: 0, explanation: 'Guess.' },
      { id: 184, question: 'Who is Natalya’s father?', options: ['Chubukov', 'Lomov', 'Ivan', 'Stepan'], correctIndex: 0, explanation: 'Stepan Stepanovitch Chubukov.' },
      { id: 185, question: 'What physical condition does Lomov suffer from?', options: ['Palpitations', 'Asthma', 'Blindness', 'Fever'], correctIndex: 0, explanation: 'Heart palpitations and numbness.' }
    ],
    summary: 'A brilliant satirical farce on marriage and neighborly disputes.'
  }
];

export const POETRY_CHAPTERS: Chapter[] = [
  {
    id: 'poetry-1',
    title: 'Dust of Snow',
    author: 'Robert Frost',
    category: 'poetry',
    number: 1,
    overview: 'A short poem illustrating how a small moment in nature heals a depressed human spirit.',
    objectives: ['Appreciate nature’s healing power.', 'Analyze negative symbols in positive ways.'],
    context: 'Winter day gloom transformed by a crow on a hemlock tree.',
    explanation: 'A crow shaking snow dust off a hemlock tree onto the poet instantly changes his gloomy mood.',
    stanzaOrParagraphs: [{ heading: 'Stanza 1 & 2', text: 'Crow shakes snow dust from a hemlock tree, saving the poet’s day from regret.' }],
    vocabulary: [{ word: 'Hemlock', meaning: 'Poisonous tree' }, { word: 'Rued', meaning: 'Regretted' }],
    themes: ['Healing Nature', 'Small Gestures'],
    characterAnalysis: [],
    literaryDevices: [{ device: 'Alliteration', explanation: 'And saved some part', example: 'S sound repetition.' }],
    ncertQuestions: [{ question: 'What changed the poet’s mood?', answer: 'The dust of snow shaken by a crow.' }],
    pyqs: [{ year: '2024', question: 'Explain the significance of crow and hemlock tree.', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'Why did Frost choose a hemlock tree?', options: ['To subvert gloom symbols', 'He hated oak', 'It was summer', 'No other trees'], answer: 'To subvert gloom symbols', explanation: 'Proves joy comes from unlikeliest places.' }],
    mcqs: [
      { id: 201, question: 'Poet?', options: ['Frost', 'Wordsworth', 'Keats', 'Whitman'], correctIndex: 0, explanation: 'Robert Frost.' },
      { id: 202, question: 'Tree?', options: ['Oak', 'Pine', 'Hemlock', 'Maple'], correctIndex: 2, explanation: 'Hemlock tree.' },
      { id: 203, question: 'Bird?', options: ['Crow', 'Pigeon', 'Cuckoo', 'Eagle'], correctIndex: 0, explanation: 'Crow.' },
      { id: 204, question: 'Effect?', options: ['Cold', 'Changed mood', 'Blind', 'Angry'], correctIndex: 1, explanation: 'Changed mood.' },
      { id: 205, question: 'Rued means:', options: ['Enjoyed', 'Regretted', 'Celebrated', 'Forgot'], correctIndex: 1, explanation: 'Regretted.' }
    ],
    summary: 'Nature’s restorative magic lifts human sorrow.'
  },
  {
    id: 'poetry-2',
    title: 'Fire and Ice',
    author: 'Robert Frost',
    category: 'poetry',
    number: 2,
    overview: 'A philosophical reflection on world destruction through human desire and hatred.',
    objectives: ['Examine destructive human emotions.', 'Understand fire as desire and ice as hatred.'],
    context: 'Scientific debate on earth’s end equated with human psychology.',
    explanation: 'Fire represents unbridled desire and greed; ice represents cold hatred and apathy. Both are powerful enough to destroy the world.',
    stanzaOrParagraphs: [{ heading: 'Stanza', text: 'Some say world ends in fire, some in ice. Desire favors fire; ice equals hate.' }],
    vocabulary: [{ word: 'Perish', meaning: 'Die' }, { word: 'Suffice', meaning: 'Be enough' }],
    themes: ['Greed and Hatred', 'Human Apathy'],
    characterAnalysis: [],
    literaryDevices: [{ device: 'Symbolism', explanation: 'Fire = desire, Ice = hatred.', example: 'Fire and Ice.' }],
    ncertQuestions: [{ question: 'What do fire and ice stand for?', answer: 'Desire and hatred.' }],
    pyqs: [{ year: '2023', question: 'Justify the title Fire and Ice.', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'Why is ice considered equally destructive?', options: ['Global warming', 'Cold hatred freezes empathy', 'Ice is cold', 'Formula'], answer: 'Cold hatred freezes empathy', explanation: 'Apathy destroys relationships.' }],
    mcqs: [
      { id: 211, question: 'Fire symbolizes:', options: ['Love', 'Desire', 'Cold', 'Peace'], correctIndex: 1, explanation: 'Desire.' },
      { id: 212, question: 'Ice symbolizes:', options: ['Passion', 'Hatred', 'Water', 'Fire'], correctIndex: 1, explanation: 'Hatred.' },
      { id: 213, question: 'Poet favors:', options: ['Fire', 'Ice', 'Water', 'None'], correctIndex: 0, explanation: 'Fire.' },
      { id: 214, question: 'Suffice means:', options: ['Enough', 'Fail', 'Multiply', 'Freeze'], correctIndex: 0, explanation: 'Be enough.' },
      { id: 215, question: 'Tone:', options: ['Joyful', 'Warning', 'Humorous', 'Romantic'], correctIndex: 1, explanation: 'Warning.' }
    ],
    summary: 'A sober warning on how desire and hatred annihilate humanity.'
  },
  {
    id: 'poetry-3',
    title: 'A Tiger in the Zoo',
    author: 'Leslie Norris',
    category: 'poetry',
    number: 3,
    overview: 'Contrasts a tiger in its natural jungle habitat with a tiger imprisoned in a concrete zoo cell.',
    objectives: ['Understand the cruelty of animal captivity.', 'Appreciate freedom versus imprisonment.'],
    context: 'Zoo enclosure vs. free jungle.',
    explanation: 'In the jungle, the tiger lurks in shadow, sliding through long grass near water holes to snap deer, snarling around houses. In the concrete cell, he stalks in quiet rage, ignoring visitors and hearing patrolling night cars.',
    stanzaOrParagraphs: [{ heading: 'Jungle vs. Zoo', text: 'Free tiger terrorizes village edges; caged tiger paces behind bars in quiet rage.' }],
    vocabulary: [{ word: 'Stalk', meaning: 'Stealthy movement' }, { word: 'Lurk', meaning: 'Remain hidden' }],
    themes: ['Captivity vs. Freedom', 'Cruelty to Animals'],
    characterAnalysis: [],
    literaryDevices: [{ device: 'Enjambment', explanation: 'Running lines without punctuation.', example: 'Stalks in his vivid stripes.' }],
    ncertQuestions: [{ question: 'What does the tiger do in his cage?', answer: 'Stalks the length of his cage ignoring visitors.' }],
    pyqs: [{ year: '2024', question: 'How does the tiger express his rage in the zoo?', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'Why does the caged tiger ignore visitors?', options: ['He is sleeping', 'His freedom and spirit are constrained in concrete prison', 'He likes them', 'He is blind'], answer: 'His freedom and spirit are constrained in concrete prison', explanation: 'Imprisonment strips away natural majesty.' }],
    mcqs: [
      { id: 221, question: 'Poet?', options: ['Leslie Norris', 'Frost', 'Walt Whitman', 'Wordsworth'], correctIndex: 0, explanation: 'Leslie Norris.' },
      { id: 222, question: 'Where is tiger locked?', options: ['Jungle', 'Concrete cell', 'Cave', 'Grass'], correctIndex: 1, explanation: 'Concrete cell.' },
      { id: 223, question: 'What does he ignore?', options: ['Visitors', 'Food', 'Water', 'Cars'], correctIndex: 0, explanation: 'Visitors.' },
      { id: 224, question: 'At night he hears:', options: ['Birds', 'Patrolling cars', 'Wind', 'River'], correctIndex: 1, explanation: 'Patrolling cars.' },
      { id: 225, question: 'Vivid stripes refer to:', options: ['Coat pattern', 'Cage bars', 'Trees', 'Shadows'], correctIndex: 0, explanation: 'Tiger skin.' }
    ],
    summary: 'A powerful plea for wildlife freedom.'
  },
  {
    id: 'poetry-4',
    title: 'How to Tell Wild Animals',
    author: 'Carolyn Wells',
    category: 'poetry',
    number: 4,
    overview: 'A humorous poem suggesting dangerous ways to identify wild animals (lion, tiger, bear, hyena, crocodile).',
    objectives: ['Appreciate humor and irony in poetry.', 'Identify wild animal characteristics.'],
    context: 'Jungle safari humor.',
    explanation: 'Uses playful wit to describe dangerous beasts — if a beast roaring at you in yellow eastern yard is large, it’s a Lion; if it has black stripes on yellow ground and eats you, it’s a Tiger.',
    stanzaOrParagraphs: [{ heading: 'Humorous Identification', text: 'Funny instructions on recognizing leopards, bears, and hyenas.' }],
    vocabulary: [{ word: 'Yard', meaning: 'Open ground' }, { word: 'Caress', meaning: 'Touch gently' }],
    themes: ['Humor and Wit', 'Nature Study'],
    characterAnalysis: [],
    literaryDevices: [{ device: 'Irony / Pun', explanation: 'Dangerous encounters described casually.', example: 'If he roars at you as you’re dyin’.' }],
    ncertQuestions: [{ question: 'How can you identify the Asian Lion?', answer: 'A large tawny beast roaring at you in eastern jungles.' }],
    pyqs: [{ year: '2023', question: 'How does the poet distinguish between hyena and crocodile?', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'What is the tone of the poem?', options: ['Tragic', 'Humorous and playful', 'Scientific', 'Angry'], answer: 'Humorous and playful', explanation: 'Uses comic rhymes for dangerous animals.' }],
    mcqs: [
      { id: 231, question: 'Poet?', options: ['Carolyn Wells', 'Frost', 'Norris', 'Keats'], correctIndex: 0, explanation: 'Carolyn Wells.' },
      { id: 232, question: 'Hyenas are known for:', options: ['Crying', 'Smiling', 'Sleeping', 'Roaring'], correctIndex: 1, explanation: 'Smiles.' },
      { id: 233, question: 'Crocodiles weep with:', options: ['Joy', 'Tears', 'Blood', 'Rain'], correctIndex: 1, explanation: 'Tears.' },
      { id: 234, question: 'Bear hugs you with:', options: ['Love', 'Killing embrace', 'Paws', 'Nothing'], correctIndex: 1, explanation: 'A hug that kills.' },
      { id: 235, question: 'Chameleon looks like:', options: ['Lizard', 'Frog', 'Snake', 'Bird'], correctIndex: 0, explanation: 'Small lizard.' }
    ],
    summary: 'A delightful, witty guide to wild beasts.'
  },
  {
    id: 'poetry-5',
    title: 'The Ball Poem',
    author: 'John Berryman',
    category: 'poetry',
    number: 5,
    overview: 'A young boy loses his ball into the harbor and learns the epistemology of loss in a materialistic world.',
    objectives: ['Understand grief and loss.', 'Learn emotional resilience.'],
    context: 'A boy watching his ball bounce down the street into water.',
    explanation: 'The boy loses his ball and stands rigid, trembling with grief. The poet notes money is external; you can buy another ball, but you cannot buy back memories or time. The boy is learning the hard lesson of responsibility.',
    stanzaOrParagraphs: [{ heading: 'The Lost Ball', text: 'Balls are lost everyday, but this loss teaches the boy how to stand up in a world of possessions.' }],
    vocabulary: [{ word: 'Epistemology', meaning: 'Study of knowledge' }, { word: 'Possessions', meaning: 'Owned things' }],
    themes: ['Learning Loss', 'Growing Up', 'Materialism'],
    characterAnalysis: [{ name: 'The Boy', traits: ['Grieving', 'Innocent', 'Maturing'], description: 'Experiences first personal loss.' }],
    literaryDevices: [{ device: 'Metaphor', explanation: 'Ball represents childhood innocence and possessions.', example: 'Balls will be lost always.' }],
    ncertQuestions: [{ question: 'Why is the boy upset?', answer: 'He lost his favorite ball in the harbor.' }],
    pyqs: [{ year: '2024', question: 'What does the poet mean by "money is external"?', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'Why doesn’t the poet offer money to buy another ball?', options: ['He has no money', 'Loss cannot be replaced by money; the boy must learn responsibility', 'Balls are expensive', 'The boy hates new balls'], answer: 'Loss cannot be replaced by money; the boy must learn responsibility', explanation: 'Emotional attachment and grief are inner experiences.' }],
    mcqs: [
      { id: 241, question: 'Poet?', options: ['John Berryman', 'Frost', 'Wells', 'Whitman'], correctIndex: 0, explanation: 'John Berryman.' },
      { id: 242, question: 'Where did the ball go?', options: ['Harbor water', 'Street', 'Roof', 'Tree'], correctIndex: 0, explanation: 'Into the harbor.' },
      { id: 243, question: 'Money is:', options: ['External', 'Internal', 'Useless', 'Everything'], correctIndex: 0, explanation: 'External.' },
      { id: 244, question: 'What is the boy learning?', options: ['To swim', 'Epistemology of loss', 'Math', 'Cricket'], correctIndex: 1, explanation: 'How to stand up against loss.' },
      { id: 245, question: 'How old is the boy approximately?', options: ['Young boy', 'Teenager', 'Adult', 'Elder'], correctIndex: 0, explanation: 'A young boy.' }
    ],
    summary: 'A profound lesson on growing up through loss.'
  },
  {
    id: 'poetry-6',
    title: 'Amanda!',
    author: 'Robin Klein',
    category: 'poetry',
    number: 6,
    overview: 'Explores the inner fantasy world of a young girl named Amanda who is constantly nagged by her mother.',
    objectives: ['Understand children’s need for personal space.', 'Analyze parental nagging vs. teenage escapism.'],
    context: 'A mother nagging Amanda about posture, homework, and tidiness.',
    explanation: 'Amanda escapes into peaceful daydreams — roaming barefoot as a mermaid in a emerald sea, wandering as an orphan in dust, or living quietly like Rapunzel in a lonely tower.',
    stanzaOrParagraphs: [{ heading: 'Nagging vs. Fantasy', text: 'Mother scolds; Amanda escapes into quiet mermaid and orphan fantasies.' }],
    vocabulary: [{ word: 'Languid', meaning: 'Relaxed and peaceful' }, { word: 'Rapunzel', meaning: 'Fairytale princess in a tower' }],
    themes: ['Parental Control', 'Escape into Fantasy', 'Childhood Freedom'],
    characterAnalysis: [{ name: 'Amanda', traits: ['Imaginative', 'Introverted', 'Yearning for freedom'], description: 'A girl seeking refuge in daydreams.' }],
    literaryDevices: [{ device: 'Repetition', explanation: 'Repeating Amanda!', example: 'Will you please stop that, Amanda!' }],
    ncertQuestions: [{ question: 'Who is nagging Amanda?', answer: 'Her mother.' }],
    pyqs: [{ year: '2023', question: 'Why does Amanda wish to be an orphan?', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'Why does Amanda retreat into world of fantasy?', options: ['She hates school', 'To escape constant parental nagging and control', 'She wants to be a mermaid', 'She is unwell'], answer: 'To escape constant parental nagging and control', explanation: 'Fantasy provides peace and autonomy.' }],
    mcqs: [
      { id: 251, question: 'Poet?', options: ['Robin Klein', 'Frost', 'Wells', 'Norris'], correctIndex: 0, explanation: 'Robin Klein.' },
      { id: 252, question: 'What does mermaid Amanda do?', options: ['Drift blissfully', 'Swim fast', 'Fish', 'Drown'], correctIndex: 0, explanation: 'Drift blissfully in emerald sea.' },
      { id: 253, question: 'Rapunzel lived in:', options: ['Castle', 'Tower', 'Cave', 'House'], correctIndex: 1, explanation: 'A high tower.' },
      { id: 254, question: 'Mother nags about:', options: ['Biting nails / homework', 'Sports', 'Money', 'Clothes'], correctIndex: 0, explanation: 'Tidiness and homework.' },
      { id: 255, question: 'Amanda’s mood in last stanza:', options: ['Sullen and moody', 'Happy', 'Angry', 'Ecstatic'], correctIndex: 0, explanation: 'Sullen and moody.' }
    ],
    summary: 'A touching portrayal of a child’s longing for freedom from adult scolding.'
  },
  {
    id: 'poetry-7',
    title: 'The Trees',
    author: 'Adrienne Rich',
    category: 'poetry',
    number: 7,
    overview: 'A symbolic poem about trees moving out of glass greenhouse confinement into the open forest, representing women breaking free from domestic confinement.',
    objectives: ['Understand liberation and breaking societal confines.', 'Appreciate nature reclaiming its space.'],
    context: 'Trees inside a house breaking glass windows to reach the forest.',
    explanation: 'Trees inside rooms have broken greenhouse glass and are moving out toward the forest. The poet watches the glass break and winds rush in to meet the trees.',
    stanzaOrParagraphs: [{ heading: 'Breaking Boundaries', text: 'Roots work all night to disengage from floor cracks; glass breaks as trees rush out.' }],
    vocabulary: [{ word: 'Disengage', meaning: 'Uncouple or release' }, { word: 'Bough', meaning: 'Main branch of a tree' }],
    themes: ['Liberation', 'Nature vs. Domesticity', 'Feminist Awakening'],
    characterAnalysis: [],
    literaryDevices: [{ device: 'Personification', explanation: 'Trees acting like human prisoners breaking free.', example: 'Roots work all night.' }],
    ncertQuestions: [{ question: 'Where are the trees in the poem? What do they want?', answer: 'Inside a house; they want to move out to the open forest.' }],
    pyqs: [{ year: '2024', question: 'Explain the symbolic significance of trees in Adrienne Rich’s poem.', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'What broader human struggle does the movement of trees symbolize?', options: ['Deforestation', 'Women’s liberation from domestic confinement', 'Planting trees', 'Gardening'], answer: 'Women’s liberation from domestic confinement', explanation: 'Symbolizes women breaking patriarchal glass ceilings.' }],
    mcqs: [
      { id: 261, question: 'Poet?', options: ['Adrienne Rich', 'Frost', 'Klein', 'Whitman'], correctIndex: 0, explanation: 'Adrienne Rich.' },
      { id: 262, question: 'Where were trees?', options: ['Forest', 'Inside the house', 'Park', 'Mountain'], correctIndex: 1, explanation: 'Inside rooms.' },
      { id: 263, question: 'What broke?', options: ['Glass windows', 'Doors', 'Walls', 'Roof'], correctIndex: 0, explanation: 'Glass.' },
      { id: 264, question: 'Where are trees heading?', options: ['City', 'Forest', 'Ocean', 'Desert'], correctIndex: 1, explanation: 'The forest.' },
      { id: 265, question: 'What rushed in to meet them?', options: ['Winds', 'Rain', 'Sunlight', 'Animals'], correctIndex: 0, explanation: 'Winds.' }
    ],
    summary: 'A powerful feminist allegory of freedom and natural reclamation.'
  },
  {
    id: 'poetry-8',
    title: 'Fog',
    author: 'Carl Sandburg',
    category: 'poetry',
    number: 8,
    overview: 'A brief, vivid metaphoric poem comparing fog moving over a city and harbor to a cat.',
    objectives: ['Appreciate extended metaphor in poetry.', 'Observe silent natural phenomena.'],
    context: 'Fog arriving silently over Chicago harbor.',
    explanation: 'The fog comes on little cat feet, sitting looking over harbor and city on silent haunches and then moving on.',
    stanzaOrParagraphs: [{ heading: 'The Cat Metaphor', text: 'Fog arrives quietly like a cat, sits watching, and silently moves on.' }],
    vocabulary: [{ word: 'Haunches', meaning: 'Back legs' }, { word: 'Silent', meaning: 'Without sound' }],
    themes: ['Nature’s Quiet Beauty', 'Extended Metaphor'],
    characterAnalysis: [],
    literaryDevices: [{ device: 'Metaphor', explanation: 'Fog compared directly to a cat.', example: 'The fog comes on little cat feet.' }],
    ncertQuestions: [{ question: 'What does Carl Sandburg compare the fog to?', answer: 'A cat.' }],
    pyqs: [{ year: '2023', question: 'How is fog similar to a cat in the poem?', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'Why is the cat metaphor apt for fog?', options: ['Cats make noise', 'Both arrive silently, stealthily, and depart unannounced', 'Cats like fog', 'Cats are grey'], answer: 'Both arrive silently, stealthily, and depart unannounced', explanation: 'Stealth and quietness link fog to feline movement.' }],
    mcqs: [
      { id: 271, question: 'Poet?', options: ['Carl Sandburg', 'Frost', 'Rich', 'Klein'], correctIndex: 0, explanation: 'Carl Sandburg.' },
      { id: 272, question: 'Fog comes on:', options: ['Cat feet', 'Dog paws', 'Wind wings', 'Wheels'], correctIndex: 0, explanation: 'Little cat feet.' },
      { id: 273, question: 'Where does it sit?', options: ['Over harbor and city', 'On mountain', 'In tree', 'On roof'], correctIndex: 0, explanation: 'Looking over harbor and city.' },
      { id: 274, question: 'How does it leave?', options: ['Loudly', 'Silently on move', 'Disappears instantly', 'In rain'], correctIndex: 1, explanation: 'Moves on.' },
      { id: 275, question: 'Form of poem:', options: ['Free verse', 'Sonnet', 'Ballad', 'Epic'], correctIndex: 0, explanation: 'Free verse.' }
    ],
    summary: 'A masterclass in concise imagery comparing fog to a cat.'
  },
  {
    id: 'poetry-9',
    title: 'The Tale of Custard the Dragon',
    author: 'Ogden Nash',
    category: 'poetry',
    number: 9,
    overview: 'A balladic, humorous tale of Belinda and her brave pets, where a cowardly-looking dragon named Custard saves them from a pirate.',
    objectives: ['Appreciate ballad rhythm and humor.', 'Understand true courage vs. boastful cowardice.'],
    context: 'Belinda’s white house with her pets Ink, Blink, Mustard, and Custard.',
    explanation: 'Belinda boasts of her brave pets (Ink, Blink, Mustard), while her dragon Custard cries for a nice safe cage. When an armed pirate breaks in, the brave pets flee in terror, but cowardly Custard bravely attacks and gobbles up the pirate.',
    stanzaOrParagraphs: [{ heading: 'The Pirate Attack', text: 'Pirate breaks in with pistols; brave pets hide; Custard fights and eats the pirate.' }],
    vocabulary: [{ word: 'Cullender', meaning: 'Utensil with perforated holes' }, { word: 'Pirate', meaning: 'Sea robber' }],
    themes: ['True Courage vs. Boastfulness', 'Hidden Heroism'],
    characterAnalysis: [{ name: 'Custard', traits: ['Cowardly appearance', 'Brave in crisis', 'Humble'], description: 'A dragon mocked for cowardice who saves the day.' }],
    literaryDevices: [{ device: 'Ballad / Rhyme', explanation: 'AABB rhyme scheme with comic exaggeration.', example: 'Belinda lived in a little white house.' }],
    ncertQuestions: [{ question: 'Who were Belinda’s pets?', answer: 'Ink (kitten), Blink (mouse), Mustard (dog), and Custard (dragon).' }],
    pyqs: [{ year: '2024', question: 'How did Custard prove his bravery when the pirate attacked?', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'What is the central irony in "The Tale of Custard the Dragon"?', options: ['Dragons can fly', 'Those who boast of bravery flee in danger, while the mocked coward saves everyone', 'Pirates are friendly', 'Belinda was poor'], answer: 'Those who boast of bravery flee in danger, while the mocked coward saves everyone', explanation: 'Subverts expectations of bravery.' }],
    mcqs: [
      { id: 281, question: 'Poet?', options: ['Ogden Nash', 'Frost', 'Sandburg', 'Klein'], correctIndex: 0, explanation: 'Ogden Nash.' },
      { id: 282, question: 'Name of dragon?', options: ['Custard', 'Spark', 'Flame', 'Blaze'], correctIndex: 0, explanation: 'Custard.' },
      { id: 283, question: 'Who attacked the house?', options: ['A pirate', 'A thief', 'A tiger', 'A bear'], correctIndex: 0, explanation: 'A pirate with two pistols.' },
      { id: 284, question: 'Where did Mustard and Ink hide?', options: ['Under bed / in mousehole', 'In kitchen', 'Tree', 'Roof'], correctIndex: 0, explanation: 'Ink down to basement / Mustard barked and fled.' },
      { id: 285, question: 'What did Custard do to pirate?', options: ['Gulp him whole', 'Ran away', 'Cried', 'Tickled him'], correctIndex: 0, explanation: 'Jumped and ate him whole.' }
    ],
    summary: 'A hilarious ballad proving true courage defies appearances.'
  },
  {
    id: 'poetry-10',
    title: 'For Anne Gregory',
    author: 'William Butler Yeats',
    category: 'poetry',
    number: 10,
    overview: 'A philosophical dialogue on whether humans can be loved for who they are rather than external beauty (hair color).',
    objectives: ['Explore inner beauty vs. physical appearance.', 'Understand divine unconditional love.'],
    context: 'Conversation between poet and young Anne Gregory.',
    explanation: 'The poet tells Anne that young men love her for her gorgeous honey-colored hair and may despair. Anne replies she can dye her hair brown, black, or carrot to be loved for herself alone. The poet responds that only God can love us for our inner soul.',
    stanzaOrParagraphs: [{ heading: 'The Hair Color Debate', text: 'Anne wants to be loved for herself, not her honey hair; poet notes only God loves us unconditionally.' }],
    vocabulary: [{ word: 'Ramparts', meaning: 'Defensive wall of a castle' }, { word: 'Despair', meaning: 'Loss of hope' }],
    themes: ['Inner Beauty vs. Appearance', 'Unconditional Divine Love'],
    characterAnalysis: [{ name: 'Anne Gregory', traits: ['Intelligent', 'Seeking sincere love'], description: 'Wants to be valued beyond physical looks.' }],
    literaryDevices: [{ device: 'Dialogue', explanation: 'Poet and Anne speaking.', example: 'Never shall a young man... replied Anne.' }],
    ncertQuestions: [{ question: 'What does the young man despair of?', answer: 'He despairs of getting Anne’s honey-colored hair and loving her solely for herself.' }],
    pyqs: [{ year: '2023', question: 'What is the central theme of "For Anne Gregory"?', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'Why does the poet cite religious text in the final stanza?', options: ['To preach religion', 'To prove that only God possesses the capacity to love a human being for their inner soul', 'Because Anne asked', 'To end poem'], answer: 'To prove that only God possesses the capacity to love a human being for their inner soul', explanation: 'Human love is often superficial.' }],
    mcqs: [
      { id: 291, question: 'Poet?', options: ['W.B. Yeats', 'Frost', 'Nash', 'Sandburg'], correctIndex: 0, explanation: 'W.B. Yeats.' },
      { id: 292, question: 'Color of Anne’s hair?', options: ['Honey-colored', 'Black', 'Red', 'Gold'], correctIndex: 0, explanation: 'Honey-colored.' },
      { id: 293, question: 'What colors could she dye it?', options: ['Brown, black, carrot', 'Blue, green', 'White', 'Pink'], correctIndex: 0, explanation: 'Brown, black, or carrot.' },
      { id: 294, question: 'Who alone can love us for ourselves?', options: ['God', 'Parents', 'Husband', 'Poet'], correctIndex: 0, explanation: 'God.' },
      { id: 295, question: 'Form of poem:', options: ['Dialogue poem', 'Sonnet', 'Epic', 'Limerick'], correctIndex: 0, explanation: 'Dialogue between poet and lady.' }
    ],
    summary: 'A profound meditation on physical beauty and divine love.'
  }
];

export const SUPPLEMENTARY_CHAPTERS: Chapter[] = [
  {
    id: 'supp-1',
    title: 'A Triumph of Surgery',
    author: 'James Herriot',
    category: 'supplementary',
    number: 1,
    overview: 'Veterinarian James Herriot cures a pampered dog named Tricki through diet and exercise.',
    objectives: ['Dangers of over pampering pets.', 'Pragmatic vs emotional care.'],
    context: 'Mrs. Pumphrey feeding Tricki rich cakes and malt.',
    explanation: 'Tricki becomes obese and ill. Herriot hospitalizes him for a fortnight, giving him no medicine but plain food and running. Tricki recovers fully.',
    stanzaOrParagraphs: [{ heading: 'Treatment', text: 'Controlled diet and exercise restored Tricki to robust health.' }],
    vocabulary: [{ word: 'Convalescing', meaning: 'Recovering' }, { word: 'Pampered', meaning: 'Over-indulged' }],
    themes: ['Dangers of Overfeeding', 'Pragmatic Care'],
    characterAnalysis: [{ name: 'Mrs. Pumphrey', traits: ['Wealthy', 'Anxious', 'Loving'], description: 'Doting owner whose kindness harms her pet.' }],
    literaryDevices: [{ device: 'Irony', explanation: 'Triumph of surgery when no surgery occurred.', example: 'A triumph of surgery.' }],
    ncertQuestions: [{ question: 'Why is Mrs. Pumphrey worried about Tricki?', answer: 'Tricki refused food and lay panting.' }],
    pyqs: [{ year: '2023', question: 'Excess of everything is bad. Comment.', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'Why did Herriot call it surgery ironically?', options: ['Surgery happened', 'Cured by commonsense management', 'Owner requested', 'Medical term'], answer: 'Cured by commonsense management', explanation: 'Diet and exercise cured him.' }],
    mcqs: [
      { id: 301, question: 'Author?', options: ['Herriot', 'Bond', 'Wells', 'Ausable'], correctIndex: 0, explanation: 'James Herriot.' },
      { id: 302, question: 'Dog name?', options: ['Tricki', 'Cesar', 'Bruno', 'Dash'], correctIndex: 0, explanation: 'Tricki.' },
      { id: 303, question: 'Problem?', options: ['Greed', 'Broken leg', 'Fever', 'Rabies'], correctIndex: 0, explanation: 'Greed for food.' },
      { id: 304, question: 'Stay duration?', options: ['A fortnight', 'A day', 'A year', 'An hour'], correctIndex: 0, explanation: 'A fortnight.' },
      { id: 305, question: 'Extra items sent?', options: ['Wine and brandy', 'Vegetables', 'Biscuits', 'Meat'], correctIndex: 0, explanation: 'Wine and brandy.' }
    ],
    summary: 'Discipline and nature are the finest medicines.'
  },
  {
    id: 'supp-2',
    title: 'The Thief’s Story',
    author: 'Ruskin Bond',
    category: 'supplementary',
    number: 2,
    overview: 'A 15-year-old thief named Hari Singh is reformed by the kindness and trust of a kind writer named Anil.',
    objectives: ['Power of trust and education in reforming criminals.', 'Human compassion over punishment.'],
    context: 'Wrestling match encounter in Delhi.',
    explanation: 'Hari Singh befriends Anil, who teaches him to cook, write, and read. Though Hari steals Anil’s money one night, Anil’s trusting nature and promise to educate him prick Hari’s conscience, making him return.',
    stanzaOrParagraphs: [{ heading: 'The Theft and Return', text: 'Hari steals money in the rain, but Anil’s trust makes him return the damp notes.' }],
    vocabulary: [{ word: 'Flattery', meaning: 'Excessive praise' }, { word: 'Conscience', meaning: 'Moral sense of right and wrong' }],
    themes: ['Redemption through Trust', 'Education and Reformation'],
    characterAnalysis: [{ name: 'Hari Singh', traits: ['Cunning', 'Repentant', 'Aspiring'], description: 'A young thief transformed by literacy and trust.' }],
    literaryDevices: [{ device: 'First-person narrative', explanation: 'Told from Hari’s perspective.', example: 'I was still a thief when I met Anil.' }],
    ncertQuestions: [{ question: 'Why did Hari Singh return to Anil?', answer: 'Because Anil trusted him and promised to educate him.' }],
    pyqs: [{ year: '2024', question: 'How did Anil reform Hari Singh without punishment?', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'What was Hari Singh’s biggest motivation to return?', options: ['Fear of police', 'Anil’s unearned trust and desire to learn to read and write', 'Cold rain', 'No food'], answer: 'Anil’s unearned trust and desire to learn to read and write', explanation: 'Education and trust awakened his conscience.' }],
    mcqs: [
      { id: 311, question: 'Author?', options: ['Ruskin Bond', 'Herriot', 'Wells', 'Canning'], correctIndex: 0, explanation: 'Ruskin Bond.' },
      { id: 312, question: 'Age of Hari Singh?', options: ['15', '20', '25', '10'], correctIndex: 0, explanation: '15 years old.' },
      { id: 313, question: 'What did Anil teach him?', options: ['To cook and write', 'To steal', 'Driving', 'Painting'], correctIndex: 0, explanation: 'Cooking and writing.' },
      { id: 314, question: 'How much money was stolen?', options: ['600 rupees', '500 rupees', '1000 rupees', '50 rupees'], correctIndex: 0, explanation: '600 rupees in bundles.' },
      { id: 315, question: 'What did Anil give him in morning?', options: ['50 rupee note', 'Tea', 'Book', 'Clothes'], correctIndex: 0, explanation: '50 rupee note still damp from rain.' }
    ],
    summary: 'Trust and education have the power to transform human lives.'
  },
  {
    id: 'supp-3',
    title: 'The Midnight Visitor',
    author: 'Robert Arthur',
    category: 'supplementary',
    number: 3,
    overview: 'A secret agent named Ausable uses quick wits and imagination to outsmart a rival spy named Max in a hotel room.',
    objectives: ['Presence of mind in crisis.', 'Intelligence over brute force.'],
    context: 'A gloomy French hotel room.',
    explanation: 'Max breaks into Ausable’s room with a pistol demanding a secret report. Ausable calmly invents a story about a non-existent balcony outside his window. When a knock comes at the door, Max panics, jumps out the window to his death, revealing it was only the waiter.',
    stanzaOrParagraphs: [{ heading: 'The Balcony Lie', text: 'Ausable convinces Max that a balcony lies right outside the window.' }],
    vocabulary: [{ word: 'Secret agent', meaning: 'Spy' }, { word: 'Max', meaning: 'Rival spy' }],
    themes: ['Presence of Mind', 'Wit vs. Weapons'],
    characterAnalysis: [{ name: 'Ausable', traits: ['Witty', 'Calm', 'Resourceful'], description: 'A fat, unassuming spy who defeats rivals through intellect.' }],
    literaryDevices: [{ device: 'Irony / Twist', explanation: 'The balcony does not exist; Max jumps to his doom.', example: 'There is no balcony.' }],
    ncertQuestions: [{ question: 'How did Ausable outsmart Max?', answer: 'By fabricating a fake story about a balcony and tricking Max into jumping.' }],
    pyqs: [{ year: '2023', question: 'Ausable did not fit any description of a secret agent. Comment.', marks: 3, type: 'Short Answer' }],
    competencyQuestions: [{ question: 'What made Max believe the story about the balcony?', options: ['Ausable’s calm and convincing delivery', 'He saw it', 'Fowler told him', 'A map'], answer: 'Ausable’s calm and convincing delivery', explanation: 'Absolute calmness sold the lie.' }],
    mcqs: [
      { id: 321, question: 'Author?', options: ['Robert Arthur', 'Bond', 'Herriot', 'Wells'], correctIndex: 0, explanation: 'Robert Arthur.' },
      { id: 322, question: 'Protagonist spy?', options: ['Ausable', 'Max', 'Fowler', 'Henry'], correctIndex: 0, explanation: 'Ausable.' },
      { id: 323, question: 'Who entered with pistol?', options: ['Max', 'Waiter', 'Fowler', 'Police'], correctIndex: 0, explanation: 'Max.' },
      { id: 324, question: 'What was outside the window actually?', options: ['Drop to ground / nothing', 'A balcony', 'A garden', 'A street'], correctIndex: 0, explanation: 'No balcony; sheer drop.' },
      { id: 325, question: 'Who knocked at the door?', options: ['Waiter with drinks', 'Police', 'Enemy spy', 'Manager'], correctIndex: 0, explanation: 'The waiter.' }
    ],
    summary: 'Brain power triumphs over brawn in espionage.'
  },
  {
    id: 'supp-4',
    title: 'A Question of Trust',
    author: 'Victor Canning',
    category: 'supplementary',
    number: 4,
    overview: 'Horace Danby, a respectable locksmith who robs safes once a year to buy rare books, is outsmarted by a clever young female thief.',
    objectives: ['Irony in crime and deception.', 'Honor among thieves theme subverted.'],
    context: 'Shotover Grange robbery.',
    explanation: 'Horace plans a robbery carefully. Inside, he meets a charming young woman claiming to be the mistress of the house. She tricks him into opening the safe without gloves, promising to let him go if he gives her the jewels. Later, Horace is arrested because his fingerprints are everywhere.',
    stanzaOrParagraphs: [{ heading: 'The Clever Trick', text: 'The young lady poses as the homeowner, convincing Horace to open the safe.' }],
    vocabulary: [{ word: 'Locksmith', meaning: 'Maker and repairer of locks' }, { word: 'Hay fever', meaning: 'Allergic reaction to pollen' }],
    themes: ['Irony', 'Deception', 'Honesty among Thieves'],
    characterAnalysis: [{ name: 'Horace Danby', traits: ['Meticulous', 'Book lover', 'Foolish'], description: 'A respectable citizen who is tricked by a professional thief.' }],
    literaryDevices: [{ device: 'Situational Irony', explanation: 'A thief is robbed by another thief.', example: 'He was arrested because his fingerprints were all over the room.' }],
    ncertQuestions: [{ question: 'What did Horace Danby love to collect?', answer: 'Expensive, rare books.' }],
    pyqs: [{ year: '2024', question: 'How did the young lady trick Horace Danby into believing she was the owner?', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'Why did Horace fail to recognize that the lady was also a thief?', options: ['He was blind', 'Her confident demeanor and polite authority completely disarmed him', 'He knew her', 'She wore a badge'], answer: 'Her confident demeanor and polite authority completely disarmed him', explanation: 'Her poise tricked him into compliance.' }],
    mcqs: [
      { id: 331, question: 'Author?', options: ['Victor Canning', 'Bond', 'Arthur', 'Wells'], correctIndex: 0, explanation: 'Victor Canning.' },
      { id: 332, question: 'Horace’s profession?', options: ['Locksmith', 'Doctor', 'Teacher', 'Thief'], correctIndex: 0, explanation: 'Makes and repairs locks.' },
      { id: 333, question: 'How often did he steal?', options: ['Once a year', 'Every day', 'Never', 'Once a month'], correctIndex: 0, explanation: 'Once a year.' },
      { id: 334, question: 'What caused his allergy?', options: ['Flowers', 'Dust', 'Cats', 'Pollen / hay fever'], correctIndex: 3, explanation: 'Smell of flowers (hay fever).' },
      { id: 335, question: 'Who tricked him?', options: ['A young lady thief', 'Police', 'The owner', 'His wife'], correctIndex: 0, explanation: 'Another clever thief.' }
    ],
    summary: 'A masterclass in deception and poetic justice.'
  },
  {
    id: 'supp-5',
    title: 'Footprints Without Feet',
    author: 'H.G. Wells',
    category: 'supplementary',
    number: 5,
    overview: 'Griffin, a brilliant scientist who discovers how to make himself invisible, misuses his power for crime and chaos.',
    objectives: ['Abuse of scientific discovery.', 'Consequences of lawlessness.'],
    context: 'London streets and Iping village.',
    explanation: 'Griffin swallows rare drugs, becoming invisible. Homeless and shivering in winter, he steals clothes from a London store and robs a clergyman in Iping. His eccentric behavior and strange bandages alarm villagers.',
    stanzaOrParagraphs: [{ heading: 'The Invisible Man', text: 'Footprints appearing without feet in London mud baffle onlookers.' }],
    vocabulary: [{ word: 'Invisible', meaning: 'Unable to be seen' }, { word: 'Eccentric', meaning: 'Unconventional and slightly strange' }],
    themes: ['Misuse of Science', 'Lawlessness', 'Isolation'],
    characterAnalysis: [{ name: 'Griffin', traits: ['Brilliant', 'Lawless', 'Violent'], description: 'A brilliant scientist devoid of moral conscience.' }],
    literaryDevices: [{ device: 'Sci-Fi Satire', explanation: 'Blending science fiction with social satire.', example: 'Footprints without feet.' }],
    ncertQuestions: [{ question: 'How did Griffin become invisible?', answer: 'By swallowing certain rare drugs he discovered.' }],
    pyqs: [{ year: '2023', question: 'Griffin was a brilliant scientist but a lawless person. Comment.', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'Why did Griffin set fire to the landlord’s house?', options: ['To keep warm', 'Out of revenge after being told to leave', 'Accident', 'Insurance'], answer: 'Out of revenge after being told to leave', explanation: 'He abused his power when crossed.' }],
    mcqs: [
      { id: 341, question: 'Author?', options: ['H.G. Wells', 'Canning', 'Bond', 'Arthur'], correctIndex: 0, explanation: 'H.G. Wells.' },
      { id: 342, question: 'Scientist name?', options: ['Griffin', 'Lojack', 'Kefir', 'Watson'], correctIndex: 0, explanation: 'Griffin.' },
      { id: 343, question: 'Village where he stayed?', options: ['Iping', 'London', 'Oxford', 'Cambridge'], correctIndex: 0, explanation: 'Iping village.' },
      { id: 344, question: 'What did he steal first?', options: ['Money from store', 'Food', 'Books', 'Shoes'], correctIndex: 0, explanation: 'Clothes and food from London store.' },
      { id: 345, question: 'What did he wear on his face?', options: ['Bandages and false nose', 'Mask', 'Paint', 'Hat'], correctIndex: 0, explanation: 'Bandages around forehead and false nose.' }
    ],
    summary: 'Scientific genius without morality leads to ruin.'
  },
  {
    id: 'supp-6',
    title: 'The Making of a Scientist',
    author: 'Robert W. Peterson',
    category: 'supplementary',
    number: 6,
    overview: 'Traces the childhood curiosity, experiments, and scientific journey of Richard Ebright, who discovered the secret of cellular life.',
    objectives: ['Qualities of a true scientist.', 'Role of curiosity and motherly support.'],
    context: 'Reading Pennsylvania countryside.',
    explanation: 'Ebright collected butterflies as a child, tagged monarch butterflies, discovered hormone functions in pupae, and worked on DNA, revolutionizing molecular biology.',
    stanzaOrParagraphs: [{ heading: 'Early Curiosity', text: 'Ebright collected all 25 species of butterflies found around his hometown.' }],
    vocabulary: [{ word: 'Monarch', meaning: 'A type of butterfly' }, { word: 'Pupa', meaning: 'Insects in metamorphic stage' }],
    themes: ['Curiosity', 'Perseverance', 'Scientific Mindset'],
    characterAnalysis: [{ name: 'Richard Ebright', traits: ['Curious', 'Hardworking', 'Competitive'], description: 'A relentless scientist driven by wonder.' }],
    literaryDevices: [{ device: 'Biographical narrative', explanation: 'Chronicles Ebright’s achievements.', example: 'At age twenty-two, Ebright excited scientific world.' }],
    ncertQuestions: [{ question: 'What hobby did Richard Ebright have in childhood?', answer: 'Collecting butterflies, rocks, fossils, and coins.' }],
    pyqs: [{ year: '2024', question: 'What ingredients are necessary in the making of a scientist according to the story?', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'What role did Ebright’s mother play in his scientific success?', options: ['She did his homework', 'She bought him microscopes, books, and encouraged his curiosity', 'She sent him away', 'She discouraged him'], answer: 'She bought him microscopes, books, and encouraged his curiosity', explanation: 'Constant support fueled his research.' }],
    mcqs: [
      { id: 351, question: 'Author?', options: ['Robert W. Peterson', 'Wells', 'Bond', 'Canning'], correctIndex: 0, explanation: 'Robert W. Peterson.' },
      { id: 352, question: 'Scientist featured?', options: ['Richard Ebright', 'Einstein', 'Newton', 'Darwin'], correctIndex: 0, explanation: 'Richard Ebright.' },
      { id: 353, question: 'First major project was on:', options: ['Viceroy butterflies', 'Monarch pupa spots', 'Honeybees', 'Frogs'], correctIndex: 1, explanation: '12 tiny gold spots on monarch pupa.' },
      { id: 354, question: 'Book that changed his life?', options: ['The Travels of Monarch X', 'Origin of Species', 'Cosmos', 'Biology 101'], correctIndex: 0, explanation: 'The Travels of Monarch X.' },
      { id: 355, question: 'What university did he graduate from?', options: ['Harvard', 'Oxford', 'Cambridge', 'MIT'], correctIndex: 0, explanation: 'Harvard University.' }
    ],
    summary: 'Curiosity, first-rate mind, and hard work make a scientist.'
  },
  {
    id: 'supp-7',
    title: 'The Necklace',
    author: 'Guy de Maupassant',
    category: 'supplementary',
    number: 7,
    overview: 'Matilda Loisel borrows a diamond necklace for a gala, loses it, and spends ten grinding years of poverty repaying it, only to discover it was fake.',
    objectives: ['Dangers of vanity and materialism.', 'Irony of fate.'],
    context: 'Parisian middle-class society.',
    explanation: 'Matilda borrows a diamond necklace from her rich friend Madame Forestier. She loses it at a party. To replace it, she and her husband borrow heavily and spend 10 years in grueling poverty. When she confesses, Forestier reveals the necklace was costume jewelry worth only 500 francs.',
    stanzaOrParagraphs: [{ heading: 'The Loss', text: 'The diamond necklace slipped off her shoulders at the ball, plunging them into debt.' }],
    vocabulary: [{ word: 'Vanity', meaning: 'Excessive pride in appearance' }, { word: 'Destitute', meaning: 'Without money or basic needs' }],
    themes: ['Vanity and Pride', 'Destiny and Irony', 'Materialism'],
    characterAnalysis: [{ name: 'Matilda Loisel', traits: ['Vain', 'Discontented', 'Resilient'], description: 'A woman whose obsession with luxury leads to ruin.' }],
    literaryDevices: [{ device: 'Poetic Justice / Irony', explanation: 'Ten years of misery for a fake necklace.', example: 'Oh, my poor Matilda! Mine was paste!' }],
    ncertQuestions: [{ question: 'Why was Matilda always unhappy?', answer: 'Because she desired luxury, wealth, and high social status.' }],
    pyqs: [{ year: '2023', question: 'Compare the lives of Matilda before and after the loss of the necklace.', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'What does the ending of "The Necklace" convey?', options: ['Honesty is rewarded', 'Excessive vanity and failure to be truthful bring unnecessary suffering', 'Jewels are dangerous', 'Borrowing is bad'], answer: 'Excessive vanity and failure to be truthful bring unnecessary suffering', explanation: 'If she had confessed immediately, she would have known the truth.' }],
    mcqs: [
      { id: 361, question: 'Author?', options: ['Guy de Maupassant', 'Wells', 'Bond', 'Arthur'], correctIndex: 0, explanation: 'Guy de Maupassant.' },
      { id: 362, question: 'Protagonist name?', options: ['Matilda Loisel', 'Madame Forestier', 'Anne', 'Bholi'], correctIndex: 0, explanation: 'Matilda Loisel.' },
      { id: 363, question: 'How long did they take to repay debt?', options: ['5 years', '10 years', '2 years', '20 years'], correctIndex: 1, explanation: 'Ten years.' },
      { id: 364, question: 'Value of original necklace?', options: ['500 francs', '40,000 francs', '1000 francs', 'Million'], correctIndex: 1, explanation: '40,000 francs replacement cost.' },
      { id: 365, question: 'What was truth of borrowed necklace?', options: ['Real diamonds', 'Fake / paste', 'Gold', 'Silver'], correctIndex: 1, explanation: 'It was false / paste worth 500 francs.' }
    ],
    summary: 'A devastating critique of pride, vanity, and blind materialism.'
  },
  {
    id: 'supp-8',
    title: 'Bholi',
    author: 'K.A. Abbas',
    category: 'supplementary',
    number: 8,
    overview: 'The inspiring transformation of Sulekha (Bholi), a neglected, stammering girl with pockmarks, who gains education, confidence, and courage to reject a greedy groom.',
    objectives: ['Empowerment of girls through education.', 'Standing up against social evils (dowry).'],
    context: 'Rural patriarchal village setting.',
    explanation: 'Boli suffers brain damage from a fall in infancy and has pockmarks from smallpox. Sent to village school by her Tehsildar father, a kind teacher transforms her. Years later, a greedy groom named Bishamber demands 5,000 rupees dowry at the altar. Bholi refuses to marry him, throwing the garland into the fire.',
    stanzaOrParagraphs: [{ heading: 'The School Transformation', text: 'Encouragement from her teacher gives Bholi confidence and fluent speech.' }, { heading: 'The Wedding Rejection', text: 'Bholi rejects the greedy groom, vowing to look after her parents and teach in her school.' }],
    vocabulary: [{ word: 'Backward', meaning: 'Slow in development' }, { word: 'Dowry', meaning: 'Property or money brought by bride to groom' }],
    themes: ['Girl Child Education', 'Self-Respect', 'Defiance of Dowry'],
    characterAnalysis: [{ name: 'Bholi (Sulekha)', traits: ['Courageous', 'Self-reliant', 'Articulate'], description: 'From a timid, neglected child to an empowered, fearless woman.' }],
    literaryDevices: [{ device: 'Metamorphosis', explanation: 'Transformation from stammering child to fearless woman.', example: 'Bholi threw the garland into the fire.' }],
    ncertQuestions: [{ question: 'Why is Bholi’s real name Sulekha? Does she like it?', answer: 'Her real name is Sulekha, meaning one with good sense. She embodies it by rejecting injustice.' }],
    pyqs: [{ year: '2024', question: 'How did Bholi’s teacher play an important role in changing her life?', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'Why did Bholi refuse to marry Bishamber Nath?', options: ['He was old', 'He demanded 5000 rupees dowry and insulted her father', 'She loved someone else', 'She hated weddings'], answer: 'He demanded 5000 rupees dowry and insulted her father', explanation: 'She valued self-respect over a marriage of compromise.' }],
    mcqs: [
      { id: 371, question: 'Author?', options: ['K.A. Abbas', 'Wells', 'Maupassant', 'Bond'], correctIndex: 0, explanation: 'K.A. Abbas.' },
      { id: 372, question: 'Real name of Bholi?', options: ['Sulekha', 'Radha', 'Mangla', 'Champa'], correctIndex: 0, explanation: 'Sulekha.' },
      { id: 373, question: 'Why did she stammer?', options: ['Brain damage in childhood fall', 'Fear', 'Inherited', 'Injury'], correctIndex: 0, explanation: 'Fell off cot when 10 months old.' },
      { id: 374, question: 'Who demanded dowry?', options: ['Bishamber Nath', 'Tehsildar', 'Ramlal', 'Collector'], correctIndex: 0, explanation: 'Bishamber Nath.' },
      { id: 375, question: 'What did Bholi want to do in future?', options: ['Teach in her school and serve parents', 'Move to city', 'Open shop', 'Travel'], correctIndex: 0, explanation: 'Teach in the same school.' }
    ],
    summary: 'Education transforms a timid girl into a fearless champion of self-respect.'
  },
  {
    id: 'supp-9',
    title: 'The Book That Saved the Earth',
    author: 'Claire Boiko',
    category: 'supplementary',
    number: 9,
    overview: 'A humorous 25th-century sci-fi play about Martians planning to invade Earth, who abandon their mission after misinterpreting a nursery rhyme book (Mother Goose) as military secrets.',
    objectives: ['Appreciate sci-fi comedy and parody.', 'Understand how reading and literature enrich humanity.'],
    context: 'Museum of Ancient History, Centura, 2543 AD.',
    explanation: 'Martian Commander Think-Tank plans an invasion of Earth ("Earth scum"). They capture a book of nursery rhymes (Mother Goose). Misinterpreting rhymes like "Humpty Dumpty" and "Mistress Mary" as advanced earth defense secrets about space navies and growing explosives, Think-Tank panics and orders total evacuation of Mars.',
    stanzaOrParagraphs: [{ heading: 'The Martian Misinterpretation', text: 'Think-Tank mistakes nursery rhymes for Earth combat intelligence.' }],
    vocabulary: [{ word: 'Martian', meaning: 'Inhabitant of Mars' }, { word: 'Invasion', meaning: 'Military offensive' }],
    themes: ['Humor in Misunderstanding', 'Power of Literature', 'Anti-War Satire'],
    characterAnalysis: [{ name: 'Think-Tank', traits: ['Pompous', 'Ignorant', 'Cowardly'], description: 'A Martian ruler with a giant balloon brain who is easily fooled by nursery rhymes.' }],
    literaryDevices: [{ device: 'Dramatic Irony / Parody', explanation: 'Readers know nursery rhymes are harmless children poems.', example: 'Mistress Mary’s garden growing cockle shells of space bombs.' }],
    ncertQuestions: [{ question: 'What book saved the Earth from Martian invasion?', answer: 'A book of nursery rhymes titled "Mother Goose".' }],
    pyqs: [{ year: '2023', question: 'How did a simple nursery rhyme book become a weapon to save Earth?', marks: 5, type: 'Long Answer' }],
    competencyQuestions: [{ question: 'Why did Think-Tank interpret "Humpty Dumpty sat on a wall" as a threat to Mars?', options: ['He was foolish', 'He thought Earthlings had invincible egg-men attacking Martian spaceships', 'He liked eggs', 'He translated it wrong'], answer: 'He thought Earthlings had invincible egg-men attacking Martian spaceships', explanation: 'His arrogance and ignorance led to absurd conclusions.' }],
    mcqs: [
      { id: 381, question: 'Author?', options: ['Claire Boiko', 'Wells', 'Abbas', 'Arthur'], correctIndex: 0, explanation: 'Claire Boiko.' },
      { id: 382, question: 'Ruler of Mars?', options: ['Think-Tank', 'Noodle', 'Omega', 'Alpha'], correctIndex: 0, explanation: 'Great and Mighty Think-Tank.' },
      { id: 383, question: 'Title of the saved book?', options: ['Mother Goose', 'Alice in Wonderland', 'Aesop Fables', 'Grimm Fairy Tales'], correctIndex: 0, explanation: 'Mother Goose nursery rhymes.' },
      { id: 384, question: 'Where did Martians escape to?', options: ['Alpha Centauri', 'Venus', 'Moon', 'Pluto'], correctIndex: 1, explanation: 'Mars evacuated, fled to Alpha Centauri.' },
      { id: 385, question: 'Century of setting?', options: ['25th Century (2543)', '21st', '30th', '20th'], correctIndex: 0, explanation: '25th century.' }
    ],
    summary: 'A hilarious sci-fi comedy proving children books can be surprisingly formidable.'
  }
];

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'tenses',
    title: '1. Tenses (Form & Usage)',
    description: 'Master past, present, and future tenses for flawless error-correction and sentence completion.',
    concept: 'Tenses indicate the time of an action and its state of completion (Simple, Continuous, Perfect, Perfect Continuous).',
    rules: [
      'Present Simple is used for habitual actions and universal truths.',
      'Present Continuous expresses actions happening at the moment of speaking.',
      'Past Simple denotes completed actions in the past with specific time markers.',
      'Future Tense expresses predictions or intentions.'
    ],
    examples: [
      { incorrect: 'He go to school everyday.', correct: 'He goes to school every day.', explanation: 'Third-person singular present simple takes "goes".' },
      { incorrect: 'I have seen him yesterday.', correct: 'I saw him yesterday.', explanation: 'Specific past time marker ("yesterday") requires Past Simple, not Present Perfect.' }
    ],
    commonMistakes: [
      'Mixing up simple past with past participle (e.g., "He has wrote").',
      'Forgetting auxiliary verbs in interrogative sentences.'
    ],
    exercises: Array.from({ length: 50 }, (_, i) => ({
      id: 100 + i + 1,
      type: (i % 3 === 0 ? 'editing' : i % 3 === 1 ? 'mcq' : 'fill') as any,
      question: i % 3 === 0 
        ? `Find error & correction in line ${i+1}: "She go to market every Sunday and buy fruits."` 
        : i % 3 === 1 
        ? `Choose correct tense form for Q${i+1}: "By next year, we ______ in this house for ten years."` 
        : `Fill in blank for Q${i+1}: "Water ______ at 100°C under normal atmospheric pressure."`,
      options: i % 3 === 1 ? ['will live', 'have lived', 'will have lived', 'lived'] : undefined,
      correctAnswer: i % 3 === 0 ? 'go -> goes' : i % 3 === 1 ? 'will have lived' : 'boils',
      explanation: `Explanation for tenses question #${i+1}: Ensures agreement with temporal markers and aspect rules.`
    }))
  },
  {
    id: 'modals',
    title: '2. Modals',
    description: 'Express permission, obligation, advice, and possibility using auxiliary verbs.',
    concept: 'Modal verbs (can, could, may, might, shall, should, will, would, must, ought to) modify the mood of the main verb.',
    rules: [
      'Use "must" for strict obligation and legal requirements.',
      'Use "should" or "ought to" for moral advice and duty.',
      'Use "can" for ability and "could" for polite requests or past ability.'
    ],
    examples: [
      { incorrect: 'You must to submit your homework.', correct: 'You must submit your homework.', explanation: 'Modals are followed directly by bare infinitive (without "to").' }
    ],
    commonMistakes: [
      'Adding "-s" to modal verbs for third-person singular ("He cans do it" is incorrect).',
      'Using "to" after modals (except ought to).'
    ],
    exercises: Array.from({ length: 50 }, (_, i) => ({
      id: 200 + i + 1,
      type: (i % 2 === 0 ? 'mcq' : 'editing') as any,
      question: i % 2 === 0 
        ? `Choose appropriate modal for Q${i+1}: "You ______ submit your assignment by Monday without fail."` 
        : `Find error & correction in Q${i+1}: "You should to apologize for your mistake."`,
      options: i % 2 === 0 ? ['can', 'might', 'must', 'could'] : undefined,
      correctAnswer: i % 2 === 0 ? 'must' : 'should to -> should',
      explanation: `Explanation for modals question #${i+1}: Strict obligation takes 'must', and modals take bare infinitives.`
    }))
  },
  {
    id: 'concord',
    title: '3. Subject-Verb Concord',
    description: 'Ensure verbs agree in number and person with their subjects.',
    concept: 'A singular subject takes a singular verb; a plural subject takes a plural verb.',
    rules: [
      'Two singular subjects connected by "and" usually take a plural verb (e.g., "Ravi and Shyam are playing").',
      'When two subjects are joined by "as well as", "with", "along with", the verb agrees with the first subject.',
      'Words like "each", "every", "everyone", "someone" take singular verbs.'
    ],
    examples: [
      { incorrect: 'Every boy and girl were given a prize.', correct: 'Every boy and girl was given a prize.', explanation: '"Every" makes the subject singular, taking a singular verb "was".' }
    ],
    commonMistakes: [
      'Being misled by phrases intervening between subject and verb.',
      'Treating collective nouns incorrectly.'
    ],
    exercises: Array.from({ length: 50 }, (_, i) => ({
      id: 300 + i + 1,
      type: 'mcq',
      question: `Choose correct verb form for Q${i+1}: "Either the teacher or the students ______ present in the lab."`,
      options: ['is', 'are', 'has', 'was'],
      correctAnswer: 'are',
      explanation: `Explanation for concord question #${i+1}: Verb agrees with the nearer subject ("students" is plural).`
    }))
  },
  {
    id: 'determiners',
    title: '4. Determiners',
    description: 'Master articles (a, an, the), quantifiers (much, many, little, few), and demonstratives.',
    concept: 'Determiners introduce noun phrases and specify their reference.',
    rules: [
      'Use "few" (negative/hardly any) and "a few" (some) with countable plural nouns.',
      'Use "little" and "a little" with uncountable nouns.',
      'Use "much" for uncountable nouns and "many" for countable nouns.'
    ],
    examples: [
      { incorrect: 'He has much books in his library.', correct: 'He has many books in his library.', explanation: '"Books" is countable plural, so use "many" instead of "much".' }
    ],
    commonMistakes: [
      'Confusing "few" with "a few".',
      'Misusing "any" and "some" in affirmative sentences.'
    ],
    exercises: Array.from({ length: 50 }, (_, i) => ({
      id: 400 + i + 1,
      type: 'mcq',
      question: `Choose correct determiner for Q${i+1}: "He has spent ______ money he had on books."`,
      options: ['a little', 'the little', 'few', 'many'],
      correctAnswer: 'the little',
      explanation: `Explanation for determiner question #${i+1}: 'The little' denotes specific small quantity remaining.`
    }))
  },
  {
    id: 'reported-speech',
    title: '5. Reported Speech (Narration)',
    description: 'Convert direct dialogue into indirect speech across statements, questions, and commands.',
    concept: 'Reported speech conveys what someone said without quoting them directly, shifting pronouns, tenses, and time markers.',
    rules: [
      'Present tense shifts to corresponding past tense when reporting verb is in past tense.',
      'Questions drop question marks and use "if/whether" for yes-no questions or wh-words for wh-questions.',
      'Commands use infinitive verbs ("told him to go").'
    ],
    examples: [
      { incorrect: 'He said that he is going home.', correct: 'He said that he was going home.', explanation: 'Present continuous ("is going") shifts to past continuous ("was going") after past reporting verb.' }
    ],
    commonMistakes: [
      'Failing to change time expressions (e.g., "today" to "that day").',
      'Retaining question marks in indirect interrogative sentences.'
    ],
    exercises: Array.from({ length: 50 }, (_, i) => ({
      id: 500 + i + 1,
      type: 'mcq',
      question: `Convert to indirect speech Q${i+1}: Rahul said, "I am writing a letter now."`,
      options: [
        'Rahul said that he is writing a letter now.',
        'Rahul said that he was writing a letter then.',
        'Rahul said that he wrote a letter.',
        'Rahul said that he has been writing.'
      ],
      correctAnswer: 'Rahul said that he was writing a letter then.',
      explanation: `Explanation for narration question #${i+1}: Tense shifts to past continuous and 'now' changes to 'then'.`
    }))
  },
  {
    id: 'editing-omission',
    title: '6. Editing & Omission Exercises',
    description: 'Practice spotting errors in lines and supplying missing words for board examination questions.',
    concept: 'Editing requires identifying an incorrect word and writing correction; Omission requires finding where a word is missing.',
    rules: [
      'Read through the whole passage once to grasp context.',
      'Check verb tenses, prepositions, determiners, and number agreement line by line.'
    ],
    examples: [
      { incorrect: 'Trees is vital for life.', correct: 'Trees are vital for life.', explanation: 'Plural subject "Trees" requires plural verb "are".' }
    ],
    commonMistakes: [
      'Overlooking preposition errors.',
      'Confusing article usage.'
    ],
    exercises: Array.from({ length: 50 }, (_, i) => ({
      id: 600 + i + 1,
      type: 'editing',
      question: `Find error & correction for Q${i+1}: "One of my friend received an award yesterday."`,
      correctAnswer: 'friend -> friends',
      explanation: `Explanation for editing question #${i+1}: 'One of' takes plural noun.'`
    }))
  }
];

export const WRITING_MODULES: WritingModule[] = [
  {
    id: 'formal-letter',
    title: 'Formal Letter Writing',
    formatDescription: 'Official letters to editors, authorities, or for placing orders/making inquiries following the strict CBSE 8-part format.',
    markingScheme: [
      { criteria: 'Format (Sender, Date, Receiver, Subject, Salutation, Subscription)', marks: 1, description: 'Must follow correct alignment and spacing.' },
      { criteria: 'Content', marks: 2, description: 'Relevant points, clarity of purpose, and logical argument.' },
      { criteria: 'Expression (Grammar, Spelling, Coherence)', marks: 2, description: 'Fluency, accurate syntax, and appropriate formal tone.' }
    ],
    structure: [
      { step: '1. Sender’s Address', detail: 'Top left corner.' },
      { step: '2. Date', detail: 'Expanded format (e.g., 15 October 2026).' },
      { step: '3. Receiver’s Designation & Address', detail: 'The Editor / The Commissioner.' },
      { step: '4. Subject', detail: 'Concise statement summarizing the letter.' },
      { step: '5. Salutation', detail: 'Sir / Madam.' },
      { step: '6. Body of the Letter', detail: 'Para 1: Introduction; Para 2: Detail/Problem; Para 3: Conclusion/Action expected.' },
      { step: '7. Complimentary Close', detail: 'Yours sincerely / Yours faithfully.' },
      { step: '8. Signature / Name', detail: 'Full name and designation if applicable.' }
    ],
    examples: [
      {
        title: 'Letter to the Editor on Reckless Driving',
        prompt: 'You are Rohan/Ridhima, living at 42, Civil Lines, Delhi. Write a letter to the Editor of The National Daily regarding the alarming increase in reckless driving in your locality.',
        sample: '42, Civil Lines\nDelhi\n\n15 October 2026\n\nThe Editor\nThe National Daily\nNew Delhi\n\nSubject: Growing menace of reckless driving in Civil Lines\n\nSir/Madam,\nThrough the columns of your esteemed newspaper, I wish to draw the attention of the concerned authorities towards the alarming rise in reckless driving...',
        breakdown: ['Clear formal tone', 'Strong opening paragraph', 'Actionable conclusion']
      }
    ],
    practicePrompts: [
      { id: 1, prompt: 'Write a letter to the Municipal Commissioner complaining about irregular water supply in your area.', hints: ['Mention area name', 'State duration of problem', 'Request urgent valve inspection'] }
    ]
  },
  {
    id: 'analytical-paragraph',
    title: 'Analytical Paragraph Writing',
    formatDescription: 'A 100-120 word analytical description based on a chart, bar graph, pie chart, data table, or cue.',
    markingScheme: [
      { criteria: 'Content', marks: 2, description: 'Accurate interpretation of data, trends, and comparisons.' },
      { criteria: 'Organization', marks: 2, description: 'Logical sequencing, cohesion, and paragraph flow.' },
      { criteria: 'Accuracy', marks: 1, description: 'Grammar, spelling, and precise vocabulary.' }
    ],
    structure: [
      { step: 'Introduction', detail: 'State what the chart/graph depicts in 1 sentence.' },
      { step: 'Body Paragraph 1', detail: 'Highlight overall trends, highest/lowest values, and major contrasts.' },
      { step: 'Body Paragraph 2', detail: 'Provide detailed comparisons or sub-trends.' },
      { step: 'Conclusion', detail: 'Summarize the overall implication or concluding takeaway.' }
    ],
    examples: [
      {
        title: 'Preferences for Leisure Activities',
        prompt: 'The chart below shows the changing preferences of teenagers regarding leisure activities from 2015 to 2025. Write an analytical paragraph in 100-120 words.',
        sample: 'The given bar chart illustrates the shift in leisure preferences among teenagers over a decade from 2015 to 2025. In 2015, outdoor sports were the most popular activity, chosen by 45% of teens, whereas digital gaming accounted for only 20%. However, by 2025, a dramatic reversal is observed...',
        breakdown: ['Clear opening statement', 'Comparative statistics', 'Precise trend analysis']
      }
    ],
    practicePrompts: [
      { id: 1, prompt: 'Analyze the given data on e-waste generation across 5 metropolitan cities in India.', hints: ['Compare highest and lowest cities', 'Highlight percentage growth', 'Suggest recycling measures'] }
    ]
  }
];

export const SAMPLE_PASSAGES: ReadingPassage[] = [
  {
    id: 'passage-1',
    title: 'The Art of Mindful Reading in the Digital Age',
    type: 'discursive',
    source: 'Educational Research Quarterly',
    passage: `In an era defined by hyper-connected digital feeds and 280-character soundbites, the contemplative practice of deep reading is facing an unprecedented challenge. Reading is not merely a passive decoding of visual symbols; it is an active, immersive cognitive apprenticeship. When we engage with sustained literary texts, our brains construct elaborate mental simulations, activating neural circuits associated with empathy, critical reasoning, and analogical problem-solving.\n\nNeuroscientific studies reveal that deep reading encourages "cortical recycling," repurposing brain regions originally evolved for object recognition to decode abstract language. Unlike rapid skimming across screens—which trains the brain to scan for keywords and bullet points—literary immersion demands patience. It requires the reader to inhabit another consciousness, navigate complex syntactic architecture, and wrestle with moral ambiguity. Consequently, educators argue that preserving deep reading in secondary curricula is vital not just for academic success, but for the preservation of nuanced human empathy in a polarized world.`,
    questions: [
      {
        id: 1,
        question: 'Based on the passage, what distinguishes deep reading from rapid screen skimming?',
        options: [
          'Screen skimming is faster and improves comprehension.',
          'Deep reading demands patience, mental simulation, and empathy, whereas skimming scans for keywords.',
          'Deep reading uses fewer neural circuits.',
          'Skimming is recommended for literary novels.'
        ],
        correctIndex: 1,
        explanation: 'The passage explicitly contrasts rapid skimming (searching for keywords) with deep immersion (demanding patience and building empathy).'
      },
      {
        id: 2,
        question: 'What does the term "cortical recycling" refer to in the context of the passage?',
        options: [
          'Recycling old paper books.',
          'Repurposing brain regions originally evolved for object recognition to decode language.',
          'Deleting digital browser history.',
          'Resting the eyes after reading.'
        ],
        correctIndex: 1,
        explanation: 'Paragraph 2 defines cortical recycling as repurposing brain regions originally evolved for object recognition.'
      },
      {
        id: 3,
        question: 'Why do educators consider deep reading vital in a polarized world?',
        options: [
          'It helps students pass multiple-choice exams.',
          'It preserves nuanced human empathy by allowing readers to inhabit another consciousness.',
          'It increases internet speed.',
          'It reduces screen time.'
        ],
        correctIndex: 1,
        explanation: 'The text states deep reading is vital "for the preservation of nuanced human empathy in a polarized world."'
      },
      {
        id: 4,
        question: 'Which word is closest in meaning to "immersion" as used in the passage?',
        options: [
          'Surface scanning',
          'Complete involvement or absorption',
          'Temporary glance',
          'Digital archiving'
        ],
        correctIndex: 1,
        explanation: 'Immersion means deep absorption or involvement in an activity or text.'
      }
    ]
  }
];

