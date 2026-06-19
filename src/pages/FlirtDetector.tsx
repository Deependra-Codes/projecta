import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useSettings } from '../store/useSettings';
import { useProgress } from '../store/useProgress';

const sampleLines = [
  "Did it hurt when you fell from heaven?",
  "Your smile makes my day better.",
  "I can't stop thinking about you.",
  "You're the peanut butter to my jelly.",
  "I love how your eyes light up when you talk about things you love.",
  "Are you a parking ticket? Because you've got fine written all over you.",
  "I noticed you changed your hair today. It looks amazing.",
  "You're not like other people. That's what I like about you.",
];

function scoreLine(line: string): { score: number; warmth: number; humour: number; respect: number; personalisation: number; confidence: number; cringe: number; creepiness: number; smileChance: number } {
  const lower = line.toLowerCase();
  let score = 50;
  let warmth = 50, humour = 50, respect = 70, personalisation = 40, confidence = 50, cringe = 30, creepiness = 10, smileChance = 50;

  // Positive signals
  if (lower.includes('notice') || lower.includes('love how') || lower.includes('love that')) { score += 15; personalisation += 30; warmth += 20; smileChance += 15; }
  if (lower.includes('smile') || lower.includes('laugh') || lower.includes('happy')) { score += 10; warmth += 15; smileChance += 10; }
  if (lower.includes('eyes') || lower.includes('voice') || lower.includes('hair')) { personalisation += 15; score += 5; }
  if (lower.includes('specifically') || lower.includes('particular') || lower.includes('today')) { personalisation += 20; score += 10; }
  if (lower.includes('thinking about you') || lower.includes('on my mind')) { warmth += 15; score += 5; }
  if (line.length > 40) { score += 5; personalisation += 10; }
  if (line.length > 80) { score += 5; }

  // Negative signals
  if (lower.includes('heaven') || lower.includes('angel') || lower.includes('parking ticket') || lower.includes('fine written')) { cringe += 40; score -= 20; creepiness += 10; }
  if (lower.includes('hot') && line.length < 20) { cringe += 20; score -= 10; }
  if (lower.includes('sexy') || lower.includes('body')) { creepiness += 20; score -= 15; respect -= 20; }
  if (lower.includes('not like other')) { cringe += 15; score -= 10; }
  if (lower.includes('mine') || lower.includes('belong')) { creepiness += 25; respect -= 15; score -= 15; }

  // Humour detection
  if (lower.includes('joke') || lower.includes('funny') || lower.includes('laugh') || line.includes('😂') || line.includes('😏')) { humour += 20; score += 5; }
  if (lower.includes('formal complaint') || lower.includes('licence') || lower.includes('illegal')) { humour += 30; score += 10; }

  // Confidence
  if (lower.includes('i like') || lower.includes('i appreciate') || lower.includes('i enjoy')) { confidence += 15; score += 5; }
  if (lower.includes('sorry') || lower.includes('i know this is weird')) { confidence -= 20; cringe += 10; }

  score = Math.max(5, Math.min(98, score));
  warmth = Math.max(5, Math.min(100, warmth));
  humour = Math.max(5, Math.min(100, humour));
  respect = Math.max(5, Math.min(100, respect));
  personalisation = Math.max(5, Math.min(100, personalisation));
  confidence = Math.max(5, Math.min(100, confidence));
  cringe = Math.max(0, Math.min(100, cringe));
  creepiness = Math.max(0, Math.min(100, creepiness));
  smileChance = Math.max(5, Math.min(100, smileChance));

  return { score, warmth, humour, respect, personalisation, confidence, cringe, creepiness, smileChance };
}

function getVerdict(score: number, lang: string): { text: string; emoji: string } {
  if (score <= 20) return { text: lang === 'hi' ? "Yeh flirting se zyada customer-support ticket lagta hai." : "This sounds less like flirting and more like a customer-support ticket.", emoji: '😬' };
  if (score <= 40) return { text: lang === 'hi' ? "Intention flirty thi. Execution ko software update chahiye." : "The intention was flirty. The execution needs software updates.", emoji: '🤖' };
  if (score <= 60) return { text: lang === 'hi' ? "Theek hai. Potential hai lekin thoda aur personalise karo." : "Not bad. There's potential, but it needs more personalisation.", emoji: '🙂' };
  if (score <= 75) return { text: lang === 'hi' ? "Cute, confident, aur awkward silence ka chance kam." : "Cute, confident, and unlikely to result in an awkward silence.", emoji: '😊' };
  if (score <= 90) return { text: lang === 'hi' ? "Bahut smooth! Partner ke smile ka guarantee hai." : "Impressively smooth! High chance of making your partner smile.", emoji: '😍' };
  return { text: lang === 'hi' ? "Dangerously smooth. Please responsibly use karo." : "Dangerously smooth. Please use responsibly.", emoji: '🔥' };
}

