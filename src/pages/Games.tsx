import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RotateCw, Shuffle, Send, Trophy } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useSettings } from '../store/useSettings';
import { useProgress } from '../store/useProgress';

type GameId = 'finish' | 'battle' | 'translate' | 'emoji' | 'classify' | 'survival' | null;

// Game Data
const finishPrompts = [
  "You looked so good today that…",
  "I was trying to focus but then…",
  "If flirting was a sport, you'd be…",
  "Every time you smile, I…",
  "I need you to stop being so…",
  "The way you looked at me just now…",
];

const translatePairs = [
  { boring: "Where are you?", flirty: "Where are you, and why are you not currently entertaining me?" },
  { boring: "Good night.", flirty: "Good night. Try not to miss me too dramatically." },
  { boring: "Send a picture.", flirty: "I need visual confirmation that you're still as cute as I remember." },
  { boring: "What are you doing?", flirty: "What are you doing, and why doesn't it involve me?" },
  { boring: "I'm bored.", flirty: "I'm bored. This feels like your department." },
  { boring: "Come here.", flirty: "Get over here. I have opinions about your face that I'd like to share in person." },
];

const classifyItems = [
  { text: "You're literally the worst. (said while laughing)", answer: 'flirt', explanation: "Tone matters! With laughter, this is playful banter." },
  { text: "Nobody would date you for real.", answer: 'roast', explanation: "This targets self-worth. Not funny, just hurtful." },
  { text: "Your taste in music is terrible, but your taste in people is excellent.", answer: 'flirt', explanation: "Self-referencing humor + compliment. Classic." },
  { text: "You look nice when you actually try.", answer: 'roast', explanation: "Backhanded compliment. Implies they usually don't look nice." },
  { text: "I'd argue, but watching you be wrong is too adorable.", answer: 'flirt', explanation: "Teasing the situation, not the person. Plus a compliment!" },
  { text: "Your hair looks... interesting today.", answer: 'roast', explanation: "'Interesting' is doing heavy lifting here. Not a compliment." },
  { text: "I made you a playlist. Don't read into it. (Read into it.)", answer: 'flirt', explanation: "Indirect expression of care. Very cute." },
  { text: "You eat like a child.", answer: 'roast', explanation: "Targets a habit in a judgmental way. Not playful." },
  { text: "I can't believe you made me like you this much.", answer: 'compliment', explanation: "A sincere expression of feelings disguised as mild annoyance." },
  { text: "You have the most contagious laugh I've ever heard.", answer: 'compliment', explanation: "Specific, genuine, and makes them feel special." },
];

const emojiSets = [
  ['🌙', '💭', '😴'], ['☕', '💕', '🌅'], ['🎵', '💃', '🔥'],
  ['🌧️', '🛋️', '🤗'], ['✈️', '💌', '😘'], ['🎂', '🎁', '💋'],
  ['📱', '❤️', '😏'], ['🌊', '🌅', '👫'], ['🍕', '🎬', '😍'],
];

const survivalScenarios = [
  {
    scenario: "Your compliment receives only 'hehe' as a response.",
    options: [
      { text: "'Hehe'? I poured my heart out and got onomatopoeia?", type: "Funny" },
      { text: "Was that a good 'hehe' or a 'please stop' hehe? Need data.", type: "Playful" },
      { text: "I see my words have rendered you speechless. I'll take it.", type: "Confident" },
    ],
  },
  {
    scenario: "You accidentally call your partner 'bro'.",
    options: [
      { text: "I mean... bro as in 'romantically interested bro'. Obviously.", type: "Funny" },
      { text: "Recovery mode: 'Did I say bro? I meant the most attractive human I know.'", type: "Smooth" },
      { text: "Just own it: 'You're my favourite bro. The one I want to kiss.'", type: "Bold" },
    ],
  },
  {
    scenario: "You send a flirty message to the wrong chat.",
    options: [
      { text: "Send it to the right person immediately with 'That was for you. Just got confused.'", type: "Honest" },
      { text: "In wrong chat: 'That was a test. You passed by being confused.'", type: "Funny" },
      { text: "Send to partner: 'I was flirting with you but the universe had other plans.'", type: "Playful" },
    ],
  },
  {
    scenario: "Both of you lean in at the same time and bump foreheads.",
    options: [
      { text: "'Our coordination needs work but our intention was flawless.'", type: "Smooth" },
      { text: "'Headbutt of love. Very romantic. 10/10.'", type: "Funny" },
      { text: "Just laugh together. The best moments aren't always graceful.", type: "Sweet" },
    ],
  },
  {
    scenario: "Your voice cracks during a romantic sentence.",
    options: [
      { text: "'My voice is cracking under the pressure of your beauty.'", type: "Funny" },
      { text: "Just laugh and say: 'Apparently my voice finds you as attractive as I do.'", type: "Playful" },
      { text: "Lean into it: 'That's puberty hitting me again because of you.'", type: "Bold" },
    ],
  },
];

