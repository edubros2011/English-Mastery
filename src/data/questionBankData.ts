import { QuestionBankItem } from '../types';

export const QUESTION_BANK: QuestionBankItem[] = [
  {
    id: 'qb-1',
    chapterId: 'prose-1',
    chapterTitle: 'A Letter to God',
    section: 'prose',
    type: 'MCQ',
    marks: 1,
    difficulty: 'Easy',
    question: 'Where was Lencho’s house situated?',
    options: ['At the bottom of the hill', 'On the crest of a low hill', 'In the middle of the market', 'Near the river bank'],
    answer: 'On the crest of a low hill',
    explanation: 'The house sat on the crest of a low hill overlooking the valley.',
    isPyq: true,
    pyqYear: '2023'
  },
  {
    id: 'qb-2',
    chapterId: 'prose-1',
    chapterTitle: 'A Letter to God',
    section: 'prose',
    type: 'SA',
    marks: 2,
    difficulty: 'Medium',
    question: 'Why did Lencho write a letter to God?',
    answer: 'Lencho wrote a letter to God because his entire corn crop was destroyed by a severe hailstorm, and he feared his family would starve.',
    explanation: 'His absolute faith led him to appeal directly to the Almighty for 100 pesos.',
    isPyq: true,
    pyqYear: '2022'
  },
  {
    id: 'qb-3',
    chapterId: 'prose-2',
    chapterTitle: 'Nelson Mandela: Long Walk to Freedom',
    section: 'prose',
    type: 'LA',
    marks: 5,
    difficulty: 'Hard',
    question: 'Describe the inauguration ceremony of 10 May 1994 in Pretoria.',
    answer: 'The inauguration took place in the sandstone amphitheatre formed by the Union Buildings in Pretoria, attended by leaders from more than 140 countries. Two national anthems were sung, symbolizing equality and reconciliation.',
    explanation: 'This marked the birth of South Africa’s first democratic, non-racial government.',
    isPyq: true,
    pyqYear: '2024'
  },
  {
    id: 'qb-4',
    chapterId: 'poetry-1',
    chapterTitle: 'Dust of Snow',
    section: 'poetry',
    type: 'Competency',
    marks: 3,
    difficulty: 'Medium',
    question: 'How did the simple action of the crow change the poet’s state of mind?',
    answer: 'The falling of snow particles shook off the poet’s gloom and regret, instantly refreshing his spirit and saving the rest of his day from despair.',
    explanation: 'Demonstrates how ordinary nature heals human melancholy.'
  },
  {
    id: 'qb-5',
    chapterId: 'supp-1',
    chapterTitle: 'A Triumph of Surgery',
    section: 'supplementary',
    type: 'MCQ',
    marks: 1,
    difficulty: 'Easy',
    question: 'What was Tricki suffering from?',
    options: ['A broken paw', 'Greed and overfeeding', 'A viral infection', 'Blindness'],
    answer: 'Greed and overfeeding',
    explanation: 'Tricki was pampered with rich food which made him grossly obese.'
  },
  {
    id: 'qb-6',
    chapterId: 'grammar',
    chapterTitle: 'Grammar - Tenses',
    section: 'grammar',
    type: 'VSA',
    marks: 1,
    difficulty: 'Medium',
    question: 'Fill in the blank with the correct form of the verb: "Look! The children ______ (play) in the rain."',
    options: ['play', 'are playing', 'played', 'were playing'],
    answer: 'are playing',
    explanation: '"Look!" indicates an ongoing action in the present continuous tense.'
  }
];
