export const syllabi = [
  { 
    id: "philosophy", 
    title: "Philosophy",
    name: "Philosophy",
    description: "Explore fundamental questions about existence, knowledge, and ethics",
    icon: "🧠",
    videos: 15,
    progress: 65,
    color: "from-purple-500 to-indigo-600",
    curriculum: [
      { id: 1, title: "Introduction to Philosophy", completed: true },
      { id: 2, title: "Ancient Greek Philosophy", completed: true },
      { id: 3, title: "Medieval Philosophy", completed: true },
      { id: 4, title: "Modern Philosophy", completed: false },
      { id: 5, title: "Ethics and Morality", completed: false },
      { id: 6, title: "Epistemology", completed: false },
      { id: 7, title: "Metaphysics", completed: false },
      { id: 8, title: "Political Philosophy", completed: false },
    ]
  },
  { 
    id: "biology", 
    title: "Biology",
    name: "Biology",
    description: "Study living organisms and their vital processes",
    icon: "🧬",
    videos: 12,
    progress: 45,
    color: "from-green-500 to-emerald-600",
    curriculum: [
      { id: 1, title: "Cell Biology", completed: true },
      { id: 2, title: "Genetics", completed: true },
      { id: 3, title: "Evolution", completed: false },
      { id: 4, title: "Ecology", completed: false },
      { id: 5, title: "Human Anatomy", completed: false },
      { id: 6, title: "Molecular Biology", completed: false },
    ]
  },
  { 
    id: "history", 
    title: "History",
    name: "History",
    description: "Understand past events and their impact on the present",
    icon: "📚",
    videos: 18,
    progress: 30,
    color: "from-amber-500 to-orange-600",
    curriculum: [
      { id: 1, title: "Ancient Civilizations", completed: true },
      { id: 2, title: "Medieval Period", completed: true },
      { id: 3, title: "Renaissance", completed: false },
      { id: 4, title: "Industrial Revolution", completed: false },
      { id: 5, title: "World Wars", completed: false },
      { id: 6, title: "Modern History", completed: false },
      { id: 7, title: "Contemporary Issues", completed: false },
    ]
  },
];

export const getMockStats = (syllabusId) => {
  const statsMap = {
    philosophy: {
      totalNotes: 42,
      fullyUnderstood: 17,
      partiallyUnderstood: 12,
      notUnderstood: 13,
    },
    biology: {
      totalNotes: 38,
      fullyUnderstood: 20,
      partiallyUnderstood: 10,
      notUnderstood: 8,
    },
    history: {
      totalNotes: 51,
      fullyUnderstood: 25,
      partiallyUnderstood: 15,
      notUnderstood: 11,
    },
  };
  
  return statsMap[syllabusId] || statsMap.philosophy;
};

