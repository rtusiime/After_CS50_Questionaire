import React, { useState } from 'react';

const pathData = {
  mobile: {
    name: "Mobile App Development",
    emoji: "📱",
    color: "from-purple-500 to-pink-500",
    tagline: "Build apps people can download",
    difficulty: "Moderate",
    mathNeeded: "None",
    timeToStart: "Start now!",
    firstStep: "Install Expo Go on your phone"
  },
  webdev: {
    name: "More Web Development",
    emoji: "🌐",
    color: "from-blue-500 to-cyan-500",
    tagline: "Level up with React & modern tools",
    difficulty: "Moderate",
    mathNeeded: "None",
    timeToStart: "Start now!",
    firstStep: "Learn React at react.dev"
  },
  algorithms: {
    name: "Data Structures & Algorithms",
    emoji: "🧩",
    color: "from-amber-500 to-orange-500",
    tagline: "Train your brain to solve hard problems",
    difficulty: "Moderate-Hard",
    mathNeeded: "Basic algebra",
    timeToStart: "Start now!",
    firstStep: "Try LeetCode Easy problems"
  },
  ml: {
    name: "Machine Learning & AI",
    emoji: "🤖",
    color: "from-emerald-500 to-teal-500",
    tagline: "Teach computers to learn",
    difficulty: "Hard",
    mathNeeded: "Calculus + Linear Algebra",
    timeToStart: "After calculus",
    firstStep: "Andrew Ng's ML course on Coursera"
  },
  jsfundamentals: {
    name: "JavaScript Fundamentals",
    emoji: "📚",
    color: "from-indigo-500 to-violet-500",
    tagline: "Master the basics properly",
    difficulty: "Easy-Moderate",
    mathNeeded: "None",
    timeToStart: "Start now!",
    firstStep: "Khan Academy Units 6 & 7"
  },
  mathfirst: {
    name: "Math First, Then ML",
    emoji: "📐",
    color: "from-rose-500 to-red-500",
    tagline: "Build the foundation for AI",
    difficulty: "Varies",
    mathNeeded: "You're building it!",
    timeToStart: "Start math now, ML later",
    firstStep: "Focus on Calculus, then Linear Algebra"
  }
};

const questions = [
  {
    id: 'builder',
    question: "What excites you more?",
    subtext: "Think about what made you happiest this semester",
    options: [
      { 
        text: "Building things people can use", 
        emoji: "🔨",
        description: "Apps, websites, tools that DO stuff",
        next: 'jsConfidence'
      },
      { 
        text: "Solving puzzles and understanding how things work", 
        emoji: "🧠",
        description: "Logic, algorithms, the 'why' behind code",
        next: 'puzzleType'
      }
    ]
  },
  {
    id: 'jsConfidence',
    question: "How confident do you feel with JavaScript?",
    subtext: "Be honest — there's no wrong answer here",
    options: [
      { 
        text: "Pretty solid! I get it.", 
        emoji: "💪",
        description: "I can write JS without constantly Googling",
        next: 'buildPlatform'
      },
      { 
        text: "Honestly... a bit shaky", 
        emoji: "😅",
        description: "I relied on copy-paste more than I'd like",
        result: 'jsfundamentals'
      }
    ]
  },
  {
    id: 'buildPlatform',
    question: "Where do you want your creation to live?",
    subtext: "Both are awesome — pick what sounds more fun",
    options: [
      { 
        text: "On my phone!", 
        emoji: "📱",
        description: "I want to build apps I can actually download",
        result: 'mobile'
      },
      { 
        text: "On the web", 
        emoji: "💻",
        description: "I want to build bigger, better websites",
        result: 'webdev'
      }
    ]
  },
  {
    id: 'puzzleType',
    question: "What kind of puzzles interest you more?",
    subtext: "Both are valid paths to mastery",
    options: [
      { 
        text: "Classic coding challenges", 
        emoji: "🎯",
        description: "LeetCode, interview prep, efficient code",
        result: 'algorithms'
      },
      { 
        text: "AI and machine learning", 
        emoji: "🤖",
        description: "Teaching computers to learn from data",
        next: 'mathCheck'
      }
    ]
  },
  {
    id: 'mathCheck',
    question: "Where are you in math right now?",
    subtext: "ML requires serious math — let's be real about it",
    options: [
      { 
        text: "I've done Calculus", 
        emoji: "✅",
        description: "Derivatives, integrals, the whole thing",
        result: 'ml'
      },
      { 
        text: "Still working on it", 
        emoji: "📈",
        description: "Pre-calc or just starting calculus",
        result: 'mathfirst'
      }
    ]
  }
];

