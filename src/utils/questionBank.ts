// Question Bank Types
export interface Question {
  id: string;
  type: 'multiple-choice';
  section: string;
  difficulty: 'easy' | 'medium' | 'hard';
  text: string;
  options: string[];
  correct: number;
  explanation: string;
}

// VARK Questions (4 questions)
export const varkQuestions: Question[] = [
  {
    id: 'vark-1',
    type: 'multiple-choice',
    section: 'VARK',
    difficulty: 'medium',
    text: 'When studying for an exam, which method helps you remember information best?',
    options: [
      'Creating diagrams and mind maps',
      'Discussing topics with study groups',
      'Reading and re-writing notes',
      'Using practical examples and case studies'
    ],
    correct: 0,
    explanation: 'Visual preference'
  },
  {
    id: 'vark-2',
    type: 'multiple-choice',
    section: 'VARK',
    difficulty: 'medium',
    text: 'How do you prefer to learn about a new topic?',
    options: [
      'Watching video demonstrations',
      'Listening to lectures and explanations',
      'Reading textbooks and articles',
      'Trying it out hands-on'
    ],
    correct: 0,
    explanation: 'Learning style preference'
  },
  {
    id: 'vark-3',
    type: 'multiple-choice',
    section: 'VARK',
    difficulty: 'medium',
    text: 'When solving a complex problem, what approach works best for you?',
    options: [
      'Drawing diagrams or flowcharts',
      'Talking through it with others',
      'Writing down step-by-step instructions',
      'Working with physical models'
    ],
    correct: 0,
    explanation: 'Problem-solving preference'
  },
  {
    id: 'vark-4',
    type: 'multiple-choice',
    section: 'VARK',
    difficulty: 'medium',
    text: 'How do you best remember historical events?',
    options: [
      'Through timelines and maps',
      'By listening to historical narratives',
      'Reading historical accounts',
      'Visiting historical sites'
    ],
    correct: 0,
    explanation: 'Memory preference'
  }
];

// PASCO Questions (7 questions)
export const pascoQuestions: Question[] = [
  {
    id: 'pasco-1',
    type: 'multiple-choice',
    section: 'PASCO - Logical Reasoning',
    difficulty: 'hard',
    text: 'If all roses are flowers, and some flowers fade quickly, which conclusion can be drawn?',
    options: [
      'All roses fade quickly',
      'Some roses may fade quickly',
      'No roses fade quickly',
      'All flowers are roses'
    ],
    correct: 1,
    explanation: 'This tests logical deduction and syllogistic reasoning'
  },
  {
    id: 'pasco-2',
    type: 'multiple-choice',
    section: 'PASCO - Analytical Ability',
    difficulty: 'hard',
    text: 'In a sequence: 2, 6, 12, 20, 30, what comes next?',
    options: ['42', '40', '36', '44'],
    correct: 0,
    explanation: 'Pattern: Add 4, then 6, then 8, then 10, then 12'
  },
  {
    id: 'pasco-3',
    type: 'multiple-choice',
    section: 'PASCO - Memory',
    difficulty: 'medium',
    text: 'After reading a passage about climate change, which detail would you most likely remember?',
    options: [
      'Specific temperature data',
      'The overall argument structure',
      'Key statistics and figures',
      'The conclusion and implications'
    ],
    correct: 3,
    explanation: 'Tests memory retention patterns'
  },
  {
    id: 'pasco-4',
    type: 'multiple-choice',
    section: 'PASCO - Spatial Ability',
    difficulty: 'hard',
    text: 'If a cube is painted red and cut into 27 smaller equal cubes, how many small cubes have exactly two red faces?',
    options: ['12', '8', '6', '4'],
    correct: 0,
    explanation: 'Tests spatial visualization'
  },
  {
    id: 'pasco-5',
    type: 'multiple-choice',
    section: 'PASCO - Decision Making',
    difficulty: 'medium',
    text: 'In a time-constrained situation with multiple tasks, which approach is most effective?',
    options: [
      'Complete tasks in order of difficulty',
      'Prioritize based on importance and urgency',
      'Delegate all possible tasks',
      'Work on multiple tasks simultaneously'
    ],
    correct: 1,
    explanation: 'Tests decision-making under pressure'
  },
  {
    id: 'pasco-6',
    type: 'multiple-choice',
    section: 'PASCO - Pattern Recognition',
    difficulty: 'hard',
    text: 'What pattern completes the sequence: AABABC, ABBACD, ABCADE, ?',
    options: ['ABCDAF', 'ABBCDE', 'ABCDEF', 'ACDABE'],
    correct: 0,
    explanation: 'Tests pattern recognition in sequences'
  },
  {
    id: 'pasco-7',
    type: 'multiple-choice',
    section: 'PASCO - Critical Thinking',
    difficulty: 'hard',
    text: 'Which statement best identifies a potential flaw in an argument?',
    options: [
      'Correlation implies causation',
      'Multiple sources cited',
      'Statistical evidence provided',
      'Expert opinions referenced'
    ],
    correct: 0,
    explanation: 'Tests critical analysis of arguments'
  }
];