// Atomic Notes - каждая заметка содержит одну идею
export const atomicNotes = {
  philosophy: [
    {
      id: 1,
      title: "Socratic Method",
      content: "A form of cooperative argumentative dialogue that stimulates critical thinking through asking and answering questions to draw out ideas and underlying presuppositions.",
      relatedNotes: [2, 3],
      mastery: "not_understood" // not_understood, partially_understood, fully_understood
    },
    {
      id: 2,
      title: "Plato's Theory of Forms",
      content: "The physical world is not as real or true as timeless, absolute, unchangeable ideas. Forms are the non-physical essences of all things, of which objects and matter in the physical world are merely imitations.",
      relatedNotes: [1, 4],
      mastery: "not_understood"
    },
    {
      id: 3,
      title: "Aristotle's Four Causes",
      content: "Material cause (what it's made of), Formal cause (its form/essence), Efficient cause (what brought it about), Final cause (its purpose). Understanding requires knowing all four causes.",
      relatedNotes: [1, 2],
      mastery: "partially_understood"
    },
    {
      id: 4,
      title: "Categorical Imperative",
      content: "Kant's principle: Act only according to that maxim whereby you can at the same time will that it should become a universal law. A test for moral actions based on universalizability.",
      relatedNotes: [2, 5],
      mastery: "not_understood"
    },
    {
      id: 5,
      title: "Utilitarianism",
      content: "The greatest happiness principle: actions are right if they promote happiness, wrong if they produce the reverse. Focuses on consequences and maximizing overall well-being.",
      relatedNotes: [4, 6],
      mastery: "fully_understood"
    },
    {
      id: 6,
      title: "Existentialism Core Idea",
      content: "Existence precedes essence. Humans first exist, then define themselves through choices and actions. We are condemned to be free and must create our own meaning.",
      relatedNotes: [5],
      mastery: "partially_understood"
    },
  ],
  biology: [
    {
      id: 1,
      title: "Cell Theory",
      content: "All living organisms are composed of one or more cells. The cell is the basic unit of life. All cells arise from pre-existing cells through cell division.",
      relatedNotes: [2, 3],
      mastery: "fully_understood"
    },
    {
      id: 2,
      title: "DNA Structure",
      content: "Double helix structure with two complementary strands. Made of nucleotides (sugar, phosphate, nitrogenous base). Base pairing: A-T and G-C. Stores genetic information.",
      relatedNotes: [1, 3, 4],
      mastery: "fully_understood"
    },
    {
      id: 3,
      title: "Central Dogma",
      content: "DNA → RNA → Protein. Genetic information flows from DNA through transcription to RNA, then through translation to proteins. Proteins perform most cellular functions.",
      relatedNotes: [2, 4],
      mastery: "partially_understood"
    },
    {
      id: 4,
      title: "Natural Selection",
      content: "Mechanism of evolution. Organisms with advantageous traits survive and reproduce more. Over time, these traits become more common in the population. Requires variation, inheritance, and differential survival.",
      relatedNotes: [3, 5],
      mastery: "not_understood"
    },
    {
      id: 5,
      title: "Photosynthesis",
      content: "6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂. Plants convert light energy into chemical energy (glucose). Occurs in chloroplasts. Light-dependent and light-independent reactions.",
      relatedNotes: [4, 6],
      mastery: "not_understood"
    },
    {
      id: 6,
      title: "Cellular Respiration",
      content: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP. Cells break down glucose to produce energy (ATP). Occurs in mitochondria. Includes glycolysis, Krebs cycle, and electron transport chain.",
      relatedNotes: [5],
      mastery: "partially_understood"
    },
  ],
  history: [
    {
      id: 1,
      title: "Agricultural Revolution",
      content: "Transition from hunting-gathering to farming (~10,000 BCE). Led to permanent settlements, population growth, social hierarchies, and civilization development. Enabled food surplus and specialization.",
      relatedNotes: [2, 3],
      mastery: "fully_understood"
    },
    {
      id: 2,
      title: "Roman Republic System",
      content: "Mixed government: Consuls (executive), Senate (aristocratic), and Assemblies (democratic). Checks and balances prevented tyranny. Influenced modern democratic systems.",
      relatedNotes: [1, 3],
      mastery: "fully_understood"
    },
    {
      id: 3,
      title: "Feudalism",
      content: "Medieval European social system. Land ownership hierarchy: King → Lords → Vassals → Serfs. Exchange of land for military service and loyalty. Decentralized political structure.",
      relatedNotes: [2, 4],
      mastery: "partially_understood"
    },
    {
      id: 4,
      title: "Renaissance Humanism",
      content: "Intellectual movement emphasizing human potential and achievements. Focus on classical texts, individualism, and secular concerns. Shifted from religious to human-centered worldview.",
      relatedNotes: [3, 5],
      mastery: "not_understood"
    },
    {
      id: 5,
      title: "Industrial Revolution Impact",
      content: "Mechanization transformed production (1760-1840). Urbanization, factory system, new social classes. Increased productivity but also poor working conditions. Foundation of modern economy.",
      relatedNotes: [4, 6],
      mastery: "not_understood"
    },
    {
      id: 6,
      title: "Cold War Ideology",
      content: "Capitalism vs Communism (1947-1991). US and USSR competed for global influence without direct military conflict. Proxy wars, arms race, space race. Shaped modern geopolitics.",
      relatedNotes: [5],
      mastery: "partially_understood"
    },
  ],
};

export const getAtomicNotes = (syllabusId) => {
  return atomicNotes[syllabusId] || atomicNotes.philosophy;
};
