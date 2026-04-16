import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { questions, professions, Category, Profession } from './data';
import { Code2, Palette, Megaphone, BrainCircuit, Users, ArrowRight, RotateCcw } from 'lucide-react';

type GameState = 'start' | 'playing' | 'result';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<Category, number>>({
    dev: 0,
    design: 0,
    marketing: 0,
    data_ai: 0,
    comm_admin: 0,
  });
  const [resultProfession, setResultProfession] = useState<Profession | null>(null);

  const startGame = () => {
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScores({
      dev: 0,
      design: 0,
      marketing: 0,
      data_ai: 0,
      comm_admin: 0,
    });
    setResultProfession(null);
  };

  const handleAnswer = (category: Category) => {
    const newScores = { ...scores, [category]: scores[category] + 1 };
    setScores(newScores);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateResult(newScores);
    }
  };

  const calculateResult = (finalScores: Record<Category, number>) => {
    // Find the category with the highest score
    let topCategory: Category = 'dev';
    let maxScore = -1;

    (Object.keys(finalScores) as Category[]).forEach((cat) => {
      if (finalScores[cat] > maxScore) {
        maxScore = finalScores[cat];
        topCategory = cat;
      }
    });

    // Filter professions by top category
    const possibleProfessions = professions.filter(p => p.category === topCategory);
    
    // Pick a random profession from the top category to add variety for students
    const randomProfession = possibleProfessions[Math.floor(Math.random() * possibleProfessions.length)];
    
    setResultProfession(randomProfession);
    setGameState('result');
  };

  const getCategoryIcon = (category: Category) => {
    switch (category) {
      case 'dev': return <Code2 className="w-12 h-12 text-green-400" />;
      case 'design': return <Palette className="w-12 h-12 text-pink-400" />;
      case 'marketing': return <Megaphone className="w-12 h-12 text-orange-400" />;
      case 'data_ai': return <BrainCircuit className="w-12 h-12 text-blue-400" />;
      case 'comm_admin': return <Users className="w-12 h-12 text-purple-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-green-500 selection:text-black overflow-hidden flex flex-col">
      {/* Header / Nav */}
      <header className="p-6 border-b border-white/10 flex justify-between items-center z-10 relative bg-[#0a0a0a]/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-green-500 flex items-center justify-center text-black font-bold">IT</div>
          <span className="font-mono text-sm tracking-widest uppercase text-white/70">Dampak Sosial Informatika</span>
        </div>
        <div className="font-mono text-xs text-white/40">KELAS XI</div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 relative">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

        <AnimatePresence mode="wait">
          {gameState === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl text-center z-10"
            >
              <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 font-mono text-xs tracking-widest uppercase">
                Kenali Potensimu
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
                Profesi Online <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                  Masa Depan
                </span>
              </h1>
              <p className="text-lg text-white/60 mb-12 max-w-xl mx-auto leading-relaxed">
                Dunia digital membuka ribuan peluang karir baru. Jawab beberapa pertanyaan singkat ini untuk mengetahui profesi online apa yang paling cocok dengan kepribadian dan minatmu!
              </p>
              <button
                onClick={startGame}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-black bg-green-400 rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-green-400 to-emerald-300 group-hover:from-emerald-300 group-hover:to-green-400 transition-colors" />
                <span className="relative flex items-center gap-2">
                  Mulai Kuis <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </motion.div>
          )}

          {gameState === 'playing' && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="w-full max-w-3xl z-10"
            >
              {/* Progress */}
              <div className="mb-12">
                <div className="flex justify-between items-end mb-4 font-mono text-sm">
                  <span className="text-green-400">Pertanyaan {currentQuestionIndex + 1}</span>
                  <span className="text-white/40">{questions.length} Total</span>
                </div>
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-green-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              {/* Question */}
              <h2 className="text-3xl md:text-4xl font-medium mb-10 leading-tight">
                {questions[currentQuestionIndex].text}
              </h2>

              {/* Options */}
              <div className="grid gap-4">
                {questions[currentQuestionIndex].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option.category)}
                    className="text-left p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-green-400/50 transition-all group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400/0 to-green-400/0 group-hover:from-green-400/5 group-hover:to-transparent transition-colors" />
                    <div className="relative flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-sm font-mono group-hover:border-green-400 group-hover:text-green-400 transition-colors shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="text-lg text-white/90 group-hover:text-white transition-colors pt-0.5">
                        {option.text}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {gameState === 'result' && resultProfession && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-4xl z-10 flex flex-col items-center"
            >
              <div className="mb-8 p-6 rounded-full bg-white/5 border border-white/10">
                {getCategoryIcon(resultProfession.category)}
              </div>
              
              <h3 className="font-mono text-green-400 tracking-widest uppercase mb-4 text-sm">
                Potensi Karirmu Adalah
              </h3>
              
              <h2 className="text-4xl md:text-6xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                {resultProfession.title}
              </h2>
              
              <p className="text-xl text-white/70 text-center max-w-2xl mb-12 leading-relaxed">
                {resultProfession.description}
              </p>

              {/* Essay Tasks Section */}
              <div className="w-full bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 mb-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-green-400" />
                <h4 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                  Tugas Esai <span className="text-sm font-normal px-3 py-1 rounded-full bg-white/10 text-white/70">Pilih salah satu atau kerjakan keduanya</span>
                </h4>
                <ul className="space-y-6">
                  {resultProfession.essayTasks.map((task, idx) => (
                    <li key={idx} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-green-400/20 text-green-400 flex items-center justify-center font-mono text-sm shrink-0 mt-1">
                        {idx + 1}
                      </div>
                      <p className="text-lg text-white/90 leading-relaxed">
                        {task}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={startGame}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors text-white/80 hover:text-white"
              >
                <RotateCcw className="w-4 h-4" /> Main Lagi
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center z-10 relative border-t border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md">
        <p className="font-mono text-xs text-white/40 tracking-widest uppercase">
          By <span className="text-green-400">Imam Rohman, S.Kom.</span>
        </p>
      </footer>
    </div>
  );
}