export default function App() {
  const [currentQuestion, setCurrentQuestion] = useState('builder');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [hoveredOption, setHoveredOption] = useState(null);

  const handleChoice = (option) => {
    if (option.result) {
      setResult(option.result);
      setHistory([...history, currentQuestion]);
    } else if (option.next) {
      setHistory([...history, currentQuestion]);
      setCurrentQuestion(option.next);
    }
  };

  const goBack = () => {
    if (history.length > 0) {
      const newHistory = [...history];
      const previousQuestion = newHistory.pop();
      setHistory(newHistory);
      setCurrentQuestion(previousQuestion);
      setResult(null);
    }
  };

  const restart = () => {
    setCurrentQuestion('builder');
    setResult(null);
    setHistory([]);
  };

  const question = questions.find(q => q.id === currentQuestion);
  const path = result ? pathData[result] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 flex flex-col items-center justify-center">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          What's Next? <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">✨</span>
        </h1>
        <p className="text-slate-400 text-lg">Find your path after your current project</p>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 mb-8">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i < history.length + 1
                ? 'bg-gradient-to-r from-cyan-400 to-purple-400 scale-100'
                : 'bg-slate-600 scale-75'
            }`}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="w-full max-w-2xl">
        {!result ? (
          /* Question Card */
          <div className="bg-slate-800/50 backdrop-blur-lg rounded-3xl p-8 border border-slate-700 shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">{question.question}</h2>
              <p className="text-slate-400">{question.subtext}</p>
            </div>

            <div className="space-y-4">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleChoice(option)}
                  onMouseEnter={() => setHoveredOption(index)}
                  onMouseLeave={() => setHoveredOption(null)}
                  className={`w-full p-6 rounded-2xl text-left transition-all duration-300 transform
                    ${hoveredOption === index 
                      ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 scale-[1.02] border-cyan-400/50' 
                      : 'bg-slate-700/50 border-slate-600 hover:border-slate-500'
                    } border-2`}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-4xl">{option.emoji}</span>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-1">{option.text}</h3>
                      <p className="text-slate-400 text-sm">{option.description}</p>
                    </div>
                    <div className={`text-2xl transition-all duration-300 ${
                      hoveredOption === index ? 'translate-x-1 opacity-100' : 'opacity-50'
                    }`}>
                      →
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {history.length > 0 && (
              <button
                onClick={goBack}
                className="mt-6 text-slate-400 hover:text-white transition-colors flex items-center gap-2 mx-auto"
              >
                ← Go back
              </button>
            )}
          </div>
        ) : (
          /* Result Card */
          <div className="text-center">
            <div className={`bg-gradient-to-r ${path.color} p-1 rounded-3xl shadow-2xl mb-6`}>
              <div className="bg-slate-900 rounded-3xl p-8">
                <div className="text-7xl mb-4">{path.emoji}</div>
                <h2 className="text-3xl font-bold text-white mb-2">{path.name}</h2>
                <p className={`text-xl font-medium text-transparent bg-clip-text bg-gradient-to-r ${path.color}`}>
                  {path.tagline}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
                <div className="text-slate-400 text-sm mb-1">Difficulty</div>
                <div className="text-white font-semibold">{path.difficulty}</div>
              </div>
              <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
                <div className="text-slate-400 text-sm mb-1">Math Needed</div>
                <div className="text-white font-semibold">{path.mathNeeded}</div>
              </div>
              <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
                <div className="text-slate-400 text-sm mb-1">When to Start</div>
                <div className="text-white font-semibold">{path.timeToStart}</div>
              </div>
            </div>

            {/* First Step */}
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 mb-8">
              <div className="text-slate-400 text-sm mb-2">Your First Step</div>
              <div className="text-xl text-white font-medium">{path.firstStep}</div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 justify-center">
              <button
                onClick={restart}
                className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-medium"
              >
                Try Again
              </button>
              <button
                onClick={goBack}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white rounded-xl transition-colors font-medium"
              >
                Go Back One Step
              </button>
            </div>

            {/* Note */}
            <p className="mt-8 text-slate-500 text-sm max-w-md mx-auto">
              Remember: there's no wrong choice! Every path makes you a better programmer. 
              Pick what excites you and try it for a few weeks.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-slate-500 text-sm">
        Made with 💜 by Kevin | The Socratic Experience | Feb 2026
      </div>
    </div>
  );
}
