import { MockExam } from '../types';

export const SAMPLE_PAPERS: MockExam[] = [
  {
    id: 'paper-1',
    title: 'Paper 1 — Foundation Practice',
    type: 'Foundation',
    durationMinutes: 180,
    totalMarks: 80,
    description: 'Designed to test fundamental literature comprehension, grammar rules, and basic writing skills.',
    instructions: [
      'Attempt all questions carefully.',
      'Read the passage thoroughly before answering reading comprehension.',
      'Check answers against marking guidance upon completion.'
    ],
    sections: [
      {
        name: 'Section A — Reading Skills',
        marks: 20,
        description: 'Discursive and factual reading comprehension.',
        questions: [
          {
            id: 'p1-q1',
            number: 1,
            question: 'Based on your reading of the passage on deep reading, what is the primary benefit of literary immersion?',
            type: 'subjective',
            marks: 5
          },
          {
            id: 'p1-q2',
            number: 2,
            question: 'Which brain region repurposing is mentioned as cortical recycling?',
            type: 'mcq',
            options: ['Object recognition region', 'Auditory cortex', 'Motor strip', 'Visual memory only'],
            correctAnswer: 0,
            marks: 1
          }
        ]
      },
      {
        name: 'Section B — Grammar',
        marks: 10,
        description: 'Tenses, modals, and editing.',
        questions: [
          {
            id: 'p1-q3',
            number: 3,
            question: 'Fill in the blank: "If I ______ a bird, I would fly."',
            type: 'mcq',
            options: ['am', 'was', 'were', 'have been'],
            correctAnswer: 2,
            marks: 1
          }
        ]
      },
      {
        name: 'Section C — Literature',
        marks: 40,
        description: 'First Flight prose, poetry, and Supplementary questions.',
        questions: [
          {
            id: 'p1-q4',
            number: 4,
            question: 'Explain Lencho’s absolute faith in God in "A Letter to God".',
            type: 'subjective',
            marks: 6
          }
        ]
      },
      {
        name: 'Section D — Creative Writing Skills',
        marks: 10,
        description: 'Formal letters and analytical paragraphs.',
        questions: [
          {
            id: 'p1-q5',
            number: 5,
            question: 'Write a formal letter to the editor regarding water scarcity in your locality.',
            type: 'subjective',
            marks: 5
          }
        ]
      }
    ]
  },
  {
    id: 'paper-2',
    title: 'Paper 2 — Competency Practice',
    type: 'Competency',
    durationMinutes: 180,
    totalMarks: 80,
    description: 'Focuses on critical thinking, inference, application, and competency-based questions.',
    instructions: [
      'Focus on analytical reasoning and textual evidence.',
      'Manage your time across all four sections.'
    ],
    sections: [
      {
        name: 'Section A — Reading Skills',
        marks: 20,
        description: 'Case-based factual passages.',
        questions: [
          {
            id: 'p2-q1',
            number: 1,
            question: 'Analyze the trend in digital reading habits.',
            type: 'subjective',
            marks: 5
          }
        ]
      },
      {
        name: 'Section B — Grammar & Writing',
        marks: 20,
        description: 'Editing, gap-filling, and analytical paragraphs.',
        questions: [
          {
            id: 'p2-q2',
            number: 2,
            question: 'Write an analytical paragraph based on e-waste generation statistics.',
            type: 'subjective',
            marks: 5
          }
        ]
      },
      {
        name: 'Section C — Literature',
        marks: 40,
        description: 'Extract-based and competency questions.',
        questions: [
          {
            id: 'p2-q3',
            number: 3,
            question: 'Compare Mandela’s concept of freedom with Lencho’s concept of faith.',
            type: 'subjective',
            marks: 6
          }
        ]
      }
    ]
  },
  {
    id: 'paper-3',
    title: 'Paper 3 — Board Simulation 2027',
    type: 'Board Simulation 2027',
    durationMinutes: 180,
    totalMarks: 80,
    description: 'Exact CBSE 2026-27 sample paper structure and marks distribution for Board Exam 2027.',
    instructions: [
      'Strict adherence to CBSE 184 syllabus guidelines.',
      'Attempt all sections as instructed.'
    ],
    sections: [
      {
        name: 'Section A — Reading Comprehension (20 Marks)',
        marks: 20,
        description: 'Two unseen passages with MCQ and short answers.',
        questions: [
          {
            id: 'p3-q1',
            number: 1,
            question: 'Discursive passage inference question.',
            type: 'subjective',
            marks: 10
          },
          {
            id: 'p3-q2',
            number: 2,
            question: 'Case-based factual passage question.',
            type: 'subjective',
            marks: 10
          }
        ]
      },
      {
        name: 'Section B — Writing Skills & Grammar (20 Marks)',
        marks: 20,
        description: 'Grammar (10 marks) and Writing Tasks (10 marks).',
        questions: [
          {
            id: 'p3-q3',
            number: 3,
            question: 'Grammar gap-filling and editing items.',
            type: 'subjective',
            marks: 10
          },
          {
            id: 'p3-q4',
            number: 4,
            question: 'Letter to Editor or Analytical Paragraph.',
            type: 'subjective',
            marks: 10
          }
        ]
      },
      {
        name: 'Section C — Literature Textbook (40 Marks)',
        marks: 40,
        description: 'Extracts, short answers, and long answers from First Flight and Footprints.',
        questions: [
          {
            id: 'p3-q5',
            number: 5,
            question: 'Extract-based questions from prose and poetry.',
            type: 'subjective',
            marks: 10
          },
          {
            id: 'p3-q6',
            number: 6,
            question: 'Short answer questions (4 out of 5).',
            type: 'subjective',
            marks: 12
          },
          {
            id: 'p3-q7',
            number: 7,
            question: 'Long answer questions (1 out of 2).',
            type: 'subjective',
            marks: 6
          },
          {
            id: 'p3-q8',
            number: 8,
            question: 'Long answer from Supplementary reader.',
            type: 'subjective',
            marks: 6
          }
        ]
      }
    ]
  }
];