// Game Components
function FinishTheFlirt({ lang, onBack }: { lang: 'en' | 'hi'; onBack: () => void }) {
  const [promptIdx, setPromptIdx] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const { playGame } = useProgress();

  const handleSubmit = () => {
    if (!userInput.trim()) return;
    const lower = userInput.toLowerCase();
    if (lower.includes('kidnap') || lower.includes('stalk') || lower.includes('kill')) {
      setFeedback('Please try again without mentioning kidnapping. 😅');
    } else if (lower.includes('laugh') || lower.includes('smile') || lower.includes('happy')) {
      setFeedback('Romantic! 🥰 That would definitely make someone smile.');
    } else if (lower.includes('funny') || lower.includes('joke') || lower.includes('die') || lower.includes('scream')) {
      setFeedback('Funny! 😂 Bold energy. Proceed with caution.');
    } else if (lower.includes('beautiful') || lower.includes('pretty') || lower.includes('gorgeous') || lower.includes('stunning')) {
      setFeedback('Sweet! 💕 Classic and charming.');
    } else if (userInput.length > 30) {
      setFeedback('Bold and creative! 😏 That took effort and it shows.');
    } else {
      setFeedback('Interesting take! 🤔 Could be funnier or more specific, but not bad!');
    }
    playGame();
  };

  const nextPrompt = () => {
    setPromptIdx((i) => (i + 1) % finishPrompts.length);
    setUserInput('');
    setFeedback(null);
  };

  return (
    <div>
      <button onClick={onBack} className="text-sm text-gray-500 hover:text-pink-500 flex items-center gap-1 mb-4 cursor-pointer">
        <ArrowLeft className="w-4 h-4" /> {lang === 'hi' ? 'Games pe wapas' : 'Back to Games'}
      </button>
      <h2 className="font-heading text-2xl font-bold mb-6">🎤 Finish the Flirt</h2>
      <div className="card p-6">
        <p className="font-heading text-lg font-bold mb-4 gradient-text">"{finishPrompts[promptIdx]}"</p>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={userInput}
            onChange={(e) => { setUserInput(e.target.value); setFeedback(null); }}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="Complete this sentence..."
            className="input-field flex-1"
          />
          <button onClick={handleSubmit} className="btn-primary py-3 px-4"><Send className="w-5 h-5" /></button>
        </div>
        <AnimatePresence>
          {feedback && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-lavender-50 dark:bg-plum-900/20 p-3 rounded-xl text-sm mb-4">
              {feedback}
            </motion.div>
          )}
        </AnimatePresence>
        <button onClick={nextPrompt} className="text-xs text-pink-500 flex items-center gap-1 cursor-pointer hover:underline">
          <Shuffle className="w-3 h-3" /> Next prompt
        </button>
      </div>
    </div>
  );
}

