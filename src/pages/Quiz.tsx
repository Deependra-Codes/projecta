import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useQuiz } from '../store/useQuiz';
import { getCrushName, getSelfName, useCouple } from '../store/useCouple';
import { useSettings } from '../store/useSettings';
import { quizQuestions } from '../data/quizData';

function calculateStyle(answers: { questionId: number; answerId: string }[]) {
  const counts: Record<string, number> = {};
  answers.forEach((a) => {
    const question = quizQuestions.find((q) => q.id === a.questionId);
    const option = question?.options.find((o) => o.id === a.answerId);
    if (option) {
      counts[option.style] = (counts[option.style] || 0) + 1;
    }
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return { primary: sorted[0]?.[0] || 'comedian', secondary: sorted[1]?.[0] || 'soft-romantic' };
}

export default function Quiz() {
  const navigate = useNavigate();
  const { language } = useSettings();
  const { partner1Name, partner2Name } = useCouple();
  const quiz = useQuiz();
  const [currentQ, setCurrentQ] = useState(0);
  const [currentPartner, setCurrentPartner] = useState<1 | 2>(1);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showPartnerSwitch, setShowPartnerSwitch] = useState(false);

  const youName = getSelfName(partner1Name);
  const crushName = getCrushName(partner2Name);
  const partnerName = currentPartner === 1 ? youName : crushName;
  const answers = currentPartner === 1 ? quiz.partner1Answers : quiz.partner2Answers;
  const question = quizQuestions[currentQ];

  const handleSelect = (optionId: string) => {
    setSelectedOption(optionId);
    quiz.setAnswer(currentPartner, question.id, optionId);

    setTimeout(() => {
      if (currentQ < quizQuestions.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelectedOption(null);
      } else {
        // Calculate result for current partner
        const allAnswers = [...answers.filter(a => a.questionId !== question.id), { questionId: question.id, answerId: optionId }];
        const result = calculateStyle(allAnswers);
        quiz.setResults(currentPartner, result.primary, result.secondary);

        if (currentPartner === 1) {
          setShowPartnerSwitch(true);
        } else {
          quiz.markComplete();
          navigate('/results');
        }
      }
    }, 600);
  };

  const startPartner2 = () => {
    setCurrentPartner(2);
    setCurrentQ(0);
    setSelectedOption(null);
    setShowPartnerSwitch(false);
  };

  const skipToResults = () => {
    quiz.markComplete();
    navigate('/results');
  };

  if (showPartnerSwitch) {
    return (
      <PageWrapper>
        <div className="max-w-lg mx-auto text-center py-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-6xl mb-6"
          >
            🎉
          </motion.div>
          <h2 className="font-heading text-2xl font-bold mb-3">
            {language === 'hi'
              ? `${youName} ka quiz complete!`
              : `${youName}'s quiz is done!`}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            {language === 'hi'
              ? `Ab phone ${crushName} ko do. Unki baari hai!`
              : `Now hand the phone to ${crushName}. It's their turn!`}
          </p>
          <div className="flex flex-col gap-3">
            <button onClick={startPartner2} className="btn-primary">
              <Sparkles className="w-5 h-5" />
              {language === 'hi' ? `${crushName} Ka Quiz Shuru Karo` : `Start ${crushName}'s Quiz`}
            </button>
            <button onClick={skipToResults} className="btn-secondary text-sm">
              {language === 'hi' ? 'Results Dekho (sirf Partner 1)' : 'Skip to Results (Partner 1 only)'}
            </button>
          </div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-pink-100/60 dark:bg-plum-900/40 text-pink-600 dark:text-pink-300 text-sm font-medium mb-4">
            {partnerName}{language === 'hi' ? ' ka quiz' : "'s turn"}
          </span>
          <h1 className="font-heading text-2xl font-bold mb-2">
            {language === 'hi' ? 'Flirting Style Quiz' : 'Flirting Style Quiz'}
          </h1>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>{language === 'hi' ? `Sawaal ${currentQ + 1}` : `Question ${currentQ + 1}`} / {quizQuestions.length}</span>
            <span>{Math.round(((currentQ) / quizQuestions.length) * 100)}%</span>
          </div>
          <div className="progress-bar">
            <motion.div
              className="progress-bar-fill"
              animate={{ width: `${((currentQ) / quizQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <div className="card p-6 mb-4">
              <h3 className="font-heading text-lg font-bold mb-6">
                {language === 'hi' ? question.questionHi : question.question}
              </h3>
              <div className="space-y-3">
                {question.options.map((opt) => (
                  <motion.button
                    key={opt.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelect(opt.id)}
                    className={`w-full text-left p-4 rounded-2xl text-sm transition-all border-2 cursor-pointer ${
                      selectedOption === opt.id
                        ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20'
                        : 'border-transparent bg-gray-50 dark:bg-plum-900/20 hover:bg-pink-50 dark:hover:bg-plum-900/30'
                    }`}
                  >
                    {language === 'hi' ? opt.textHi : opt.text}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}
