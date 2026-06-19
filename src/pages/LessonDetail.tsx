import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle, Star, MessageCircle } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useProgress } from '../store/useProgress';
import { useSettings } from '../store/useSettings';
import { lessons } from '../data/lessons';

export default function LessonDetail() {
  const { lessonId } = useParams();
  const { language } = useSettings();
  const progress = useProgress();
  const lesson = lessons.find((l) => l.id === lessonId);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [showChallenge, setShowChallenge] = useState(false);
  const [challengeDone, setChallenDone] = useState(false);
  const [lessonDone, setLessonDone] = useState(false);

  if (!lesson) {
    return (
      <PageWrapper>
        <div className="text-center py-20">
          <p className="text-gray-500">Lesson not found</p>
          <Link to="/lessons" className="btn-primary mt-4">← Back to Lessons</Link>
        </div>
      </PageWrapper>
    );
  }

  const isCompleted = progress.lessonsCompleted.includes(lesson.id);
  const nextLesson = lessons.find((l) => l.level === lesson.level + 1);

  const handleCompleteLesson = () => {
    if (!isCompleted) {
      progress.completeLesson(lesson.id);
      progress.addPoints(lesson.pointsReward);
    }
    setLessonDone(true);
  };

  const handleQuizAnswer = (idx: number) => {
    setQuizAnswer(idx);
  };

  const currentQuiz = lesson.quiz[quizIdx];

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        <Link to="/lessons" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-pink-500 transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> {language === 'hi' ? 'Sab Lessons' : 'All Lessons'}
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${lesson.color} flex items-center justify-center text-xl`}>
              {lesson.icon}
            </div>
            <div>
              <span className="text-xs font-medium text-pink-500">Level {lesson.level}</span>
              <h1 className="font-heading text-2xl font-bold">
                {language === 'hi' ? lesson.titleHi : lesson.title}
              </h1>
            </div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {language === 'hi' ? lesson.subtitleHi : lesson.subtitle}
          </p>
        </div>

        {/* Sections */}
        {!showQuiz && !showChallenge && !lessonDone && (
          <div className="space-y-8">
            {lesson.sections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card p-6"
              >
                <h3 className="font-heading text-lg font-bold mb-3">
                  {language === 'hi' ? section.titleHi : section.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  {language === 'hi' ? section.contentHi : section.content}
                </p>

                {section.examples && section.examples.length > 0 && (
                  <div className="space-y-2 mb-4">
                    {section.examples.map((ex, j) => (
                      <div key={j} className={`p-3 rounded-xl text-sm ${
                        ex.type === 'bad' ? 'bg-red-50 dark:bg-red-900/10 border border-red-200/50 dark:border-red-800/30' :
                        ex.type === 'good' ? 'bg-green-50 dark:bg-green-900/10 border border-green-200/50 dark:border-green-800/30' :
                        ex.type === 'better' ? 'bg-blue-50 dark:bg-blue-900/10 border border-blue-200/50 dark:border-blue-800/30' :
                        ex.type === 'playful' ? 'bg-purple-50 dark:bg-purple-900/10 border border-purple-200/50 dark:border-purple-800/30' :
                        'bg-pink-50 dark:bg-pink-900/10 border border-pink-200/50 dark:border-pink-800/30'
                      }`}>
                        <span className={`text-xs font-bold block mb-1 ${
                          ex.type === 'bad' ? 'text-red-500' :
                          ex.type === 'good' ? 'text-green-600' :
                          ex.type === 'better' ? 'text-blue-500' :
                          ex.type === 'playful' ? 'text-purple-500' :
                          'text-pink-500'
                        }`}>
                          {ex.type === 'bad' ? '❌' : ex.type === 'good' ? '✅' : ex.type === 'better' ? '💡' : ex.type === 'playful' ? '😏' : '💕'} {ex.label}
                        </span>
                        <p className="text-gray-700 dark:text-gray-300">
                          "{language === 'hi' ? ex.textHi : ex.text}"
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {section.whyItWorks && (
                  <div className="bg-lavender-50 dark:bg-plum-900/20 p-3 rounded-xl">
                    <h4 className="text-xs font-bold text-plum-600 dark:text-plum-300 mb-1">
                      💡 {language === 'hi' ? 'Yeh Kyun Kaam Karta Hai' : 'Why This Works'}
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      {language === 'hi' ? section.whyItWorksHi : section.whyItWorks}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}

            <div className="flex gap-3 justify-center pt-4">
              <button onClick={() => setShowQuiz(true)} className="btn-primary text-sm">
                {language === 'hi' ? 'Quick Quiz' : 'Take the Quiz'} →
              </button>
            </div>
          </div>
        )}

        {/* Quiz */}
        {showQuiz && !showChallenge && !lessonDone && currentQuiz && (
          <AnimatePresence mode="wait">
            <motion.div
              key={quizIdx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="card p-6"
            >
              <h3 className="font-heading text-lg font-bold mb-4">
                📝 {language === 'hi' ? 'Quick Quiz' : 'Quick Quiz'}
              </h3>
              <p className="text-sm font-medium mb-4">
                {language === 'hi' ? currentQuiz.questionHi : currentQuiz.question}
              </p>
              <div className="space-y-2">
                {currentQuiz.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuizAnswer(i)}
                    disabled={quizAnswer !== null}
                    className={`w-full text-left p-3 rounded-xl text-sm transition-all cursor-pointer border-2 ${
                      quizAnswer === i
                        ? opt.correct
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                          : 'border-red-500 bg-red-50 dark:bg-red-900/20'
                        : quizAnswer !== null && opt.correct
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                          : 'border-transparent bg-gray-50 dark:bg-plum-900/20 hover:bg-pink-50'
                    }`}
                  >
                    {language === 'hi' ? opt.textHi : opt.text}
                  </button>
                ))}
              </div>
              {quizAnswer !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 p-3 rounded-xl text-sm ${
                    currentQuiz.options[quizAnswer].correct
                      ? 'bg-green-50 dark:bg-green-900/10 text-green-700 dark:text-green-300'
                      : 'bg-red-50 dark:bg-red-900/10 text-red-700 dark:text-red-300'
                  }`}
                >
                  {language === 'hi' ? currentQuiz.options[quizAnswer].feedbackHi : currentQuiz.options[quizAnswer].feedback}
                </motion.div>
              )}
              {quizAnswer !== null && (
                <button
                  onClick={() => {
                    if (quizIdx < lesson.quiz.length - 1) {
                      setQuizIdx(quizIdx + 1);
                      setQuizAnswer(null);
                    } else {
                      setShowQuiz(false);
                      setShowChallenge(true);
                    }
                  }}
                  className="btn-primary text-sm mt-4"
                >
                  {quizIdx < lesson.quiz.length - 1 ? (language === 'hi' ? 'Agla Sawaal' : 'Next Question') : (language === 'hi' ? 'Challenge Dekho' : 'See Challenge')} →
                </button>
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Challenge */}
        {showChallenge && !lessonDone && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-6"
          >
            <h3 className="font-heading text-lg font-bold mb-2">
              🎯 {language === 'hi' ? lesson.challenge.titleHi : lesson.challenge.title}
            </h3>
            <div className="flex gap-3 mb-4">
              <span className="text-xs px-2 py-1 rounded-full bg-pink-100 dark:bg-pink-900/20 text-pink-600">{lesson.challenge.difficulty}</span>
              <span className="text-xs px-2 py-1 rounded-full bg-lavender-100 dark:bg-plum-900/20 text-plum-600">{lesson.challenge.timeMinutes} min</span>
              <span className="text-xs px-2 py-1 rounded-full bg-peach-100 dark:bg-peach-400/10 text-peach-400">+{lesson.challenge.points} pts</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              {language === 'hi' ? lesson.challenge.descriptionHi : lesson.challenge.description}
            </p>

            {!challengeDone ? (
              <button
                onClick={() => {
                  setChallenDone(true);
                  progress.addPoints(lesson.challenge.points);
                }}
                className="btn-primary text-sm"
              >
                <CheckCircle className="w-4 h-4" />
                {language === 'hi' ? 'Challenge Complete!' : 'Mark as Complete'}
              </button>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <div className="bg-green-50 dark:bg-green-900/10 p-4 rounded-xl text-center mb-4">
                  <span className="text-2xl">🎉</span>
                  <p className="text-sm text-green-700 dark:text-green-300 font-medium mt-1">
                    +{lesson.challenge.points} points!
                  </p>
                </div>
                <button onClick={handleCompleteLesson} className="btn-primary text-sm w-full">
                  {language === 'hi' ? 'Lesson Complete Karo' : 'Complete Lesson'} 🏆
                </button>
              </motion.div>
            )}

            {/* Reflection */}
            <div className="mt-6 p-4 bg-lavender-50 dark:bg-plum-900/20 rounded-xl">
              <h4 className="text-xs font-bold text-plum-600 dark:text-plum-300 mb-1">
                <MessageCircle className="w-3 h-3 inline mr-1" />
                {language === 'hi' ? 'Sochne Wali Baat' : 'Reflection'}
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-300 italic">
                {language === 'hi' ? lesson.reflectionHi : lesson.reflection}
              </p>
            </div>
          </motion.div>
        )}

        {/* Lesson Complete */}
        {lessonDone && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="card p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="text-6xl mb-4"
            >
              🏆
            </motion.div>
            <h2 className="font-heading text-2xl font-bold gradient-text mb-3">
              {language === 'hi' ? 'Level Complete!' : 'Level Complete!'}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2 max-w-md mx-auto">
              {language === 'hi' ? lesson.completionMessageHi : lesson.completionMessage}
            </p>
            <div className="flex items-center justify-center gap-1 text-yellow-500 mb-6">
              <Star className="w-5 h-5 fill-yellow-400" />
              <span className="font-bold">+{lesson.pointsReward} points</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {nextLesson && (
                <Link to={`/lessons/${nextLesson.id}`} className="btn-primary text-sm">
                  {language === 'hi' ? 'Agla Level' : 'Next Level'}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              <Link to="/lessons" className="btn-secondary text-sm">
                {language === 'hi' ? 'Sab Lessons' : 'All Lessons'}
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  );
}
