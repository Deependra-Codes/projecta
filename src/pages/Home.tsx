import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BookOpen, Target, Trophy, Heart, MessageCircle, Zap, Brain } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useSettings } from '../store/useSettings';
import { getCrushName, getSelfName, useCouple } from '../store/useCouple';

export default function Home() {
  const [selected, setSelected] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const { language } = useSettings();
  const { partner1Name, partner2Name } = useCouple();

  const youName = getSelfName(partner1Name);
  const crushName = getCrushName(partner2Name);
  const soundsLikeYou = [
    { text: 'I type a flirty line, panic, and send "hmm" instead.', textHi: 'Flirty line type karta hoon, panic hota hai, aur "hmm" bhej deta hoon.', emoji: '🫠' },
    { text: 'My flirting is just sending reels and hoping for the best.', textHi: 'Meri flirting reels bhejne aur bhagwan bharose rehne tak simit hai.', emoji: '📱' },
    { text: 'She says I talk like tech support, not a human being.', textHi: 'Woh bolti hai main human nahi, tech support ki tarah baat karta hoon.', emoji: '🧾' },
    { text: 'I overthink one reply for 17 business days.', textHi: 'Ek reply ko 17 business days tak overthink karta hoon.', emoji: '⏳' },
    { text: 'I can be funny, but not smoothly funny.', textHi: 'Funny hoon, lekin smoothly funny bilkul nahi.', emoji: '😂' },
    { text: 'Every compliment I give sounds HR-approved.', textHi: 'Har compliment mera HR-approved lagta hai.', emoji: '📋' },
    { text: 'I get roasted because my rizz has buffering issues.', textHi: 'Mujhe roast kiya jata hai kyunki meri rizz buffering karti rehti hai.', emoji: '🛜' },
    { text: `I need help before ${crushName} writes a full bug report on me.`, textHi: `Mujhe help chahiye warna ${crushName} mere upar full bug report likh degi.`, emoji: '🐞' },
  ];

  const toggleCard = (idx: number) => {
    setSelected((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
    if (!selected.includes(idx) && selected.length >= 2) {
      setShowResult(true);
    }
  };

  return (
    <PageWrapper className="overflow-hidden">
      <section className="relative py-14 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-pink-100/80 px-4 py-2 text-sm font-medium text-pink-600 dark:bg-plum-900/45 dark:text-pink-200">
              <Heart className="h-4 w-4 fill-pink-500" />
              {language === 'hi' ? `${crushName}, yeh audit officially tumhare naam.` : `${crushName}, this audit is officially dedicated to you.`}
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-lavender-100/80 px-4 py-2 text-sm font-medium text-plum-600 dark:bg-plum-900/45 dark:text-plum-200">
              <Sparkles className="h-4 w-4" />
              {language === 'hi' ? 'Romantic tutorial nahi. Sarcastic damage control hai.' : 'Not a romance shrine. A sarcastic damage-control program.'}
            </div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mx-auto mb-6 max-w-5xl font-heading text-4xl font-bold leading-[0.95] tracking-tight md:text-7xl"
          >
            {language === 'hi' ? (
              <>
                {crushName} Ne Bola
                <br />
                Tumhari <span className="gradient-text">Flirting</span>
                <br />
                Ko Adult Supervision Chahiye.
              </>
            ) : (
              <>
                {crushName} Said Your
                <br />
                <span className="gradient-text">Flirting</span> Needs
                <br />
                Adult Supervision.
              </>
            )}
          </motion.h1>

          <p className="mx-auto mb-4 max-w-3xl text-lg leading-relaxed text-gray-600 dark:text-gray-300 md:text-2xl">
            {language === 'hi'
              ? `Fair enough. Isliye yeh website bani hai: taaki ${youName} "operational compliment machine" se nikalke thoda actually funny aur smooth lag sake.`
              : `Fair. So this website exists: to help ${youName} evolve from "operational compliment machine" into someone who can flirt without sounding pre-installed.`}
          </p>

          <p className="mx-auto mb-10 max-w-2xl text-sm italic text-pink-500 dark:text-pink-300 md:text-base">
            {language === 'hi'
              ? `Mission: ${crushName} ko hasaana, impress karna, ya kam se kam yeh bolne pe majboor karna ki "theek hai, ab thoda better hai."`
              : `Mission: make ${crushName} laugh, get impressed, or at least say, "fine, this is less embarrassing now."`}
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/setup" className="btn-primary text-base">
              <Heart className="h-5 w-5" />
              Start Damage Control
            </Link>
            <Link to="/quiz" className="btn-secondary text-base">
              <Zap className="h-5 w-5" />
              Take the Rizz Audit
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto mb-20 max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card p-6 md:p-7"
        >
          <div className="mb-4 inline-flex rounded-full bg-warmred-400/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-warmred-400">
            Live Evidence
          </div>
          <div className="flex flex-col gap-3">
            <div className="chat-bubble chat-bubble-left">
              <span className="mb-1 block text-xs text-gray-400">{youName}</span>
              {language === 'hi'
                ? `${crushName}, tum aaj... kaafi functional lag rahi ho.`
                : `${crushName}, you look... surprisingly functional today.`}
            </div>
            <div className="chat-bubble chat-bubble-right">
              <span className="mb-1 block text-xs text-white/70">{crushName}</span>
              {language === 'hi' ? 'Yeh compliment tha ya performance review?' : 'Was that flirting or a performance review?'}
            </div>
            <div className="chat-bubble chat-bubble-system">
              {language === 'hi'
                ? 'Audit score: 2/10. Intent acha tha. Execution ne beech mein naukri join kar li.'
                : 'Audit score: 2/10. Good intention. Unfortunately the execution sounds employed.'}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mb-20 grid gap-6 md:grid-cols-3">
        {[
          {
            icon: <BookOpen className="h-8 w-8" />,
            title: 'Decode',
            desc: language === 'hi'
              ? 'Samjho ki flirting aur accidental corporate email mein farq kya hota hai.'
              : 'Learn the difference between flirting and accidentally sounding like corporate email.',
            color: 'from-pink-400 to-pink-600',
          },
          {
            icon: <Target className="h-8 w-8" />,
            title: 'Practice',
            desc: language === 'hi'
              ? 'Sarcastic drills, reply fixes, aur roast-resistant exercises ke saath level up karo.'
              : 'Use sarcastic drills, reply rescues, and roast-resistant practice to level up.',
            color: 'from-plum-400 to-plum-600',
          },
          {
            icon: <Trophy className="h-8 w-8" />,
            title: 'Recover',
            desc: language === 'hi'
              ? 'Awkward Potato se thoda respectable menace tak ka safar track karo.'
              : 'Track your progress from awkward potato to mildly dangerous conversational menace.',
            color: 'from-peach-400 to-warmred-500',
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="card p-8 text-center"
          >
            <div className={`mb-4 inline-flex rounded-2xl bg-gradient-to-br p-4 text-white ${item.color}`}>
              {item.icon}
            </div>
            <h3 className="mb-2 font-heading text-xl font-bold">{item.title}</h3>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      <section className="mb-24">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="mb-3 text-center font-heading text-3xl font-bold md:text-4xl">
            {language === 'hi' ? 'Kya Yeh Dukhad Sach Tumpe Apply Hota Hai?' : 'Does This Unfortunately Sound Like You?'}
          </h2>
          <p className="mb-8 text-center text-gray-500 dark:text-gray-400">
            {language === 'hi' ? 'Jo jo sach lage, select karo.' : 'Select every statement that hurts because it is true.'}
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2">
          {soundsLikeYou.map((item, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleCard(i)}
              className={`card card-selectable flex items-center gap-3 p-4 text-left ${selected.includes(i) ? 'selected' : ''}`}
            >
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-sm font-medium">{language === 'hi' ? item.textHi : item.text}</span>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {showResult && selected.length >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-8 text-center"
            >
              <div className="card inline-block max-w-xl p-6">
                <p className="mb-2 text-lg font-heading font-bold gradient-text">
                  {language === 'hi' ? 'Diagnosis Mil Gaya.' : 'Diagnosis Confirmed.'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {language === 'hi'
                    ? 'Tum funny ho, lekin flirting ke waqt system unstable ho jata hai. Achhi news: repair possible hai.'
                    : 'You are not hopeless. You are funny, under-trained, and occasionally text like a customer support bot. Repair is possible.'}
                </p>
                <Link to="/setup" className="btn-primary mt-4 text-sm">
                  {language === 'hi' ? 'Theek Karo Isse' : 'Fix It'} →
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-white/90 via-pink-50/75 to-lavender-50/75 p-8 dark:from-plum-900/40 dark:via-pink-900/18 dark:to-plum-900/52 md:p-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-pink-500 dark:bg-plum-900/30">
                <Brain className="h-3.5 w-3.5" />
                Vibe Meter
              </div>
              <h2 className="mb-3 font-heading text-2xl font-bold md:text-3xl">
                {language === 'hi' ? 'Guess kam, context zyada.' : 'Less guessing, more context.'}
              </h2>
              <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-200 md:text-base">
                {language === 'hi'
                  ? `${crushName} ka mood samjhe bina random smooth banne ki koshish mat karo. Pehle vibe samjho, phir line chalao.`
                  : `Do not attempt advanced flirting if you do not understand ${crushName}'s mood. Read the vibe first, then deploy the line.`}
              </p>
            </div>
            <div className="rounded-3xl bg-white/85 p-5 text-left text-gray-800 shadow-sm dark:bg-plum-950/55 dark:text-plum-50 md:max-w-xs">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-plum-200/70">Example</p>
              <p className="mb-2 font-heading text-lg font-bold">
                {crushName}: <span className="gradient-text">already annoyed</span>
              </p>
              <p className="mb-4 text-xs text-gray-600 dark:text-plum-100/75">
                {language === 'hi'
                  ? 'Recommended move: flirty TED Talk mat do. Ek funny, short, non-cringe line kaafi hai.'
                  : 'Recommended move: do not send a flirty TED Talk. One short, funny, low-cringe line is enough.'}
              </p>
              <Link to="/feelings" className="btn-secondary w-full py-3 text-sm">
                Open Vibe Meter
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mb-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-pink-50 to-lavender-50 p-8 text-center dark:from-plum-900/42 dark:to-pink-900/20 md:p-12"
        >
          <MessageCircle className="mx-auto mb-4 h-10 w-10 text-pink-500" />
          <blockquote className="mx-auto max-w-3xl font-heading text-xl font-bold leading-relaxed md:text-2xl">
            {language === 'hi'
              ? '"Achhi flirting pickup lines ratne ke baare mein nahi hai. Timing, humour, observation, aur itna self-control ki tum kuch creepy na bolo."'
              : '"Good flirting is not memorising pickup lines. It is timing, humour, observation, and enough self-control to avoid saying something deeply embarrassing."'}
          </blockquote>
        </motion.div>
      </section>

      <section className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { to: '/flirt-detector', label: 'Rizz Detector', emoji: '🚨' },
          { to: '/reply-helper', label: 'Reply Rescue', emoji: '💬' },
          { to: '/games', label: 'Mini Games', emoji: '🎮' },
          { to: '/feelings', label: 'Vibe Meter', emoji: '🧠' },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <Link to={item.to} className="card block p-5 text-center hover:shadow-lg">
              <span className="mb-2 block text-3xl">{item.emoji}</span>
              <span className="font-heading text-sm font-bold">{item.label}</span>
            </Link>
          </motion.div>
        ))}
      </section>
    </PageWrapper>
  );
}
