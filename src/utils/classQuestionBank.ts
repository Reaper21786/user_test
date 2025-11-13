export interface ClassQuestion {
  id: string;
  subject: "Geography" | "History";
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const classQuestions: ClassQuestion[] = [
  // Geography - Climate System Questions
  {
    id: "geo-climate-1",
    subject: "Geography",
    topic: "Indian Climate Systems",
    difficulty: "medium",
    question: "Which of the following best describes the Indian monsoon?",
    options: [
      "Permanent winds throughout the year",
      "Seasonal reversal of wind direction",
      "Local winds affecting coastal areas",
      "High-altitude winds in mountainous regions"
    ],
    correct: 1,
    explanation: "The Indian monsoon is characterized by a seasonal reversal of wind direction, typically occurring twice a year."
  },
  {
    id: "geo-climate-2",
    subject: "Geography",
    topic: "Indian Climate Systems",
    difficulty: "hard",
    question: "What is the primary cause of winter rainfall in North India?",
    options: ["Southwest Monsoon", "Western Disturbances", "Bay of Bengal Depression", "El Niño"],
    correct: 1,
    explanation: "Western Disturbances bring winter rainfall to North India, particularly important for rabi crops."
  },
  {
    id: "geo-climate-3",
    subject: "Geography",
    topic: "Indian Climate Systems",
    difficulty: "medium",
    question: "Which factor does NOT influence the Indian monsoon?",
    options: ["Tibetan Plateau", "Inter Tropical Convergence Zone", "Arctic Oscillation", "Indian Ocean Temperature"],
    correct: 2,
    explanation: "Arctic Oscillation has minimal direct influence on the Indian monsoon system."
  },
  {
    id: "geo-climate-4",
    subject: "Geography",
    topic: "Indian Climate Systems",
    difficulty: "hard",
    question: "What is the Mango shower associated with?",
    options: [
      "Pre-monsoon rainfall in Kerala",
      "Post-monsoon rainfall in Bengal",
      "Winter rainfall in Punjab",
      "Summer rainfall in Northeast"
    ],
    correct: 0,
    explanation: "Mango showers are pre-monsoon rainfall events in Kerala that help in the ripening of mangoes."
  },
  {
    id: "geo-climate-5",
    subject: "Geography",
    topic: "Indian Climate Systems",
    difficulty: "medium",
    question: "Which region receives the highest rainfall in India?",
    options: ["Mawsynram, Meghalaya", "Mumbai, Maharashtra", "Mahabaleshwar, Maharashtra", "Agumbe, Karnataka"],
    correct: 0,
    explanation: "Mawsynram in Meghalaya receives the highest rainfall in India."
  },

  // Additional Geography Questions
  {
    id: "geo-climate-6",
    subject: "Geography",
    topic: "Indian Climate Systems",
    difficulty: "medium",
    question: "What is the primary cause of the formation of the Indian monsoon?",
    options: ["Temperature difference between land and sea", "Rotation of the Earth", "Ocean currents", "Mountain ranges"],
    correct: 0,
    explanation:
      "The temperature difference between the Indian subcontinent and the Indian Ocean is the primary cause of monsoon formation."
  },
  {
    id: "geo-climate-7",
    subject: "Geography",
    topic: "Indian Climate Systems",
    difficulty: "hard",
    question: "Which of these is NOT a characteristic of the Retreating Monsoon?",
    options: ["Clear skies", "High humidity", "Cyclonic disturbances", "Dry weather"],
    correct: 1,
    explanation: "The Retreating Monsoon is characterized by clear skies and dry weather, not high humidity."
  },
  {
    id: "geo-climate-8",
    subject: "Geography",
    topic: "Indian Climate Systems",
    difficulty: "medium",
    question: "What is the significance of the Inter-Tropical Convergence Zone (ITCZ) in Indian monsoon?",
    options: [
      "It determines the onset of monsoon",
      "It controls the intensity of rainfall",
      "It influences the direction of monsoon winds",
      "All of the above"
    ],
    correct: 3,
    explanation: "The ITCZ plays a crucial role in determining the onset, intensity, and direction of the Indian monsoon."
  },
  {
    id: "geo-climate-9",
    subject: "Geography",
    topic: "Indian Climate Systems",
    difficulty: "hard",
    question: "Which phenomenon is responsible for the 'break' in monsoon?",
    options: ["El Niño", "La Niña", "Madden-Julian Oscillation", "Indian Ocean Dipole"],
    correct: 2,
    explanation: "The Madden-Julian Oscillation is responsible for the 'break' in monsoon, causing temporary cessation of rainfall."
  },
  {
    id: "geo-climate-10",
    subject: "Geography",
    topic: "Indian Climate Systems",
    difficulty: "medium",
    question: "What is the main reason for the formation of Western Disturbances?",
    options: [
      "Temperature difference in Mediterranean Sea",
      "Pressure difference in Arabian Sea",
      "Cyclonic circulation in Bay of Bengal",
      "Jet stream movement"
    ],
    correct: 3,
    explanation: "Western Disturbances are formed due to the movement of the subtropical westerly jet stream."
  },

  // History - Freedom Movement Questions
  {
    id: "hist-freedom-1",
    subject: "History",
    topic: "Modern India: Freedom Movement",
    difficulty: "medium",
    question: "Which event led to the launch of the Non-Cooperation Movement?",
    options: ["Jallianwala Bagh Massacre", "Chauri Chaura Incident", "Partition of Bengal", "Simon Commission"],
    correct: 0,
    explanation: "The Jallianwala Bagh Massacre was a key factor in launching the Non-Cooperation Movement."
  },
  {
    id: "hist-freedom-2",
    subject: "History",
    topic: "Modern India: Freedom Movement",
    difficulty: "hard",
    question: "Who among the following was NOT a part of the Moderate phase of Indian National Congress?",
    options: ["Dadabhai Naoroji", "Bal Gangadhar Tilak", "Gopal Krishna Gokhale", "Pherozeshah Mehta"],
    correct: 1,
    explanation: "Bal Gangadhar Tilak was a prominent leader of the Extremist phase, not the Moderate phase."
  },
  {
    id: "hist-freedom-3",
    subject: "History",
    topic: "Modern India: Freedom Movement",
    difficulty: "medium",
    question: "Which movement was launched after the failure of the Cripps Mission?",
    options: ["Non-Cooperation Movement", "Civil Disobedience Movement", "Quit India Movement", "Swadeshi Movement"],
    correct: 2,
    explanation: "The Quit India Movement was launched in 1942 after the failure of the Cripps Mission."
  },
  {
    id: "hist-freedom-4",
    subject: "History",
    topic: "Modern India: Freedom Movement",
    difficulty: "hard",
    question: "What was the main objective of the Indian National Army?",
    options: [
      "To gain independence through non-violence",
      "To establish a communist state",
      "To liberate India through armed struggle",
      "To negotiate with British for dominion status"
    ],
    correct: 2,
    explanation: "The Indian National Army under Subhas Chandra Bose aimed to liberate India through armed struggle."
  },
  {
    id: "hist-freedom-5",
    subject: "History",
    topic: "Modern India: Freedom Movement",
    difficulty: "medium",
    question: "Which act introduced provincial autonomy in India?",
    options: ["Government of India Act 1919", "Government of India Act 1935", "Indian Councils Act 1909", "Indian Independence Act 1947"],
    correct: 1,
    explanation: "The Government of India Act 1935 introduced provincial autonomy in India."
  },

  // Additional History Questions
  {
    id: "hist-freedom-6",
    subject: "History",
    topic: "Modern India: Freedom Movement",
    difficulty: "medium",
    question: "Who was the first Indian to be elected as the President of the Indian National Congress?",
    options: ["Womesh Chandra Bonnerjee", "Dadabhai Naoroji", "Surendranath Banerjee", "Badruddin Tyabji"],
    correct: 0,
    explanation: "Womesh Chandra Bonnerjee was the first Indian to be elected as the President of the Indian National Congress in 1885."
  },
  {
    id: "hist-freedom-7",
    subject: "History",
    topic: "Modern India: Freedom Movement",
    difficulty: "hard",
    question: "Which of these was NOT a demand of the Swadeshi Movement?",
    options: [
      "Boycott of foreign goods",
      "Promotion of Indian industries",
      "Complete independence from British rule",
      "National education"
    ],
    correct: 2,
    explanation: "The Swadeshi Movement initially demanded self-rule within the British Empire, not complete independence."
  },
  {
    id: "hist-freedom-8",
    subject: "History",
    topic: "Modern India: Freedom Movement",
    difficulty: "medium",
    question: "What was the main objective of the Rowlatt Act?",
    options: [
      "To suppress revolutionary activities",
      "To introduce constitutional reforms",
      "To promote education",
      "To improve agriculture"
    ],
    correct: 0,
    explanation:
      "The Rowlatt Act was passed to suppress revolutionary activities and give the government more power to arrest and detain people."
  },
  {
    id: "hist-freedom-9",
    subject: "History",
    topic: "Modern India: Freedom Movement",
    difficulty: "hard",
    question: "Which of these was NOT a part of the Cabinet Mission Plan?",
    options: [
      "Formation of a Constituent Assembly",
      "Division of India into three groups",
      "Immediate transfer of power",
      "Interim government formation"
    ],
    correct: 2,
    explanation: "The Cabinet Mission Plan did not propose immediate transfer of power, but rather a gradual process."
  },
  {
    id: "hist-freedom-10",
    subject: "History",
    topic: "Modern India: Freedom Movement",
    difficulty: "medium",
    question: "What was the significance of the Poona Pact?",
    options: [
      "It ended the Civil Disobedience Movement",
      "It resolved the issue of separate electorates",
      "It led to the formation of the Muslim League",
      "It established the Congress Working Committee"
    ],
    correct: 1,
    explanation:
      "The Poona Pact resolved the issue of separate electorates for depressed classes and ensured their representation in the legislature."
  },

  // Additional Geography Questions - Physical Features
  {
    id: "geo-physical-1",
    subject: "Geography",
    topic: "Indian Physical Features",
    difficulty: "medium",
    question: "Which of these is the highest peak in the Western Ghats?",
    options: ["Anamudi", "Doddabetta", "Kalsubai", "Mahabaleshwar"],
    correct: 0,
    explanation: "Anamudi in Kerala is the highest peak in the Western Ghats at 2,695 meters."
  },
  {
    id: "geo-physical-2",
    subject: "Geography",
    topic: "Indian Physical Features",
    difficulty: "hard",
    question: "What is the primary reason for the formation of the Thar Desert?",
    options: ["Rain shadow effect of Aravalli Range", "Distance from the sea", "High temperature", "Low humidity"],
    correct: 0,
    explanation: "The Thar Desert is primarily formed due to the rain shadow effect of the Aravalli Range."
  },
  {
    id: "geo-physical-3",
    subject: "Geography",
    topic: "Indian Physical Features",
    difficulty: "medium",
    question: "Which of these rivers does NOT flow through a rift valley?",
    options: ["Narmada", "Tapi", "Godavari", "Damodar"],
    correct: 2,
    explanation: "The Godavari flows through a normal valley, while Narmada, Tapi, and Damodar flow through rift valleys."
  },
  {
    id: "geo-physical-4",
    subject: "Geography",
    topic: "Indian Physical Features",
    difficulty: "hard",
    question: "What is the main reason for the formation of the Deccan Traps?",
    options: ["Volcanic activity", "Sedimentary deposition", "Tectonic uplift", "Glacial erosion"],
    correct: 0,
    explanation: "The Deccan Traps were formed due to massive volcanic activity during the Cretaceous period."
  },
  {
    id: "geo-physical-5",
    subject: "Geography",
    topic: "Indian Physical Features",
    difficulty: "medium",
    question: "Which of these is NOT a characteristic of the Eastern Ghats?",
    options: ["Discontinuous mountain ranges", "Lower elevation than Western Ghats", "Parallel to the coast", "Continuous mountain range"],
    correct: 3,
    explanation: "The Eastern Ghats are discontinuous mountain ranges, unlike the Western Ghats which form a continuous range."
  },

  // Additional History Questions - Pre-Independence Era
  {
    id: "hist-pre-1",
    subject: "History",
    topic: "Pre-Independence Era",
    difficulty: "medium",
    question: "What was the main objective of the Ilbert Bill?",
    options: [
      "To allow Indian judges to try European cases",
      "To introduce English education",
      "To reform the army",
      "To improve agriculture"
    ],
    correct: 0,
    explanation: "The Ilbert Bill aimed to allow Indian judges to try cases involving Europeans."
  },
  {
    id: "hist-pre-2",
    subject: "History",
    topic: "Pre-Independence Era",
    difficulty: "hard",
    question: "Which of these was NOT a part of the Montagu-Chelmsford Reforms?",
    options: ["Dyarchy in provinces", "Bicameral legislature", "Complete independence", "Separate electorates"],
    correct: 2,
    explanation: "The Montagu-Chelmsford Reforms did not promise complete independence, but rather gradual self-government."
  },
  {
    id: "hist-pre-3",
    subject: "History",
    topic: "Pre-Independence Era",
    difficulty: "medium",
    question: "What was the significance of the Hunter Commission?",
    options: [
      "To investigate Jallianwala Bagh massacre",
      "To reform education system",
      "To investigate police brutality",
      "To study economic conditions"
    ],
    correct: 0,
    explanation: "The Hunter Commission was appointed to investigate the Jallianwala Bagh massacre."
  },
  {
    id: "hist-pre-4",
    subject: "History",
    topic: "Pre-Independence Era",
    difficulty: "hard",
    question: "Which of these was NOT a feature of the Government of India Act 1919?",
    options: ["Dyarchy in provinces", "Bicameral legislature", "Complete independence", "Separate electorates"],
    correct: 2,
    explanation: "The Government of India Act 1919 did not promise complete independence, but rather gradual self-government."
  },
  {
    id: "hist-pre-5",
    subject: "History",
    topic: "Pre-Independence Era",
    difficulty: "medium",
    question: "What was the main objective of the Morley-Minto Reforms?",
    options: [
      "To increase Indian participation in governance",
      "To introduce English education",
      "To reform the army",
      "To improve agriculture"
    ],
    correct: 0,
    explanation: "The Morley-Minto Reforms aimed to increase Indian participation in governance through limited electoral representation."
  },

  // Additional Geography Questions - Resources
  {
    id: "geo-resource-1",
    subject: "Geography",
    topic: "Indian Resources",
    difficulty: "medium",
    question: "Which state has the largest reserves of iron ore in India?",
    options: ["Odisha", "Jharkhand", "Karnataka", "Chhattisgarh"],
    correct: 0,
    explanation: "Odisha has the largest reserves of iron ore in India, particularly in the districts of Keonjhar and Sundergarh."
  },
  {
    id: "geo-resource-2",
    subject: "Geography",
    topic: "Indian Resources",
    difficulty: "hard",
    question: "What is the main reason for the formation of the Deccan Traps?",
    options: ["Volcanic activity", "Sedimentary deposition", "Tectonic uplift", "Glacial erosion"],
    correct: 0,
    explanation: "The Deccan Traps were formed due to massive volcanic activity during the Cretaceous period."
  },
  {
    id: "geo-resource-3",
    subject: "Geography",
    topic: "Indian Resources",
    difficulty: "medium",
    question: "Which of these is NOT a major coal-producing state in India?",
    options: ["Jharkhand", "Odisha", "Kerala", "Chhattisgarh"],
    correct: 2,
    explanation: "Kerala is not a major coal-producing state, while Jharkhand, Odisha, and Chhattisgarh are major producers."
  },
  {
    id: "geo-resource-4",
    subject: "Geography",
    topic: "Indian Resources",
    difficulty: "hard",
    question: "What is the main reason for the formation of the Deccan Traps?",
    options: ["Volcanic activity", "Sedimentary deposition", "Tectonic uplift", "Glacial erosion"],
    correct: 0,
    explanation: "The Deccan Traps were formed due to massive volcanic activity during the Cretaceous period."
  },
  {
    id: "geo-resource-5",
    subject: "Geography",
    topic: "Indian Resources",
    difficulty: "medium",
    question: "Which of these is NOT a characteristic of the Eastern Ghats?",
    options: ["Discontinuous mountain ranges", "Lower elevation than Western Ghats", "Parallel to the coast", "Continuous mountain range"],
    correct: 3,
    explanation: "The Eastern Ghats are discontinuous mountain ranges, unlike the Western Ghats which form a continuous range."
  }
];
