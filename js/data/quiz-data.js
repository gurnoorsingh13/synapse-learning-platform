/**
 * quiz-data.js — Final Challenge quiz content
 * 10 questions testing AI, ML, DL, LLM, and ethics knowledge.
 * @module data/quiz-data
 */

/**
 * @typedef {Object} QuizQuestion
 * @property {string}   q    - Question text
 * @property {string[]} opts - Answer options (4 choices)
 * @property {number}   ans  - Zero-based index of the correct option
 * @property {string}   exp  - Explanation shown after answering
 */

/** @type {QuizQuestion[]} */
export const QUIZ_QUESTIONS = [
  {
    q: 'What does AI stand for?',
    opts: ['Automated Interface', 'Artificial Intelligence', 'Advanced Internet', 'Automatic Input'],
    ans: 1,
    exp: 'AI stands for Artificial Intelligence — the science of making machines perform tasks that normally require human intelligence.'
  },
  {
    q: 'Which is the MOST specific (narrowest) category?',
    opts: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Robotics'],
    ans: 2,
    exp: 'Deep Learning ⊂ Machine Learning ⊂ AI. Deep Learning is the most specialized — it uses multi-layer neural networks inspired by the human brain.'
  },
  {
    q: 'In Machine Learning, what does the model LEARN FROM?',
    opts: ['Rules written by programmers', 'Data and examples', 'Internet searches only', 'User clicks only'],
    ans: 1,
    exp: 'ML models learn patterns from DATA — they are NOT given explicit rules. This is the fundamental difference from traditional programming.'
  },
  {
    q: 'What are "tokens" in the context of LLMs?',
    opts: ['Money to pay AI', 'Pieces of text the AI processes', 'Security passwords', 'Hardware components'],
    ans: 1,
    exp: 'Tokens are chunks of text — roughly words or word-parts — that LLMs process. An LLM predicts the next most likely token given all previous tokens.'
  },
  {
    q: 'Netflix recommending shows is an example of which ML type?',
    opts: ['Reinforcement Learning', 'Unsupervised Learning', 'Supervised Learning', 'Rule-Based AI'],
    ans: 2,
    exp: 'Netflix uses supervised learning — it trains on users\' watch history (labeled data) to predict which shows each user will enjoy.'
  },
  {
    q: 'A robot learning to walk by trial and error is which type of ML?',
    opts: ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Deep Learning only'],
    ans: 2,
    exp: 'Reinforcement Learning! The robot tries actions, gets rewards or penalties, and gradually improves — just like training a dog with treats.'
  },
  {
    q: 'What is a "deepfake"?',
    opts: ['A very deep neural network', 'AI-generated fake media (video/audio/image)', 'A programming bug', 'A type of database'],
    ans: 1,
    exp: 'Deepfakes are AI-generated synthetic media where someone\'s face or voice is convincingly replaced using deep learning — hence the name.'
  },
  {
    q: 'Grouping customers by shopping behavior WITHOUT labels is called:',
    opts: ['Classification', 'Regression', 'Clustering', 'Prediction'],
    ans: 2,
    exp: 'Clustering is an unsupervised learning technique — the AI finds natural groupings in data without being given predefined categories.'
  },
  {
    q: 'Traditional programming: Rules + Data → Output. Machine Learning is:',
    opts: ['Rules + Output → Data', 'Data + Output (Answers) → Rules (Model)', 'Rules + Model → Data', 'Output + Model → Rules'],
    ans: 1,
    exp: 'This is the key insight! In ML you flip the model: you give the machine DATA and the correct ANSWERS, and it figures out the RULES itself.'
  },
  {
    q: 'AI trained on biased data will produce:',
    opts: ['More accurate results', 'Biased and unfair results', 'Random results', 'No results at all'],
    ans: 1,
    exp: 'Biased training data creates biased AI. The model learns and amplifies biases present in its training data — a critical AI ethics challenge.'
  }
];
