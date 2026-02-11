/**
 * Sample subject & module data
 * In production, this can be fetched from Firestore
 */
export const SAMPLE_SUBJECTS = [
  {
    id: 'math',
    title: 'Mathematics',
    description: 'Explore algebra, calculus, and geometry through interactive modules',
    icon: '∑',
    color: '#00d4ff',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=250&fit=crop',
    prerequisites: 'Basic arithmetic',
    modules: [
      {
        id: 'math-1',
        title: 'Algebra Basics',
        description: 'Variables, expressions, and equations',
        estimatedTime: 30,
        difficulty: 'beginner',
        subtopics: [
          { title: 'Variables and Constants', content: 'Understanding variables as placeholders for numbers and constants as fixed values.' },
          { title: 'Basic Operations', content: 'Addition, subtraction, multiplication, and division with variables.' },
          { title: 'Solving Linear Equations', content: 'Step-by-step methods to isolate variables and find solutions.' }
        ]
      },
      {
        id: 'math-2',
        title: 'Calculus Foundations',
        description: 'Limits, derivatives, and integrals',
        estimatedTime: 45,
        difficulty: 'intermediate',
        subtopics: [
          { title: 'Understanding Limits', content: 'The concept of limits and how they form the basis of calculus.' },
          { title: 'Derivatives', content: 'Rate of change and the derivative function.' },
          { title: 'Integration Basics', content: 'Finding areas under curves using integrals.' }
        ]
      },
      {
        id: 'math-3',
        title: 'Geometry in Space',
        description: '3D shapes, vectors, and transformations',
        estimatedTime: 40,
        difficulty: 'intermediate',
        subtopics: [
          { title: '3D Coordinate Systems', content: 'Working with points in three-dimensional space.' },
          { title: 'Vectors and Operations', content: 'Vector addition, subtraction, and scalar multiplication.' },
          { title: 'Geometric Transformations', content: 'Translations, rotations, and scaling in 3D.' }
        ]
      },
    ],
  },
  {
    id: 'physics',
    title: 'Physics',
    description: 'Motion, energy, and the laws of nature',
    icon: 'Φ',
    color: '#b026ff',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop',
    prerequisites: 'Basic math',
    modules: [
      {
        id: 'physics-1',
        title: 'Classical Mechanics',
        description: 'Newton\'s laws and motion',
        estimatedTime: 35,
        difficulty: 'beginner',
        subtopics: [
          { title: 'Newton\'s First Law', content: 'An object at rest stays at rest, and an object in motion stays in motion unless acted upon by an unbalanced force.' },
          { title: 'Newton\'s Second Law', content: 'Force equals mass times acceleration (F=ma).' },
          { title: 'Newton\'s Third Law', content: 'For every action, there is an equal and opposite reaction.' }
        ]
      },
      {
        id: 'physics-2',
        title: 'Electromagnetism',
        description: 'Electricity, magnetism, and waves',
        estimatedTime: 50,
        difficulty: 'intermediate',
        subtopics: [
          { title: 'Electric Fields', content: 'The force fields created by electric charges.' },
          { title: 'Magnetic Fields', content: 'Fields produced by moving charges and magnets.' },
          { title: 'Electromagnetic Waves', content: 'Light and other waves as electromagnetic phenomena.' }
        ]
      },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    description: 'Code, algorithms, and software design',
    icon: '{ }',
    color: '#00fff5',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=250&fit=crop',
    prerequisites: 'None',
    modules: [
      {
        id: 'prog-1',
        title: 'JavaScript Fundamentals',
        description: 'Variables, functions, and DOM',
        estimatedTime: 40,
        difficulty: 'beginner',
        subtopics: [
          { title: 'Variables and Data Types', content: 'Declaring variables with var, let, const and understanding primitive types.' },
          { title: 'Functions', content: 'Defining and calling functions, parameters, and return values.' },
          { title: 'DOM Manipulation', content: 'Interacting with HTML elements using JavaScript.' }
        ]
      },
      {
        id: 'prog-2',
        title: 'React & Components',
        description: 'Building modern UIs',
        estimatedTime: 50,
        difficulty: 'intermediate',
        subtopics: [
          { title: 'Component Basics', content: 'Creating and using React components.' },
          { title: 'State and Props', content: 'Managing component state and passing data.' },
          { title: 'Hooks', content: 'Using useState, useEffect, and other React hooks.' }
        ]
      },
    ],
  },
  {
    id: 'biology',
    title: 'Biology',
    description: 'Life sciences, cells, and ecosystems',
    icon: '🧬',
    color: '#00ff88',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop',
    prerequisites: 'None',
    modules: [
      {
        id: 'bio-1',
        title: 'Cell Biology',
        description: 'Structure and function of cells',
        estimatedTime: 35,
        difficulty: 'beginner',
        subtopics: [
          { title: 'Cell Structure', content: 'Components of prokaryotic and eukaryotic cells.' },
          { title: 'Cell Membrane', content: 'The barrier that controls what enters and leaves the cell.' },
          { title: 'Cell Organelles', content: 'Specialized structures within cells and their functions.' }
        ]
      },
      {
        id: 'bio-2',
        title: 'Genetics',
        description: 'DNA, genes, and inheritance',
        estimatedTime: 45,
        difficulty: 'intermediate',
        subtopics: [
          { title: 'DNA Structure', content: 'The double helix and nucleotides.' },
          { title: 'Gene Expression', content: 'How genes are transcribed and translated.' },
          { title: 'Inheritance Patterns', content: 'Mendelian genetics and genetic variation.' }
        ]
      },
    ],
  },
  {
    id: 'chemistry',
    title: 'Chemistry',
    description: 'Matter, reactions, and chemical principles',
    icon: '⚗️',
    color: '#ff6b6b',
    image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=400&h=250&fit=crop',
    prerequisites: 'Basic math',
    modules: [
      {
        id: 'chem-1',
        title: 'Atomic Structure',
        description: 'Atoms, elements, and the periodic table',
        estimatedTime: 30,
        difficulty: 'beginner',
        subtopics: [
          { title: 'Atomic Theory', content: 'Historical development of atomic models.' },
          { title: 'Subatomic Particles', content: 'Protons, neutrons, and electrons.' },
          { title: 'Periodic Table', content: 'Organization and trends of elements.' }
        ]
      },
      {
        id: 'chem-2',
        title: 'Chemical Reactions',
        description: 'Balancing equations and reaction types',
        estimatedTime: 40,
        difficulty: 'intermediate',
        subtopics: [
          { title: 'Chemical Equations', content: 'Writing and balancing chemical reactions.' },
          { title: 'Reaction Types', content: 'Synthesis, decomposition, and redox reactions.' },
          { title: 'Stoichiometry', content: 'Quantitative relationships in chemical reactions.' }
        ]
      },
    ],
  },
  {
    id: 'history',
    title: 'History',
    description: 'World history, civilizations, and events',
    icon: '📜',
    color: '#ffd93d',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop',
    prerequisites: 'None',
    modules: [
      {
        id: 'hist-1',
        title: 'Ancient Civilizations',
        description: 'Early human societies and cultures',
        estimatedTime: 40,
        difficulty: 'beginner',
        subtopics: [
          { title: 'Mesopotamia', content: 'The cradle of civilization and early writing.' },
          { title: 'Ancient Egypt', content: 'Pyramids, pharaohs, and the Nile.' },
          { title: 'Indus Valley', content: 'Harappan civilization and urban planning.' }
        ]
      },
      {
        id: 'hist-2',
        title: 'World Wars',
        description: '20th century conflicts and their impact',
        estimatedTime: 50,
        difficulty: 'intermediate',
        subtopics: [
          { title: 'Causes of WWI', content: 'Nationalism, imperialism, and alliances.' },
          { title: 'WWI Events', content: 'Major battles and technological developments.' },
          { title: 'Interwar Period', content: 'Treaties, economic depression, and rise of dictators.' }
        ]
      },
    ],
  },
  {
    id: 'english',
    title: 'English Literature',
    description: 'Literature, writing, and language arts',
    icon: '📚',
    color: '#ff8a65',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop',
    prerequisites: 'Basic reading skills',
    modules: [
      {
        id: 'eng-1',
        title: 'Shakespeare',
        description: 'Elizabethan drama and poetry',
        estimatedTime: 45,
        difficulty: 'intermediate',
        subtopics: [
          { title: 'Shakespeare\'s Life', content: 'Biography and historical context.' },
          { title: 'Tragedies', content: 'Hamlet, Macbeth, and themes of ambition.' },
          { title: 'Comedies', content: 'A Midsummer Night\'s Dream and romantic elements.' }
        ]
      },
      {
        id: 'eng-2',
        title: 'Modern Literature',
        description: '20th century authors and works',
        estimatedTime: 40,
        difficulty: 'intermediate',
        subtopics: [
          { title: 'The Great Gatsby', content: 'F. Scott Fitzgerald and the Jazz Age.' },
          { title: '1984', content: 'George Orwell and dystopian fiction.' },
          { title: 'Literary Modernism', content: 'Stream of consciousness and experimental forms.' }
        ]
      },
    ],
  },
  {
    id: 'economics',
    title: 'Economics',
    description: 'Markets, money, and economic systems',
    icon: '💰',
    color: '#4ecdc4',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop',
    prerequisites: 'Basic math',
    modules: [
      {
        id: 'econ-1',
        title: 'Microeconomics',
        description: 'Individual markets and decision-making',
        estimatedTime: 35,
        difficulty: 'beginner',
        subtopics: [
          { title: 'Supply and Demand', content: 'How markets determine prices.' },
          { title: 'Consumer Choice', content: 'Utility maximization and preferences.' },
          { title: 'Market Structures', content: 'Perfect competition, monopoly, and oligopoly.' }
        ]
      },
      {
        id: 'econ-2',
        title: 'Macroeconomics',
        description: 'National economies and policies',
        estimatedTime: 45,
        difficulty: 'intermediate',
        subtopics: [
          { title: 'GDP and Growth', content: 'Measuring economic output and expansion.' },
          { title: 'Inflation and Unemployment', content: 'Key macroeconomic indicators.' },
          { title: 'Fiscal Policy', content: 'Government spending and taxation.' }
        ]
      },
    ],
  },
]

export const SAMPLE_QUIZZES = {
  'math-1': [
    {
      id: 1,
      question: 'What is 2x + 4 = 10?',
      options: ['x = 2', 'x = 3', 'x = 4', 'x = 5'],
      correct: 1,
    },
    {
      id: 2,
      question: 'Simplify: 3(x + 2)',
      options: ['3x + 2', '3x + 6', 'x + 6', '3x + 5'],
      correct: 1,
    },
    {
      id: 3,
      question: 'Solve: x² = 9',
      options: ['x = 3', 'x = -3', 'x = ±3', 'x = 9'],
      correct: 2,
    },
  ],
  'math-2': [
    {
      id: 1,
      question: 'What is the derivative of x²?',
      options: ['x', '2x', '2', 'x²'],
      correct: 1,
    },
    {
      id: 2,
      question: 'What is ∫x dx?',
      options: ['x²', 'x²/2', '2x', 'ln(x)'],
      correct: 1,
    },
  ],
  'math-3': [
    {
      id: 1,
      question: 'What is the magnitude of vector (3,4,0)?',
      options: ['5', '7', '3', '4'],
      correct: 0,
    },
    {
      id: 2,
      question: 'What is a translation in 3D?',
      options: ['Rotation', 'Scaling', 'Moving without rotation', 'Reflection'],
      correct: 2,
    },
  ],
  'physics-1': [
    {
      id: 1,
      question: 'What is Newton\'s first law?',
      options: ['F=ma', 'Inertia', 'Action-reaction', 'Gravity'],
      correct: 1,
    },
    {
      id: 2,
      question: 'Unit of force?',
      options: ['Joule', 'Newton', 'Watt', 'Pascal'],
      correct: 1,
    },
  ],
  'physics-2': [
    {
      id: 1,
      question: 'What creates an electric field?',
      options: ['Moving charges', 'Stationary charges', 'Both', 'Neither'],
      correct: 2,
    },
    {
      id: 2,
      question: 'What is the speed of light?',
      options: ['3×10⁸ m/s', '3×10⁶ m/s', '3×10¹⁰ m/s', '3×10⁴ m/s'],
      correct: 0,
    },
  ],
  'prog-1': [
    {
      id: 1,
      question: 'Which keyword declares a variable?',
      options: ['var', 'let', 'const', 'All of these'],
      correct: 3,
    },
    {
      id: 2,
      question: 'What does DOM stand for?',
      options: ['Data Object Model', 'Document Object Model', 'Dynamic Object Model', 'None'],
      correct: 1,
    },
  ],
  'prog-2': [
    {
      id: 1,
      question: 'What hook manages component state?',
      options: ['useEffect', 'useState', 'useContext', 'useReducer'],
      correct: 1,
    },
    {
      id: 2,
      question: 'What are props?',
      options: ['Component state', 'Component data', 'Component methods', 'Component events'],
      correct: 1,
    },
  ],
  'bio-1': [
    {
      id: 1,
      question: 'What is the control center of a cell?',
      options: ['Mitochondria', 'Nucleus', 'Ribosome', 'Golgi apparatus'],
      correct: 1,
    },
    {
      id: 2,
      question: 'What does the cell membrane do?',
      options: ['Makes proteins', 'Controls entry/exit', 'Stores energy', 'Breaks down waste'],
      correct: 1,
    },
  ],
  'bio-2': [
    {
      id: 1,
      question: 'What carries genetic information?',
      options: ['RNA', 'DNA', 'Protein', 'Carbohydrate'],
      correct: 1,
    },
    {
      id: 2,
      question: 'What is a gene?',
      options: ['Cell organelle', 'DNA segment', 'Protein type', 'Cell membrane'],
      correct: 1,
    },
  ],
  'chem-1': [
    {
      id: 1,
      question: 'What is the center of an atom?',
      options: ['Electron', 'Neutron', 'Proton', 'Nucleus'],
      correct: 3,
    },
    {
      id: 2,
      question: 'What determines an element?',
      options: ['Neutrons', 'Electrons', 'Protons', 'Mass'],
      correct: 2,
    },
  ],
  'chem-2': [
    {
      id: 1,
      question: 'What is H₂O?',
      options: ['Carbon dioxide', 'Water', 'Hydrogen', 'Oxygen'],
      correct: 1,
    },
    {
      id: 2,
      question: 'What is stoichiometry?',
      options: ['Reaction speed', 'Energy change', 'Mass relationships', 'Temperature change'],
      correct: 2,
    },
  ],
  'hist-1': [
    {
      id: 1,
      question: 'Where was the first civilization?',
      options: ['Egypt', 'Mesopotamia', 'Greece', 'China'],
      correct: 1,
    },
    {
      id: 2,
      question: 'What did Egyptians build?',
      options: ['Ziggurats', 'Pyramids', 'Colosseum', 'Great Wall'],
      correct: 1,
    },
  ],
  'hist-2': [
    {
      id: 1,
      question: 'When did WWI start?',
      options: ['1912', '1914', '1916', '1918'],
      correct: 1,
    },
    {
      id: 2,
      question: 'What caused WWI?',
      options: ['Economic crisis', 'Nationalism', 'Climate change', 'Technology'],
      correct: 1,
    },
  ],
  'eng-1': [
    {
      id: 1,
      question: 'Who wrote Romeo and Juliet?',
      options: ['Marlowe', 'Shakespeare', 'Jonson', 'Spenser'],
      correct: 1,
    },
    {
      id: 2,
      question: 'What is a tragedy?',
      options: ['Happy ending', 'Sad ending', 'Comedy', 'Romance'],
      correct: 1,
    },
  ],
  'eng-2': [
    {
      id: 1,
      question: 'Who wrote The Great Gatsby?',
      options: ['Hemingway', 'Fitzgerald', 'Steinbeck', 'Faulkner'],
      correct: 1,
    },
    {
      id: 2,
      question: 'What is modernism?',
      options: ['Traditional style', 'Experimental style', 'Classical style', 'Romantic style'],
      correct: 1,
    },
  ],
  'econ-1': [
    {
      id: 1,
      question: 'What does supply and demand determine?',
      options: ['Government policy', 'Market prices', 'Company profits', 'Worker wages'],
      correct: 1,
    },
    {
      id: 2,
      question: 'What is a monopoly?',
      options: ['Many sellers', 'One seller', 'Two sellers', 'Government control'],
      correct: 1,
    },
  ],
  'econ-2': [
    {
      id: 1,
      question: 'What does GDP measure?',
      options: ['Company profits', 'Economic output', 'Stock prices', 'Government spending'],
      correct: 1,
    },
    {
      id: 2,
      question: 'What is inflation?',
      options: ['Price decrease', 'Price increase', 'Stable prices', 'No prices'],
      correct: 1,
    },
  ],
}

// Fallback quiz for modules without defined quiz
export function getQuizForModule(moduleId) {
  return SAMPLE_QUIZZES[moduleId] || [
    {
      id: 1,
      question: 'Did you complete this module?',
      options: ['Yes', 'No'],
      correct: 0,
    },
  ]
}