function getImprovement(line: string): string {
  const lower = line.toLowerCase();
  if (lower.includes('heaven') || lower.includes('angel')) return "Instead try: 'I noticed something about you today and I can't stop thinking about it.'";
  if (lower.includes('parking ticket') || lower.includes('fine written')) return "Instead try: 'You look good, and yes, I am staring respectfully.'";
  if (lower.includes('not like other')) return "Instead try: 'I like the specific way you [something they do]. Nobody does it quite like you.'";
  if (lower.length < 15) return "Try being more specific. What exactly about them are you noticing? Details make compliments land.";
  if (!lower.includes('you') && !lower.includes('your')) return "Try making it about them specifically. Use 'you' or 'your' to make it personal.";
  return "Good start! Try adding a specific detail about what you noticed, or make it more playful.";
}

export default function FlirtDetector() {
  const { language } = useSettings();
  const { earnBadge } = useProgress();
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ReturnType<typeof scoreLine> | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnalyse = () => {
    if (!input.trim()) return;
    const scores = scoreLine(input);
    setResult(scores);
    setShowResult(true);
    if (scores.score >= 80) {
      earnBadge('respectfully-smooth');
    }
  };

  const verdict = result ? getVerdict(result.score, language) : null;

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-5xl mb-4">🚨</motion.div>
          <h1 className="font-heading text-3xl font-bold mb-2">
            {language === 'hi' ? 'Flirt or Emergency?' : 'Flirt or Emergency?'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {language === 'hi' ? 'Apni line type karo aur hum batayenge — smooth hai ya SOS?' : 'Type your line and we\'ll tell you — smooth or SOS?'}
          </p>
        </div>

        <div className="card p-6 mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => { setInput(e.target.value); setShowResult(false); }}
              onKeyDown={(e) => e.key === 'Enter' && handleAnalyse()}
              placeholder={language === 'hi' ? 'Apni flirty line yahan likho...' : 'Type your flirting line here...'}
              className="input-field flex-1"
            />
            <button onClick={handleAnalyse} className="btn-primary py-3 px-4">
              <Send className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-4">
            <p className="text-xs text-gray-400 mb-2">{language === 'hi' ? 'Ya yeh try karo:' : 'Or try one of these:'}</p>
            <div className="flex flex-wrap gap-2">
              {sampleLines.map((line, i) => (
                <button
                  key={i}
                  onClick={() => { setInput(line); setShowResult(false); }}
                  className="text-xs px-3 py-1.5 rounded-full bg-pink-50 dark:bg-plum-900/20 hover:bg-pink-100 dark:hover:bg-plum-900/30 transition-colors cursor-pointer"
                >
                  {line.substring(0, 35)}...
                </button>
              ))}
            </div>
          </div>
        </div>

        {showResult && result && verdict && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-6"
          >
            {/* Score */}
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring' }}
                className="inline-flex flex-col items-center"
              >
                <span className="text-5xl mb-2">{verdict.emoji}</span>
                <div className="text-5xl font-heading font-bold gradient-text">{result.score}</div>
                <span className="text-xs text-gray-400">/100</span>
              </motion.div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-3 font-medium italic">
                "{verdict.text}"
              </p>
            </div>

            {/* Dimension Scores */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { label: '💗 Warmth', value: result.warmth },
                { label: '😂 Humour', value: result.humour },
                { label: '🤝 Respect', value: result.respect },
                { label: '🎯 Personalisation', value: result.personalisation },
                { label: '💪 Confidence', value: result.confidence },
                { label: '😊 Smile Chance', value: result.smileChance },
                { label: '😬 Cringe Level', value: result.cringe },
                { label: '⚠️ Creepiness', value: result.creepiness },
              ].map((dim, i) => (
                <div key={i} className="text-xs">
                  <div className="flex justify-between mb-1">
                    <span>{dim.label}</span>
                    <span className="font-medium">{dim.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 dark:bg-plum-900/30 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${dim.value}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className={`h-full rounded-full ${
                        dim.label.includes('Cringe') || dim.label.includes('Creep')
                          ? dim.value > 50 ? 'bg-red-500' : 'bg-green-500'
                          : dim.value > 70 ? 'bg-green-500' : dim.value > 40 ? 'bg-yellow-500' : 'bg-red-400'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Improvement */}
            <div className="bg-lavender-50 dark:bg-plum-900/20 p-4 rounded-xl">
              <h4 className="text-xs font-bold text-plum-600 dark:text-plum-300 mb-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {language === 'hi' ? 'Suggestion' : 'Improvement Suggestion'}
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                {getImprovement(input)}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  );
}
