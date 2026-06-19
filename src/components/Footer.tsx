import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, RotateCcw } from 'lucide-react';
import { useSettings } from '../store/useSettings';
import { useProgress } from '../store/useProgress';
import { useMoodTracker } from '../store/useMoodTracker';
import { getCrushName, useCouple } from '../store/useCouple';

export default function Footer() {
  const [lineIdx, setLineIdx] = useState(0);
  const { language } = useSettings();
  const { resetProgress } = useProgress();
  const { resetMoodHistory } = useMoodTracker();
  const { partner2Name, resetSetup } = useCouple();
  const crushName = getCrushName(partner2Name);

  const footerLines = {
    en: [
      `${crushName} filed the complaint. This website is the response.`,
      'Side effects may include better timing and fewer embarrassing replies.',
      'Use your upgraded nonsense responsibly.',
      'No fake alpha-male nonsense was used in this training.',
      `If ${crushName} says "better," we count that as a major victory.`,
    ],
    hi: [
      `${crushName} ne complaint file ki. Yeh website uska jawaab hai.`,
      'Side effects mein better timing aur kam embarrassing replies shamil ho sakte hain.',
      'Apna upgraded bakwaas responsibly use karo.',
      'Is training mein koi fake alpha-male gyaan use nahi hua.',
      `Agar ${crushName} bole "better", toh usse huge win maana jayega.`,
    ],
  } as const;

  const lines = footerLines[language];

  useEffect(() => {
    const interval = setInterval(() => {
      setLineIdx((i) => (i + 1) % lines.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [lines.length]);

  const handleReset = () => {
    resetProgress();
    resetMoodHistory();
    resetSetup();
  };

  return (
    <footer className="mt-12 border-t border-pink-200/30 dark:border-plum-700/30">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          <div>
            <h4 className="gradient-text mb-3 font-heading text-sm font-bold">Learn</h4>
            <div className="flex flex-col gap-2">
              <Link to="/lessons" className="text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400">Lessons</Link>
              <Link to="/quiz" className="text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400">Style Quiz</Link>
              <Link to="/phrase-library" className="text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400">Phrase Library</Link>
            </div>
          </div>
          <div>
            <h4 className="gradient-text mb-3 font-heading text-sm font-bold">Practice</h4>
            <div className="flex flex-col gap-2">
              <Link to="/challenges" className="text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400">Challenges</Link>
              <Link to="/games" className="text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400">Mini-Games</Link>
              <Link to="/date-mode" className="text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400">Date Mode</Link>
            </div>
          </div>
          <div>
            <h4 className="gradient-text mb-3 font-heading text-sm font-bold">Tools</h4>
            <div className="flex flex-col gap-2">
              <Link to="/reply-helper" className="text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400">Reply Helper</Link>
              <Link to="/flirt-detector" className="text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400">Flirt Detector</Link>
              <Link to="/feelings" className="text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400">Vibe Meter</Link>
            </div>
          </div>
          <div>
            <h4 className="gradient-text mb-3 font-heading text-sm font-bold">Settings</h4>
            <div className="flex flex-col gap-2">
              <Link to="/setup" className="text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400">Setup</Link>
              <Link to="/comfort-settings" className="text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400">Comfort & Consent</Link>
              <button
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-2 text-left text-sm text-gray-500 transition-colors hover:text-pink-500 dark:text-gray-400"
              >
                <RotateCcw className="h-4 w-4" />
                Reset Progress
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-pink-200/20 pt-6 text-center dark:border-plum-700/20">
          <p className="mb-2 flex items-center justify-center gap-1 text-sm text-gray-500 dark:text-gray-400">
            Made with <Heart className="inline h-4 w-4 fill-pink-500 text-pink-500" /> because getting roasted for zero rizz should at least produce something useful.
          </p>
          <p className="text-xs italic text-gray-400 transition-all duration-500 dark:text-gray-500">
            {lines[lineIdx]}
          </p>
        </div>
      </div>
    </footer>
  );
}
