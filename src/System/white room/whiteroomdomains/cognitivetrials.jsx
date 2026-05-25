import WhiteRoomDomainPage from '../WhiteRoomDomainPage';

const cognitiveTrialsData = {
  AWAKENED: [
    {
      id: 201,
      title: 'Memorize and recall a list of 15 random words after 10 minutes.',
      xp: 100,
    },
    {
      id: 202,
      title: 'Solve three beginner-level Sudoku puzzles without any hints.',
      xp: 120,
    },
    {
      id: 203,
      title:
        'Perform a "memory palace" exercise: associate 10 items with locations in a familiar room.',
      xp: 150,
    },
    {
      id: 204,
      title:
        "Complete a pattern recognition test online (e.g., Raven's Progressive Matrices).",
      xp: 180,
    },
    {
      id: 205,
      title:
        'Read a short story and then write a detailed summary from memory.',
      xp: 200,
    },
    {
      id: 206,
      title:
        'Practice dual n-back training for 15 minutes to improve working memory.',
      xp: 220,
    },
    {
      id: 207,
      title: 'Learn and perfectly recite a short poem or a famous quote.',
      xp: 240,
    },
    {
      id: 208,
      title:
        'Play a game of chess or checkers, thinking at least two moves ahead.',
      xp: 260,
    },
    {
      id: 209,
      title:
        'Do a "brain dump": write down everything on your mind for 10 minutes to clear mental clutter.',
      xp: 280,
    },
    {
      id: 210,
      title: 'Solve 5 logic puzzles or brain teasers from a book or website.',
      xp: 300,
    },
  ],
  ASCENDANT: [
    {
      id: 211,
      title: 'Memorize a shuffled deck of 52 playing cards within one hour.',
      xp: 350,
    },
    {
      id: 212,
      title:
        "Solve a 4x4 Rubik's Cube or a similarly complex mechanical puzzle.",
      xp: 400,
    },
    {
      id: 213,
      title:
        'Learn the basics of a new, complex topic (e.g., quantum mechanics, macroeconomics) for one hour.',
      xp: 450,
    },
    {
      id: 214,
      title:
        'Write a short essay on a complex topic, arguing both for and against a proposition.',
      xp: 500,
    },
    {
      id: 215,
      title:
        'Complete a timed intelligence test (e.g., Mensa practice test) under pressure.',
      xp: 550,
    },
    {
      id: 216,
      title:
        "Engage in a formal debate or structured argument, defending a position you don't personally hold.",
      xp: 600,
    },
    {
      id: 217,
      title:
        'Use the Feynman Technique: explain a difficult concept simply, as if teaching a child.',
      xp: 650,
    },
    {
      id: 218,
      title:
        'Perform mental math calculations (e.g., two-digit multiplication) without a calculator for 15 minutes.',
      xp: 700,
    },
    {
      id: 219,
      title:
        'Analyze a game of chess played by grandmasters, understanding the strategy behind the moves.',
      xp: 750,
    },
    {
      id: 220,
      title:
        'Create a detailed mind map to deconstruct a complex problem into smaller, manageable parts.',
      xp: 800,
    },
  ],
  SHADOW: [
    {
      id: 221,
      title:
        'Solve a series of advanced logic problems under a strict time limit.',
      xp: 1000,
    },
    {
      id: 222,
      title:
        'Learn a new mental model (e.g., First Principles, Inversion) and apply it to a personal problem.',
      xp: 1100,
    },
    {
      id: 223,
      title:
        'Read and comprehend a dense academic paper outside of your field of expertise.',
      xp: 1200,
    },
    {
      id: 224,
      title:
        'Participate in a competitive programming challenge or a math Olympiad-style problem set.',
      xp: 1300,
    },
    {
      id: 225,
      title:
        'Develop a strategic plan for a complex, long-term personal or professional goal.',
      xp: 1400,
    },
    {
      id: 226,
      title:
        'Practice blindfolded chess, holding the entire board state in your mind.',
      xp: 1500,
    },
    {
      id: 227,
      title:
        'Identify and analyze your own cognitive biases in a recent decision you made.',
      xp: 1600,
    },
    {
      id: 228,
      title:
        'Engage in lateral thinking puzzles that require non-obvious, creative solutions.',
      xp: 1700,
    },
    { id: 229, title: 'Memorize the first 100 digits of Pi.', xp: 1800 },
    {
      id: 230,
      title:
        'Simulate a high-stakes decision-making scenario with incomplete information and justify your choice.',
      xp: 2000,
    },
  ],
  'ELITE SHADOW': [
    {
      id: 231,
      title:
        'Master a new, complex skill to a high level of proficiency in a short period (e.g., a programming language, a musical piece).',
      xp: 2500,
    },
    {
      id: 232,
      title:
        'Create an original argument or theory and defend it against critical questioning.',
      xp: 2700,
    },
    {
      id: 233,
      title:
        'Solve a problem that has stumped you for a long time by applying a new cognitive framework.',
      xp: 3000,
    },
    {
      id: 234,
      title:
        'Perform a "cognitive load" stress test: solve multiple, unrelated problems simultaneously.',
      xp: 3200,
    },
    {
      id: 235,
      title:
        'Deconstruct and understand the source code of a complex open-source software project.',
      xp: 3500,
    },
    {
      id: 236,
      title:
        'Accurately predict the outcome of a complex system (e.g., a stock market trend, a political event) based on analysis.',
      xp: 3700,
    },
    {
      id: 237,
      title:
        'Achieve a state of "cognitive flow" for an extended period while working on a mentally taxing task.',
      xp: 4000,
    },
    {
      id: 238,
      title:
        'Develop and codify your own system of mental models for problem-solving.',
      xp: 4200,
    },
    {
      id: 239,
      title:
        'Win a game of Go or another high-complexity strategy game against a strong opponent.',
      xp: 4500,
    },
    {
      id: 240,
      title:
        'Complete a full cognitive trial simulation designed to push your mental limits to the breaking point.',
      xp: 5000,
    },
  ],
  'WHITE ROOM ELITE': [
    {
      id: 241,
      title:
        'Solve a previously unsolved (or personally unsolved) mathematical or logical problem.',
      xp: 6000,
    },
    {
      id: 242,
      title:
        'Develop a novel solution to a real-world problem, backed by rigorous analysis and data.',
      xp: 6500,
    },
    {
      id: 243,
      title:
        'Achieve a level of mastery in a cognitive discipline that places you in the top 1% of practitioners.',
      xp: 7000,
    },
    {
      id: 244,
      title:
        'Maintain flawless cognitive performance and emotional regulation under extreme, simulated stress.',
      xp: 7500,
    },
    {
      id: 245,
      title:
        'Synthesize knowledge from multiple disparate fields to create a new, insightful framework.',
      xp: 8000,
    },
    {
      id: 246,
      title:
        'Demonstrate the ability to learn and apply a new complex system faster than 99% of your peers.',
      xp: 8500,
    },
    {
      id: 247,
      title:
        'Your cognitive processes are so optimized that you operate with near-perfect efficiency and clarity.',
      xp: 9000,
    },
    {
      id: 248,
      title:
        'Manipulate complex abstract concepts in your mind with the same ease as physical objects.',
      xp: 9500,
    },
    {
      id: 249,
      title: 'Out-strategize an advanced AI in a game of complex strategy.',
      xp: 10000,
    },
    {
      id: 250,
      title:
        'Complete the White Room Cognitive Supremacy Gauntlet, a series of impossible tasks designed to break the mind.',
      xp: 12000,
    },
  ],
};

const CognitiveTrials = ({ playerStatus, gainXP }) => {
  return (
    <WhiteRoomDomainPage
      domainTitle="COGNITIVE TRIALS"
      domainSubtitle="Sharpen your mind through rigorous mental challenges."
      tasksData={cognitiveTrialsData}
      playerStatus={playerStatus}
      gainXP={gainXP}
      domainId="cognitive-trials"
    />
  );
};

export default CognitiveTrials;
