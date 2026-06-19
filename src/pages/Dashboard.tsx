import { motion } from 'framer-motion';
import { Trophy, BookOpen, Target, Gamepad2, Heart, MessageCircle, Eye, Flame, Brain, HandHeart } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useSettings } from '../store/useSettings';
import { useProgress, LEVEL_NAMES, ALL_BADGES } from '../store/useProgress';
import { getCrushName, getSelfName, useCouple } from '../store/useCouple';
import { MOOD_OPTIONS, SUPPORT_OPTIONS, useMoodTracker } from '../store/useMoodTracker';
import { lessons } from '../data/lessons';
import { challenges } from '../data/challenges';

export default function Dashboard() {
  const { language } = useSettings();
  const { partner1Name, partner2Name, nickname } = useCouple();
  const youName = getSelfName(partner1Name);
  const crushName = getCrushName(partner2Name);
  const progress = useProgress();
  const { entries } = useMoodTracker();

  const levelThresholds = [0, 100, 300, 600, 1000, 1500, 2200, 3000];
  const currentThreshold = levelThresholds[progress.level - 1] || 0;
  const nextThreshold = levelThresholds[progress.level] || 3000;
  const isMaxLevel = progress.level >= LEVEL_NAMES.length;
  const levelProgress = isMaxLevel
    ? 100
    : ((progress.points - currentThreshold) / (nextThreshold - currentThreshold)) * 100;

  const latestMood = entries[0];
  const moodMeta = latestMood ? MOOD_OPTIONS.find((option) => option.id === latestMood.mood) : null;
  const supportMeta = latestMood ? SUPPORT_OPTIONS.find((option) => option.id === latestMood.supportNeed) : null;
  const averageCloseness = entries.length
    ? Math.round(entries.reduce((sum, entry) => sum + entry.closeness, 0) / entries.length)
    : 0;

  const stats = [
    { icon: <BookOpen className="w-5 h-5" />, label: 'Lessons Complete', value: `${progress.lessonsCompleted.length}/${lessons.length}`, color: 'text-pink-500' },
    { icon: <Target className="w-5 h-5" />, label: 'Challenges Done', value: `${progress.challengesCompleted.length}/${challenges.length}`, color: 'text-plum-500' },
    { icon: <Gamepad2 className="w-5 h-5" />, label: 'Games Played', value: progress.gamesPlayed, color: 'text-peach-400' },
    { icon: <Heart className="w-5 h-5" />, label: 'Compliments Given', value: progress.complimentsGiven, color: 'text-warmred-400' },
    { icon: <MessageCircle className="w-5 h-5" />, label: 'Inside Jokes Created', value: progress.insideJokesCreated, color: 'text-lavender-400' },
    { icon: <Eye className="w-5 h-5" />, label: 'Awkward Moments Survived', value: progress.awkwardMomentsSurvived, color: 'text-green-500' },
  ];

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-5xl mb-4">
            📊
          </motion.div>
          <h1 className="font-heading text-3xl font-bold mb-2">
            {nickname ? `${nickname}'s Dashboard` : language === 'hi' ? 'Tumhara Dashboard' : 'Your Dashboard'}
          </h1>
          {(partner1Name || partner2Name) && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {youName} & {crushName}
            </p>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 mb-6 bg-gradient-to-br from-pink-50 to-lavender-50 dark:from-plum-900/30 dark:to-pink-900/20"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs text-gray-400">Level {progress.level}</span>
              <h2 className="font-heading text-xl font-bold gradient-text">{LEVEL_NAMES[progress.level - 1]}</h2>
            </div>
            <div className="text-right">
              <div className="text-2xl font-heading font-bold text-pink-500">{progress.points}</div>
              <span className="text-xs text-gray-400">total points</span>
            </div>
          </div>

          <div className="mb-2">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>{LEVEL_NAMES[progress.level - 1]}</span>
              <span>{progress.level < LEVEL_NAMES.length ? LEVEL_NAMES[progress.level] : '🏆'}</span>
            </div>
            <div className="progress-bar">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, levelProgress)}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="progress-bar-fill"
              />
            </div>
            <p className="text-xs text-gray-400 mt-1 text-right">
              {isMaxLevel ? 'Max level reached' : `${nextThreshold - progress.points} pts to next level`}
            </p>
          </div>

          <div className="mt-4 rounded-xl bg-white/50 p-3 dark:bg-plum-900/30">
            <div className="flex items-center gap-2">
              <Flame className={`w-5 h-5 ${progress.coupleStreak > 0 ? 'text-orange-500' : 'text-gray-300'}`} />
              <span className="text-sm font-bold">
                {progress.coupleStreak} {language === 'hi' ? 'din streak' : 'day streak'}
              </span>
              <span className="text-xs text-gray-400">
                {progress.coupleStreak > 0 ? 'Keep it going.' : 'Do something cute today.'}
              </span>
            </div>
          </div>
        </motion.div>

        <div className="card p-5 mb-6">
          <h3 className="font-heading text-sm font-bold mb-4">Level Progression</h3>
          <div className="flex items-center gap-1 overflow-x-auto pb-2">
            {LEVEL_NAMES.map((name, i) => (
              <div key={i} className="flex items-center shrink-0" title={name}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    progress.level > i + 1
                      ? 'bg-gradient-to-r from-pink-500 to-plum-500 text-white'
                      : progress.level === i + 1
                        ? 'bg-gradient-to-r from-pink-400 to-plum-400 text-white ring-2 ring-pink-300'
                        : 'bg-gray-100 dark:bg-plum-900/30 text-gray-400'
                  }`}
                >
                  {i + 1}
                </div>
                {i < LEVEL_NAMES.length - 1 && (
                  <div className={`w-4 h-0.5 ${progress.level > i + 1 ? 'bg-pink-400' : 'bg-gray-200 dark:bg-plum-800'}`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>🥔</span>
            <span>🫀</span>
          </div>
        </div>

        <div className="grid gap-4 mb-6 md:grid-cols-2">
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Brain className="w-4 h-4 text-pink-500" />
              <h3 className="font-heading text-sm font-bold">Latest Vibe Check</h3>
            </div>
            {latestMood && moodMeta ? (
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-pink-100/70 px-3 py-1 text-pink-600 dark:bg-pink-900/20 dark:text-pink-200">
                    <span>{moodMeta.emoji}</span>
                    {language === 'hi' ? moodMeta.labelHi : moodMeta.label}
                  </span>
                  <span className="text-xs text-gray-400">{new Date(latestMood.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {latestMood.partnerLabel} {language === 'hi' ? 'abhi yeh vibe de rahe hain.' : 'is giving this vibe right now.'}
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-2xl bg-white/60 p-3 dark:bg-plum-900/30">
                    <span className="block text-gray-400 mb-1">Energy</span>
                    <span className="font-bold">{latestMood.energy}/5</span>
                  </div>
                  <div className="rounded-2xl bg-white/60 p-3 dark:bg-plum-900/30">
                    <span className="block text-gray-400 mb-1">Closeness</span>
                    <span className="font-bold">{latestMood.closeness}/5</span>
                  </div>
                </div>
                {latestMood.note && (
                  <p className="rounded-2xl bg-lavender-50 p-3 text-xs text-gray-600 dark:bg-plum-900/20 dark:text-gray-300">
                    "{latestMood.note}"
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                No feelings logged yet. Add one check-in together so the dashboard becomes actually useful.
              </p>
            )}
          </div>

          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <HandHeart className="w-4 h-4 text-plum-500" />
              <h3 className="font-heading text-sm font-bold">How To Play It Today</h3>
            </div>
            {latestMood ? (
              <div className="space-y-3 text-sm">
                <p className="text-gray-600 dark:text-gray-300">
                  {supportMeta?.tip[language] ?? 'Ask first and assume less.'}
                </p>
                <div className="rounded-2xl bg-white/60 p-3 text-xs dark:bg-plum-900/30">
                  <span className="block text-gray-400 mb-1">Support cue</span>
                  <span className="font-bold">{supportMeta?.label[language] ?? 'Gentle check-in'}</span>
                </div>
                <div className="rounded-2xl bg-white/60 p-3 text-xs dark:bg-plum-900/30">
                  <span className="block text-gray-400 mb-1">Average closeness</span>
                  <span className="font-bold">{averageCloseness}/5</span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                This tracker is for better communication, not guessing games or surveillance.
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6 md:grid-cols-3">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="card p-4 text-center"
            >
              <div className={`${stat.color} mb-2 flex justify-center`}>{stat.icon}</div>
              <div className="text-xl font-heading font-bold">{stat.value}</div>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="card p-5 mb-6">
          <h3 className="font-heading text-sm font-bold mb-4 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-500" />
            Badges ({progress.badges.length}/{ALL_BADGES.length})
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {ALL_BADGES.map((badge) => {
              const unlocked = progress.badges.includes(badge.id);
              return (
                <motion.div key={badge.id} whileHover={{ scale: 1.05 }} className={`badge-card ${unlocked ? 'unlocked' : 'locked'}`}>
                  <span className="text-2xl">{badge.icon}</span>
                  <span className="text-xs font-medium leading-tight">{badge.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
