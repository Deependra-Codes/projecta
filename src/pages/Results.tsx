import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { flirtingStyles } from '../data/quizData';
import { getCrushName, getSelfName, useCouple } from '../store/useCouple';
import { useQuiz } from '../store/useQuiz';
import { useSettings } from '../store/useSettings';

const compatMessages: Record<string, string> = {
  'comedian+shy-signal': 'One person performs a stand-up special. The other pretends not to enjoy it. {crushName} is probably judging both.',
  'comedian+soft-romantic': 'One leads with jokes, the other with feelings. This is either charming or a very confusing group project.',
  'comedian+comedian': 'Two chaos merchants. The banter is elite. The emotional clarity is not.',
  'soft-romantic+soft-romantic': 'Dangerously wholesome. Could cause eye-rolls from nearby sarcastic people.',
  'confident-charmer+shy-signal': 'One talks like a trailer. The other reacts like a secret bonus scene. Strong combo.',
  'chaos-flirter+soft-romantic': 'One brings nonsense, the other brings emotional stability. Somehow this works.',
  'chaos-flirter+chaos-flirter': 'Absolutely no one knows what is happening. Including the two involved.',
  'compliment-sniper+shy-signal': 'Specific compliments meet quiet panic. Very effective. Very awkward.',
  'confident-charmer+comedian': 'Smooth lines plus jokes. This is dangerously close to actual rizz.',
  default: 'Your styles are different. That is either good chemistry or premium confusion.',
};

function getCompatMessage(s1: string | null, s2: string | null, crushName: string): string {
  if (!s1 || !s2) {
    return compatMessages.default;
  }

  const key1 = `${s1}+${s2}`;
  const key2 = `${s2}+${s1}`;
  const message = compatMessages[key1] || compatMessages[key2] || compatMessages.default;
  return message.replace('{crushName}', crushName);
}

export default function Results() {
  const { language } = useSettings();
  const { partner1Name, partner2Name } = useCouple();
  const { partner1Style, partner1Secondary, partner2Style, partner2Secondary } = useQuiz();

  const youName = getSelfName(partner1Name);
  const crushName = getCrushName(partner2Name);
  const p1Style = flirtingStyles.find((style) => style.id === partner1Style);
  const p1Sec = flirtingStyles.find((style) => style.id === partner1Secondary);
  const p2Style = flirtingStyles.find((style) => style.id === partner2Style);
  const p2Sec = flirtingStyles.find((style) => style.id === partner2Secondary);

  const renderStyleCard = (name: string, style: typeof p1Style, secondary: typeof p1Sec) => {
    if (!style) {
      return null;
    }

    return (
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
        <div className="mb-4 text-center">
          <span className="text-sm font-medium text-pink-500">{name}</span>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="my-3 text-5xl"
          >
            {style.emoji}
          </motion.div>
          <h3 className="font-heading text-xl font-bold gradient-text">
            {language === 'hi' ? style.nameHi : style.name}
          </h3>
          {secondary && (
            <p className="mt-1 text-xs text-gray-400">
              + {language === 'hi' ? secondary.nameHi : secondary.name} {secondary.emoji}
            </p>
          )}
        </div>

        <p className="mb-4 text-center text-sm text-gray-600 dark:text-gray-300">
          {language === 'hi' ? style.descriptionHi : style.description}
        </p>

        <div className="space-y-3">
          <div>
            <h4 className="mb-1 text-xs font-bold text-green-600">💪 {language === 'hi' ? 'Strengths' : 'Strengths'}</h4>
            <ul className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
              {style.strengths.map((strength, i) => <li key={i}>• {strength}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="mb-1 text-xs font-bold text-orange-500">⚠️ {language === 'hi' ? 'Common Mistakes' : 'Common Mistakes'}</h4>
            <ul className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
              {style.mistakes.map((mistake, i) => <li key={i}>• {mistake}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="mb-1 text-xs font-bold text-blue-500">🎯 {language === 'hi' ? 'Best Methods' : 'Best Flirting Methods'}</h4>
            <ul className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
              {style.bestMethods.map((method, i) => <li key={i}>• {method}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="mb-1 text-xs font-bold text-pink-500">💗 {language === 'hi' ? 'Aise Flirt Karo Inke Saath' : 'How to Flirt With Them'}</h4>
            <ul className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
              {style.howToFlirtWithThem.map((tip, i) => <li key={i}>• {tip}</li>)}
            </ul>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <PageWrapper>
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="mb-4 text-6xl"
          >
            ✨
          </motion.div>
          <h1 className="mb-2 font-heading text-3xl font-bold">Rizz Damage Report</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {language === 'hi'
              ? 'Ab pata chal gaya tum naturally kis type ka flirting disaster ho.'
              : 'We have now identified your natural flirting chaos type.'}
          </p>
        </div>

        <div className="mb-8 grid gap-6 md:grid-cols-2">
          {renderStyleCard(youName, p1Style, p1Sec)}
          {p2Style && renderStyleCard(crushName, p2Style, p2Sec)}
        </div>

        {partner1Style && partner2Style && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card mb-8 bg-gradient-to-br from-pink-50 to-lavender-50 p-6 text-center dark:from-plum-900/30 dark:to-pink-900/20"
          >
            <Heart className="mx-auto mb-3 h-8 w-8 fill-pink-500 text-pink-500" />
            <h3 className="mb-2 font-heading text-lg font-bold">
              {language === 'hi' ? 'Banter Chemistry Report' : 'Banter Chemistry Report'}
            </h3>
            <p className="mx-auto max-w-md text-sm italic text-gray-600 dark:text-gray-300">
              "{getCompatMessage(partner1Style, partner2Style, crushName)}"
            </p>
          </motion.div>
        )}

        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link to="/lessons" className="btn-primary">
            <Sparkles className="h-5 w-5" />
            {language === 'hi' ? 'Lessons Shuru Karo' : 'Start Learning'}
          </Link>
          <Link to="/dashboard" className="btn-secondary">
            {language === 'hi' ? 'Dashboard Dekho' : 'View Dashboard'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