function FlirtTranslation({ onBack }: { onBack: () => void }) {
  const [idx, setIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [userAttempt, setUserAttempt] = useState('');
  const { playGame } = useProgress();

  return (
    <div>
      <button onClick={onBack} className="text-sm text-gray-500 hover:text-pink-500 flex items-center gap-1 mb-4 cursor-pointer"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="font-heading text-2xl font-bold mb-6">🔄 Flirt Translation</h2>
      <div className="card p-6">
        <div className="bg-red-50 dark:bg-red-900/10 p-3 rounded-xl mb-4">
          <span className="text-xs font-bold text-red-500 block mb-1">😴 Boring Version</span>
          <p className="text-sm">"{translatePairs[idx].boring}"</p>
        </div>
        <input type="text" value={userAttempt} onChange={(e) => setUserAttempt(e.target.value)} placeholder="Write your flirty version..." className="input-field mb-4" />
        {!showAnswer ? (
          <button onClick={() => { setShowAnswer(true); playGame(); }} className="btn-primary text-sm">Show Flirty Version ✨</button>
        ) : (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-green-50 dark:bg-green-900/10 p-3 rounded-xl mb-4">
            <span className="text-xs font-bold text-green-600 block mb-1">😏 Flirty Version</span>
            <p className="text-sm">"{translatePairs[idx].flirty}"</p>
          </motion.div>
        )}
        <button onClick={() => { setIdx((i) => (i + 1) % translatePairs.length); setShowAnswer(false); setUserAttempt(''); }} className="text-xs text-pink-500 flex items-center gap-1 mt-3 cursor-pointer hover:underline">
          <Shuffle className="w-3 h-3" /> Next
        </button>
      </div>
    </div>
  );
}

function EmojiChemistry({ lang, onBack }: { lang: 'en' | 'hi'; onBack: () => void }) {
  const [setIdx, setSetIdx] = useState(0);
  const [userMsg, setUserMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { playGame } = useProgress();

  const shuffle = () => { setSetIdx(Math.floor(Math.random() * emojiSets.length)); setUserMsg(''); setSubmitted(false); };

  return (
    <div>
      <button onClick={onBack} className="text-sm text-gray-500 hover:text-pink-500 flex items-center gap-1 mb-4 cursor-pointer"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="font-heading text-2xl font-bold mb-6">🎲 Emoji Chemistry</h2>
      <div className="card p-6 text-center">
        <p className="text-sm text-gray-500 mb-2">{lang === 'hi' ? 'In emojis se ek romantic/funny message banao:' : 'Create a romantic or funny message using these emojis:'}</p>
        <div className="text-5xl mb-6 space-x-3">{emojiSets[setIdx].map((e, i) => <span key={i}>{e}</span>)}</div>
        <input type="text" value={userMsg} onChange={(e) => setUserMsg(e.target.value)} placeholder="Write your message..." className="input-field mb-4" />
        {!submitted ? (
          <button onClick={() => { if (userMsg.trim()) { setSubmitted(true); playGame(); } }} className="btn-primary text-sm">Submit 💌</button>
        ) : (
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="bg-green-50 dark:bg-green-900/10 p-3 rounded-xl text-sm">
            ✨ {userMsg.length > 20 ? 'Creative and specific! Extra points for effort.' : 'Short and sweet! Try adding more detail next time.'}
          </motion.div>
        )}
        <button onClick={shuffle} className="text-xs text-pink-500 flex items-center gap-1 mt-3 mx-auto cursor-pointer hover:underline">
          <RotateCw className="w-3 h-3" /> New emojis
        </button>
      </div>
    </div>
  );
}

function ClassifyGame({ onBack }: { onBack: () => void }) {
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const { playGame } = useProgress();

  const item = classifyItems[idx];
  const handleAnswer = (a: string) => {
    setAnswer(a);
    if (a === item.answer) setScore((s) => s + 1);
    playGame();
  };

  const next = () => { setIdx((i) => (i + 1) % classifyItems.length); setAnswer(null); };

  return (
    <div>
      <button onClick={onBack} className="text-sm text-gray-500 hover:text-pink-500 flex items-center gap-1 mb-4 cursor-pointer"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="font-heading text-2xl font-bold mb-2">🏷️ Roast, Compliment, or Flirt?</h2>
      <p className="text-xs text-gray-400 mb-6">Score: {score}/{classifyItems.length}</p>
      <div className="card p-6">
        <p className="font-heading text-lg font-bold mb-6 text-center">"{item.text}"</p>
        {!answer ? (
          <div className="flex gap-3 justify-center flex-wrap">
            {['roast', 'compliment', 'flirt'].map((a) => (
              <button key={a} onClick={() => handleAnswer(a)} className="btn-secondary text-sm py-2 px-5 capitalize">{a === 'roast' ? '🔥 Roast' : a === 'compliment' ? '💕 Compliment' : '😏 Flirt'}</button>
            ))}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className={`p-3 rounded-xl text-sm mb-3 ${answer === item.answer ? 'bg-green-50 dark:bg-green-900/10 text-green-700' : 'bg-red-50 dark:bg-red-900/10 text-red-700'}`}>
              {answer === item.answer ? '✅ Correct!' : `❌ It's actually: ${item.answer}`}
            </div>
            <p className="text-xs text-gray-500 mb-3">{item.explanation}</p>
            <button onClick={next} className="btn-primary text-xs">Next →</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function AwkwardSurvival({ lang, onBack }: { lang: 'en' | 'hi'; onBack: () => void }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const { playGame, surviveAwkwardMoment } = useProgress();

  const scenario = survivalScenarios[idx];

  return (
    <div>
      <button onClick={onBack} className="text-sm text-gray-500 hover:text-pink-500 flex items-center gap-1 mb-4 cursor-pointer"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="font-heading text-2xl font-bold mb-6">😱 Awkwardness Survival</h2>
      <div className="card p-6">
        <div className="bg-pink-50 dark:bg-pink-900/10 p-4 rounded-xl mb-4">
          <span className="text-xs font-bold text-pink-500 block mb-1">⚡ Scenario</span>
          <p className="text-sm font-medium">{scenario.scenario}</p>
        </div>
        <p className="text-xs text-gray-400 mb-3">{lang === 'hi' ? 'Recovery option chuno:' : 'Pick your recovery:'}</p>
        <div className="space-y-2">
          {scenario.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => { setSelected(i); playGame(); surviveAwkwardMoment(); }}
              disabled={selected !== null}
              className={`w-full text-left p-3 rounded-xl text-sm transition-all border-2 cursor-pointer ${
                selected === i ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/15' : 'border-transparent bg-gray-50 dark:bg-plum-900/15 hover:bg-pink-50'
              }`}
            >
              <span className="text-xs font-bold text-plum-500 block mb-1">{opt.type}</span>
              {opt.text}
            </button>
          ))}
        </div>
        {selected !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-center">
            <p className="text-sm text-green-600 font-medium mb-3">
              ✅ {lang === 'hi' ? 'Awkward moment survived! +10 points.' : 'Awkward moment survived! +10 points.'}
            </p>
            <button onClick={() => { setIdx((i) => (i + 1) % survivalScenarios.length); setSelected(null); }} className="btn-primary text-xs">
              Next Scenario →
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function ComplimentBattle({ onBack }: { onBack: () => void }) {
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [showResult, setShowResult] = useState(false);
  const { playGame, giveCompliment } = useProgress();

  const score = (text: string) => {
    let s = 40;
    if (text.length > 20) s += 10;
    if (text.length > 50) s += 10;
    if (text.toLowerCase().includes('love') || text.toLowerCase().includes('like')) s += 10;
    if (text.toLowerCase().includes('notice') || text.toLowerCase().includes('specific')) s += 15;
    if (text.includes('!') || text.includes('😊') || text.includes('❤')) s += 5;
    return Math.min(100, s);
  };

  const handleBattle = () => {
    if (p1.trim() && p2.trim()) {
      setShowResult(true);
      playGame();
      giveCompliment();
      giveCompliment();
    }
  };

  const s1 = score(p1), s2 = score(p2);

  return (
    <div>
      <button onClick={onBack} className="text-sm text-gray-500 hover:text-pink-500 flex items-center gap-1 mb-4 cursor-pointer"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="font-heading text-2xl font-bold mb-6">⚔️ Compliment Battle</h2>
      <div className="card p-6">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-xs font-bold text-pink-500 block mb-1">Partner 1's Compliment</label>
            <textarea value={p1} onChange={(e) => setP1(e.target.value)} placeholder="Write your best compliment..." className="input-field h-24 resize-none" disabled={showResult} />
          </div>
          <div>
            <label className="text-xs font-bold text-plum-500 block mb-1">Partner 2's Compliment</label>
            <textarea value={p2} onChange={(e) => setP2(e.target.value)} placeholder="Write your best compliment..." className="input-field h-24 resize-none" disabled={showResult} />
          </div>
        </div>

        {!showResult ? (
          <button onClick={handleBattle} className="btn-primary text-sm w-full"><Trophy className="w-4 h-4" /> Battle!</button>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <div className="text-3xl font-heading font-bold text-pink-500">{s1}</div>
                <span className="text-xs text-gray-400">/100</span>
              </div>
              <div className="text-center">
                <div className="text-3xl font-heading font-bold text-plum-500">{s2}</div>
                <span className="text-xs text-gray-400">/100</span>
              </div>
            </div>
            <div className="bg-pink-50 dark:bg-pink-900/10 p-3 rounded-xl text-sm">
              {s1 > s2 ? '🏆 Partner 1 wins!' : s2 > s1 ? '🏆 Partner 2 wins!' : "🤝 It's a tie!"}
              <p className="text-xs text-gray-500 mt-1">The real winner is the person receiving two compliments. 💕</p>
            </div>
            <button onClick={() => { setShowResult(false); setP1(''); setP2(''); }} className="btn-secondary text-xs mt-3">Play Again</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Main Games Hub
const gameList = [
  { id: 'finish' as GameId, name: 'Finish the Flirt', nameHi: 'Flirt Complete Karo', emoji: '🎤', desc: 'Complete the sentence with your best flirty ending.' },
  { id: 'battle' as GameId, name: 'Compliment Battle', nameHi: 'Compliment Battle', emoji: '⚔️', desc: 'Both partners write a compliment. May the best one win!' },
  { id: 'translate' as GameId, name: 'Flirt Translation', nameHi: 'Flirt Translation', emoji: '🔄', desc: 'Convert boring messages into playful ones.' },
  { id: 'emoji' as GameId, name: 'Emoji Chemistry', nameHi: 'Emoji Chemistry', emoji: '🎲', desc: 'Create a message using three random emojis.' },
  { id: 'classify' as GameId, name: 'Roast, Compliment, or Flirt', nameHi: 'Roast, Compliment, ya Flirt?', emoji: '🏷️', desc: 'Classify messages and learn the difference.' },
  { id: 'survival' as GameId, name: 'Awkwardness Survival', nameHi: 'Awkwardness Survival', emoji: '😱', desc: 'Navigate awkward scenarios with style.' },
];

export default function Games() {
  const { language } = useSettings();
  const [activeGame, setActiveGame] = useState<GameId>(null);

  if (activeGame === 'finish') return <PageWrapper><FinishTheFlirt lang={language} onBack={() => setActiveGame(null)} /></PageWrapper>;
  if (activeGame === 'battle') return <PageWrapper><ComplimentBattle onBack={() => setActiveGame(null)} /></PageWrapper>;
  if (activeGame === 'translate') return <PageWrapper><FlirtTranslation onBack={() => setActiveGame(null)} /></PageWrapper>;
  if (activeGame === 'emoji') return <PageWrapper><EmojiChemistry lang={language} onBack={() => setActiveGame(null)} /></PageWrapper>;
  if (activeGame === 'classify') return <PageWrapper><ClassifyGame onBack={() => setActiveGame(null)} /></PageWrapper>;
  if (activeGame === 'survival') return <PageWrapper><AwkwardSurvival lang={language} onBack={() => setActiveGame(null)} /></PageWrapper>;

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-5xl mb-4">🎮</motion.div>
          <h1 className="font-heading text-3xl font-bold mb-2">
            {language === 'hi' ? 'Mini Games' : 'Mini Games'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {language === 'hi' ? 'Saath mein khelo, saath mein seekho, saath mein haso.' : 'Play together, learn together, laugh together.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {gameList.map((game, i) => (
            <motion.button
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveGame(game.id)}
              className="card p-6 text-left cursor-pointer group"
            >
              <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300">{game.emoji}</span>
              <h3 className="font-heading font-bold text-base mb-1">
                {language === 'hi' ? game.nameHi : game.name}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">{game.desc}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
