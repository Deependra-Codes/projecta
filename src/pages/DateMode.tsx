import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SkipForward, Heart, X } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useSettings } from '../store/useSettings';
import { getCrushName, getSelfName, useCouple } from '../store/useCouple';
import { datePrompts } from '../data/phrases';

const categories = ['All', 'Funny', 'Romantic', 'Memories', 'Compliments', 'Attraction', 'Future', 'Deep Connection', 'Slightly Bold'];

export default function DateMode() {
  const { language } = useSettings();
  const { partner1Name, partner2Name } = useCouple();
  const [activeCategory, setActiveCategory] = useState('All');
  const [started, setStarted] = useState(false);
  const [promptIdx, setPromptIdx] = useState(0);
  const [currentPartner, setCurrentPartner] = useState<1 | 2>(1);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return datePrompts;
    return datePrompts.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const shuffledPrompts = useMemo(() => {
    return [...filtered].sort(() => Math.random() - 0.5);
  }, [filtered, started]);

  const currentPrompt = shuffledPrompts[promptIdx % shuffledPrompts.length];
  const partnerName = currentPartner === 1 ? getSelfName(partner1Name) : getCrushName(partner2Name);

  const nextPrompt = () => {
    setPromptIdx((i) => i + 1);
    setCurrentPartner((p) => p === 1 ? 2 : 1);
  };

  if (!started) {
    return (
      <PageWrapper>
        <div className="max-w-lg mx-auto text-center py-12">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-6xl mb-6">🕯️</motion.div>
          <h1 className="font-heading text-3xl font-bold mb-4">
            {language === 'hi' ? 'Date Mode' : 'Date Mode'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-3 max-w-sm mx-auto">
            {language === 'hi'
              ? 'Phone dono ke beech mein rakho. Baari baari prompts ka answer do. Har round 2-5 minute ka hona chahiye.'
              : 'Put the phone between both partners. Take turns answering prompts. Each round should take 2-5 minutes.'}
          </p>
          <p className="text-xs text-pink-400 mb-8">
            {language === 'hi' ? '💡 Koi bhi uncomfortable question skip kar sakte ho.' : '💡 You can skip any question that feels uncomfortable.'}
          </p>

          {/* Category Selection */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`tab-button text-xs ${activeCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button onClick={() => setStarted(true)} className="btn-primary">
            <Heart className="w-5 h-5" />
            {language === 'hi' ? 'Shuru Karo' : 'Start Date Mode'}
          </button>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="max-w-lg mx-auto">
        <div className="flex justify-between items-center mb-6">
          <button onClick={() => setStarted(false)} className="text-sm text-gray-400 hover:text-pink-500 cursor-pointer flex items-center gap-1">
            <X className="w-4 h-4" /> Exit
          </button>
          <span className="text-xs text-gray-400">
            {language === 'hi' ? `Prompt ${promptIdx + 1}` : `Prompt ${promptIdx + 1}`}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={promptIdx}
            initial={{ opacity: 0, scale: 0.95, rotateY: 10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.95, rotateY: -10 }}
            transition={{ duration: 0.4 }}
            className="card p-8 min-h-[300px] flex flex-col items-center justify-center text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(236,72,153,0.05), rgba(168,85,247,0.05))',
            }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-plum-500 text-white text-xs font-bold mb-6">
              {partnerName}{language === 'hi' ? ' ki baari' : "'s turn"}
            </span>

            <p className="font-heading text-xl md:text-2xl font-bold leading-relaxed mb-6">
              {language === 'hi' ? currentPrompt?.textHi : currentPrompt?.text}
            </p>

            <span className="text-xs px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-900/20 text-pink-600 font-medium">
              {currentPrompt?.category}
            </span>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-3 justify-center mt-6">
          <button onClick={nextPrompt} className="btn-secondary text-sm py-3 px-5">
            <SkipForward className="w-4 h-4" />
            {language === 'hi' ? 'Skip' : 'Skip'}
          </button>
          <button onClick={nextPrompt} className="btn-primary text-sm py-3 px-5">
            {language === 'hi' ? 'Agla Prompt' : 'Next Prompt'} →
          </button>
        </div>
      </div>
    </PageWrapper>
  );
}
