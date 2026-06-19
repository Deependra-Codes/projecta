import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, CheckCircle } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useProgress } from '../store/useProgress';
import { useSettings } from '../store/useSettings';
import { lessons } from '../data/lessons';

export default function Lessons() {
  const { language } = useSettings();
  const { lessonsCompleted } = useProgress();

  return (
    <PageWrapper>
      <div className="text-center mb-10">
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-2">
          {language === 'hi' ? 'Learning Path' : 'Learning Path'}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          {language === 'hi'
            ? '"Bro" se "Certified Heart-Stealer" tak ka safar. Ek level at a time.'
            : 'Your journey from "Bro" to "Certified Heart-Stealer." One level at a time.'}
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-4">
        {lessons.map((lesson, i) => {
          const isCompleted = lessonsCompleted.includes(lesson.id);
          const isUnlocked = i === 0 || lessonsCompleted.includes(lessons[i - 1].id) || true; // All unlocked for MVP

          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={isUnlocked ? `/lessons/${lesson.id}` : '#'}
                className={`card flex items-center gap-4 p-5 group ${!isUnlocked ? 'opacity-50 pointer-events-none' : ''}`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${lesson.color} flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  {isCompleted ? <CheckCircle className="w-7 h-7 text-white" /> : lesson.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-pink-500">
                      Level {lesson.level}
                    </span>
                    {isCompleted && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600">
                        ✓ {language === 'hi' ? 'Complete' : 'Complete'}
                      </span>
                    )}
                    {!isUnlocked && <Lock className="w-3 h-3 text-gray-400" />}
                  </div>
                  <h3 className="font-heading font-bold text-sm truncate">
                    {language === 'hi' ? lesson.titleHi : lesson.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {language === 'hi' ? lesson.subtitleHi : lesson.subtitle}
                  </p>
                </div>
                <div className="text-xs text-gray-400 shrink-0">
                  +{lesson.pointsReward} pts
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </PageWrapper>
  );
}
