import { motion } from 'framer-motion';
import { Shield, Heart } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useSettings } from '../store/useSettings';

const comfortTopics = [
  { id: 'appearance-compliments', label: 'Appearance-based compliments', labelHi: 'Appearance wale compliments' },
  { id: 'physical-touch', label: 'Talking about physical closeness', labelHi: 'Physical closeness ki baatein' },
  { id: 'pet-names', label: 'Pet names / nicknames', labelHi: 'Pet names / nicknames' },
  { id: 'public-flirting', label: 'Flirting in public or around friends', labelHi: 'Public mein ya friends ke saamne flirting' },
  { id: 'voice-notes', label: 'Voice notes / phone calls', labelHi: 'Voice notes / phone calls' },
  { id: 'bold-flirting', label: 'Slightly bold or forward messages', labelHi: 'Thoda bold ya forward messages' },
  { id: 'teasing', label: 'Playful teasing about habits', labelHi: 'Habits pe playful teasing' },
  { id: 'deep-feelings', label: 'Deep emotional conversations', labelHi: 'Deep emotional conversations' },
  { id: 'future-talk', label: 'Talking about the future together', labelHi: 'Future ki baatein karna saath mein' },
  { id: 'photo-requests', label: 'Requesting or sharing pictures', labelHi: 'Photos maangna ya share karna' },
  { id: 'jealousy-topics', label: 'Discussing other people / past relationships', labelHi: 'Doosre logon / past relationships ki baatein' },
  { id: 'surprise-dates', label: 'Surprise plans or dates', labelHi: 'Surprise plans ya dates' },
];

const levels = [
  { value: 'love' as const, label: '❤️ Love it', color: 'bg-green-100 dark:bg-green-900/20 text-green-700 border-green-300 dark:border-green-800' },
  { value: 'maybe' as const, label: '🤔 Maybe', color: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 border-yellow-300 dark:border-yellow-800' },
  { value: 'no' as const, label: '🚫 Not comfortable', color: 'bg-red-100 dark:bg-red-900/20 text-red-700 border-red-300 dark:border-red-800' },
  { value: 'ask' as const, label: '🙋 Ask me first', color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 border-blue-300 dark:border-blue-800' },
];

export default function ComfortSettings() {
  const { language, comfortSettings, setComfort } = useSettings();

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        {/* Consent Section */}
        <div className="text-center mb-8">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-flex p-4 rounded-full bg-gradient-to-br from-pink-400 to-plum-500 text-white mb-4">
            <Shield className="w-8 h-8" />
          </motion.div>
          <h1 className="font-heading text-3xl font-bold mb-2">
            {language === 'hi' ? 'Flirting Dono Ke Liye Fun Honi Chahiye' : 'Flirting Should Feel Fun for Both People'}
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 mb-8"
        >
          <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
            <p className="flex items-start gap-2">
              <Heart className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
              {language === 'hi' ? 'Attraction permission nahi hai.' : 'Attraction is not permission.'}
            </p>
            <p className="flex items-start gap-2">
              <Heart className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
              {language === 'hi' ? 'Relationship se personal boundaries khatam nahi hoti.' : 'A relationship does not remove personal boundaries.'}
            </p>
            <p className="flex items-start gap-2">
              <Heart className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
              {language === 'hi' ? 'Joke tab successful hai jab dono hase. Agar saamne wale ko bura laga, toh fail hai.' : 'A joke is not successful if the other person feels hurt.'}
            </p>
            <p className="flex items-start gap-2">
              <Heart className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
              {language === 'hi' ? '"No", discomfort, silence, ya pulling away — sab respect karo.' : '"No," discomfort, silence, or pulling away should be respected.'}
            </p>
            <p className="flex items-start gap-2">
              <Heart className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
              {language === 'hi' ? 'Puchho ki kaisi flirting pasand hai. Guessing se better hai communication.' : 'Ask what type of flirting they enjoy. Honest communication is more attractive than guessing.'}
            </p>
            <p className="flex items-start gap-2">
              <Heart className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
              {language === 'hi' ? 'Comfort mood aur situation ke hisaab se badal sakti hai.' : 'Comfort can change depending on mood and situation.'}
            </p>
          </div>
        </motion.div>

        {/* Comfort Settings */}
        <div className="mb-6">
          <h2 className="font-heading text-xl font-bold mb-2">
            {language === 'hi' ? 'Comfort Settings' : 'Comfort Settings'}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            {language === 'hi'
              ? 'Har topic ke liye apna comfort level set karo. Yeh tumhare device pe rehta hai.'
              : 'Set your comfort level for each topic. This stays on your device.'}
          </p>
        </div>

        <div className="space-y-4">
          {comfortTopics.map((topic, i) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="card p-4"
            >
              <p className="text-sm font-medium mb-3">
                {language === 'hi' ? topic.labelHi : topic.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {levels.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setComfort(topic.id, level.value)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      comfortSettings[topic.id] === level.value
                        ? level.color
                        : 'border-gray-200 dark:border-plum-800 text-gray-400 hover:border-gray-300'
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