// Subject Knowledge Questions (7 questions)
export const subjectQuestions: Question[] = [
  {
    id: 'sub-1',
    type: 'multiple-choice',
    section: 'Indian Polity',
    difficulty: 'medium',
    text: 'Which Article of the Indian Constitution deals with the President\'s power to declare Financial Emergency?',
    options: ['Article 352', 'Article 356', 'Article 360', 'Article 368'],
    correct: 2,
    explanation: 'Article 360 deals with Financial Emergency'
  },
  {
    id: 'sub-2',
    type: 'multiple-choice',
    section: 'Economics',
    difficulty: 'hard',
    text: 'Which of the following is NOT a function of the Reserve Bank of India?',
    options: [
      'Banker to the Government',
      'Issue of currency',
      'Credit rating of companies',
      'Lender of last resort'
    ],
    correct: 2,
    explanation: 'Credit rating is done by credit rating agencies, not RBI'
  },
  {
    id: 'sub-3',
    type: 'multiple-choice',
    section: 'Geography',
    difficulty: 'medium',
    text: 'Which river forms the largest peninsular delta in India?',
    options: ['Godavari', 'Krishna', 'Kaveri', 'Mahanadi'],
    correct: 0,
    explanation: 'Godavari forms the largest peninsular delta'
  },
  {
    id: 'sub-4',
    type: 'multiple-choice',
    section: 'History',
    difficulty: 'hard',
    text: 'Who among the following was the founder of the Satya Shodhak Samaj?',
    options: [
      'Jyotirao Phule',
      'B.R. Ambedkar',
      'Savitribai Phule',
      'Rajarshi Shahu'
    ],
    correct: 0,
    explanation: 'Jyotirao Phule founded Satya Shodhak Samaj in 1873'
  },
  {
    id: 'sub-5',
    type: 'multiple-choice',
    section: 'Science',
    difficulty: 'medium',
    text: 'Which of the following is a renewable source of energy?',
    options: ['Coal', 'Natural Gas', 'Geothermal Energy', 'Petroleum'],
    correct: 2,
    explanation: 'Geothermal energy is a renewable source'
  },
  {
    id: 'sub-6',
    type: 'multiple-choice',
    section: 'Current Affairs',
    difficulty: 'medium',
    text: 'Which Indian state implemented the "Mukhyamantri Ladli Behna Yojana" in 2023?',
    options: [
      'Madhya Pradesh',
      'Uttar Pradesh',
      'Rajasthan',
      'Gujarat'
    ],
    correct: 0,
    explanation: 'Madhya Pradesh implemented this scheme for women\'s welfare'
  },
  {
    id: 'sub-7',
    type: 'multiple-choice',
    section: 'International Relations',
    difficulty: 'hard',
    text: 'Which organization launched the "Belt and Road Initiative"?',
    options: [
      'China',
      'European Union',
      'World Bank',
      'United Nations'
    ],
    correct: 0,
    explanation: 'China launched the Belt and Road Initiative in 2013'
  }
];