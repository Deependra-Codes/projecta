import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Star, Clock } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useSettings } from '../store/useSettings';
import { useProgress } from '../store/useProgress';
import { getSelfName, useCouple } from '../store/useCouple';
import { challenges as challengeData } from '../data/challenges';

export default function Challenges() {
  const { language } = useSettings();
  const progress = useProgress();
  const { partner1Name } = useCouple();
  const youName = getSelfName(partner1Name);
  const [filter, setFilter] = useState<'all' | 'Beginner' | 'Intermediate' | 'Advanced'>('all');
  const [celebrateId, setCelebrateId] = useState<string | null>(null);

  const filtered = filter === 'all' ? challengeData : challengeData.filter((c) => c.difficulty === filter);

  const handleComplete = (challenge: typeof challengeData[0]) => {
    if (!progress.challengesCompleted.includes(challenge.id)) {
      progress.completeChallenge(challenge.id);
      progress.addPoints(challenge.points);
      setCelebrateId(challenge.id);
      setTimeout(() => setCelebrateId(null), 3000);
    }
  };

  const difficultyColors = {
    'Beginner': 'bg-green-100 dark:bg-green-900/20 text-green-600',
    'Intermediate': 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600',
    'Advanced': 'bg-red-100 dark:bg-red-900/20 text-red-500',
  };

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-5xl mb-4">🎯</motion.div>
          <h1 className="font-heading text-3xl font-bold mb-2">
            {language === 'hi' ? 'Couple Challenges' : 'Couple Challenges'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {language === 'hi'
              ? `${youName === 'You' ? 'Tum' : youName}, practice makes permanent. Aaj ek challenge try karo.`
              : `${youName}, practice makes permanent. Try a challenge today.`}
          </p>
          <p className="text-xs text-pink-500 mt-2">
            {progress.challengesCompleted.length}/{challengeData.length} {language === 'hi' ? 'complete' : 'completed'}
          </p>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6 justify-center flex-wrap">
          {(['all', 'Beginner', 'Intermediate', 'Advanced'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`tab-button ${filter === f ? 'active' : ''}`}
            >
              {f === 'all' ? (language === 'hi' ? 'Sab' : 'All') : f}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((challenge, i) => {
            const isCompleted = progress.challengesCompleted.includes(challenge.id);
            const isCelebrating = celebrateId === challenge.id;

            return (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`card p-5 ${isCompleted ? 'opacity-70' : ''}`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-heading font-bold text-sm flex-1">
                    {isCompleted && <CheckCircle className="w-4 h-4 text-green-500 inline mr-1" />}
                    {language === 'hi' ? challenge.titleHi : challenge.title}
                  </h3>
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">
                  {language === 'hi' ? challenge.descriptionHi : challenge.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${difficultyColors[challenge.difficulty]}`}>
                    {challenge.difficulty}
                  </span>
                  <span className="text-xs px-2 py-1 rounded-full bg-lavender-100 dark:bg-plum-900/20 text-plum-600 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {challenge.timeMinutes} min
                  </span>
                  <span className="text-xs px-2 py-1 rounded-full bg-peach-100 dark:bg-peach-400/10 text-peach-400 flex items-center gap-1">
                    <Star className="w-3 h-3" /> +{challenge.points} pts
                  </span>
                </div>

                {isCelebrating ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-green-50 dark:bg-green-900/10 p-3 rounded-xl text-center"
                  >
                    <span className="text-2xl">🎉</span>
                    <p className="text-xs text-green-700 dark:text-green-300 mt-1">
                      {language === 'hi' ? challenge.rewardMessageHi : challenge.rewardMessage}
                    </p>
                  </motion.div>
                ) : !isCompleted ? (
                  <button
                    onClick={() => handleComplete(challenge)}
                    className="btn-primary text-xs py-2 px-4"
                  >
                    <CheckCircle className="w-4 h-4" />
                    {language === 'hi' ? 'Complete!' : 'Mark Complete'}
                  </button>
                ) : (
                  <p className="text-xs text-green-600 italic">
                    {language === 'hi' ? challenge.rewardMessageHi : challenge.rewardMessage}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </PageWrapper>
  );
}
