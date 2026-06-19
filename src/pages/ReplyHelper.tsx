import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Copy, Check } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useSettings } from '../store/useSettings';
import { getCrushName, useCouple } from '../store/useCouple';
import { replyOptions } from '../data/phrases';

const toneColors: Record<string, string> = {
  'Shy': 'bg-pink-50 dark:bg-pink-900/10 border-pink-200 dark:border-pink-800/30',
  'Funny': 'bg-yellow-50 dark:bg-yellow-900/10 border-yellow-200 dark:border-yellow-800/30',
  'Sweet': 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800/30',
  'Confident': 'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800/30',
  'Dramatic': 'bg-purple-50 dark:bg-purple-900/10 border-purple-200 dark:border-purple-800/30',
  'Bold': 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800/30',
};

const toneEmojis: Record<string, string> = {
  'Shy': '🙈', 'Funny': '😂', 'Sweet': '🥰', 'Confident': '😎', 'Dramatic': '🎭', 'Bold': '🔥',
};

export default function ReplyHelper() {
  const { language } = useSettings();
  const { partner2Name } = useCouple();
  const crushName = getCrushName(partner2Name);
  const [selectedMsg, setSelectedMsg] = useState<number | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-5xl mb-4">💬</motion.div>
          <h1 className="font-heading text-3xl font-bold mb-2">
            {language === 'hi' ? 'Kya Reply Karun?' : 'What Should I Reply?'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {language === 'hi'
              ? `${crushName} ne yeh kaha. Ab kya bolu?`
              : `Your partner said something. Now what do you say?`}
          </p>
        </div>

        {/* Message Selection */}
        <div className="mb-8">
          <p className="text-sm font-medium mb-3">
            {language === 'hi' ? 'Partner ne kya kaha?' : 'What did your partner say?'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {replyOptions.map((opt, i) => (
              <motion.button
                key={i}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedMsg(i)}
                className={`card card-selectable text-left p-3 flex items-center gap-2 text-sm ${
                  selectedMsg === i ? 'selected' : ''
                }`}
              >
                <MessageCircle className="w-4 h-4 text-pink-400 shrink-0" />
                <span className="truncate">{language === 'hi' ? opt.partnerSaidHi : opt.partnerSaid}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Responses */}
        <AnimatePresence>
          {selectedMsg !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="card p-5 mb-4 bg-gradient-to-r from-pink-50 to-lavender-50 dark:from-plum-900/30 dark:to-pink-900/20">
                <p className="text-sm font-medium text-center">
                  "{language === 'hi' ? replyOptions[selectedMsg].partnerSaidHi : replyOptions[selectedMsg].partnerSaid}"
                </p>
              </div>

              <div className="space-y-3">
                {replyOptions[selectedMsg].responses.map((resp, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className={`p-4 rounded-2xl border text-sm ${toneColors[resp.tone] || 'bg-gray-50'}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold flex items-center gap-1">
                        {toneEmojis[resp.tone]} {resp.tone}
                      </span>
                      <button
                        onClick={() => handleCopy(language === 'hi' ? resp.textHi : resp.text, i)}
                        className="p-1 rounded-lg hover:bg-white/50 transition-colors cursor-pointer"
                        aria-label="Copy"
                      >
                        {copiedIdx === i ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-gray-400" />}
                      </button>
                    </div>
                    <p className="text-gray-700 dark:text-gray-200">
                      "{language === 'hi' ? resp.textHi : resp.text}"
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}
