import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, HeartHandshake, Trash2, ShieldCheck } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { getCrushName, getSelfName, useCouple } from '../store/useCouple';
import { useSettings } from '../store/useSettings';
import { MOOD_OPTIONS, SUPPORT_OPTIONS, type MoodId, type SupportId, useMoodTracker } from '../store/useMoodTracker';

const scale = [1, 2, 3, 4, 5];

export default function FeelingsTracker() {
  const { language } = useSettings();
  const { partner1Name, partner2Name } = useCouple();
  const { entries, addEntry, removeEntry } = useMoodTracker();
  const [partner, setPartner] = useState<'partner1' | 'partner2'>('partner2');
  const [mood, setMood] = useState<MoodId>('soft');
  const [energy, setEnergy] = useState(3);
  const [closeness, setCloseness] = useState(3);
  const [supportNeed, setSupportNeed] = useState<SupportId>('compliment');
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  const youName = getSelfName(partner1Name);
  const crushName = getCrushName(partner2Name);
  const partnerOptions = [
    { id: 'partner1' as const, label: youName },
    { id: 'partner2' as const, label: crushName },
  ];

  const latestForPartner = useMemo(
    () => entries.find((entry) => entry.partner === partner),
    [entries, partner],
  );

  const handleSave = () => {
    addEntry({
      partner,
      partnerLabel: partnerOptions.find((option) => option.id === partner)?.label ?? 'Partner',
      mood,
      energy,
      closeness,
      supportNeed,
      note: note.trim(),
    });
    setSaved(true);
    setNote('');
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <PageWrapper>
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mb-4 inline-flex rounded-full bg-gradient-to-br from-pink-500 to-plum-500 p-4 text-white"
          >
            <Brain className="h-8 w-8" />
          </motion.div>
          <h1 className="mb-2 font-heading text-3xl font-bold md:text-4xl">Vibe Meter</h1>
          <p className="mx-auto max-w-2xl text-sm text-gray-500 dark:text-gray-400">
            {language === 'hi'
              ? 'Yeh spy tool nahi hai. Consent ke saath quick mood check-in tool hai, taaki tum dono guess karne ke bajaye honestly bata sako ki abhi kaisa lag raha hai.'
              : 'This is not spy software. It is a consent-first mood check-in so both of you can say what the vibe is instead of making random assumptions.'}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="card p-6">
            <div className="mb-4 flex items-center gap-2">
              <HeartHandshake className="h-4 w-4 text-pink-500" />
              <h2 className="font-heading text-lg font-bold">
                {language === 'hi' ? 'Log a vibe check' : 'Log a vibe check'}
              </h2>
            </div>

            <div className="mb-5">
              <p className="mb-3 text-xs uppercase tracking-[0.18em] text-gray-400">
                {language === 'hi' ? 'Whose mood is this?' : 'Whose mood is this?'}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {partnerOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setPartner(option.id)}
                    className={`rounded-2xl border px-4 py-3 text-sm font-medium transition-all cursor-pointer ${
                      partner === option.id
                        ? 'border-pink-500 bg-pink-50 text-pink-600 dark:bg-pink-900/20 dark:text-pink-200'
                        : 'border-pink-100 bg-white/80 text-gray-700 dark:border-plum-800 dark:bg-plum-900/20 dark:text-gray-200'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <p className="mb-3 text-xs uppercase tracking-[0.18em] text-gray-400">
                {language === 'hi' ? 'Current vibe' : 'Current vibe'}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {MOOD_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setMood(option.id)}
                    className={`rounded-3xl border p-4 text-left transition-all cursor-pointer ${
                      mood === option.id
                        ? 'border-pink-500 bg-gradient-to-br from-pink-50 to-lavender-50 shadow-lg shadow-pink-500/10 dark:from-pink-900/20 dark:to-plum-900/30'
                        : 'border-pink-100 bg-white/80 dark:border-plum-800 dark:bg-plum-900/20'
                    }`}
                  >
                    <span className="mb-2 block text-2xl">{option.emoji}</span>
                    <span className="mb-1 block font-heading font-bold">
                      {language === 'hi' ? option.labelHi : option.label}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {option.vibe[language]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5 grid gap-5 md:grid-cols-2">
              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.18em] text-gray-400">
                  {language === 'hi' ? 'Energy level' : 'Energy level'}
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {scale.map((value) => (
                    <button
                      key={`energy-${value}`}
                      onClick={() => setEnergy(value)}
                      className={`rounded-2xl py-3 text-sm font-bold transition-all cursor-pointer ${
                        energy === value
                          ? 'bg-gradient-to-r from-pink-500 to-plum-500 text-white'
                          : 'bg-pink-50 text-gray-500 dark:bg-plum-900/20 dark:text-gray-200'
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.18em] text-gray-400">
                  {language === 'hi' ? 'Closeness needed' : 'Closeness needed'}
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {scale.map((value) => (
                    <button
                      key={`closeness-${value}`}
                      onClick={() => setCloseness(value)}
                      className={`rounded-2xl py-3 text-sm font-bold transition-all cursor-pointer ${
                        closeness === value
                          ? 'bg-gradient-to-r from-pink-500 to-plum-500 text-white'
                          : 'bg-pink-50 text-gray-500 dark:bg-plum-900/20 dark:text-gray-200'
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-5">
              <p className="mb-3 text-xs uppercase tracking-[0.18em] text-gray-400">
                {language === 'hi' ? 'What would help most?' : 'What would help most?'}
              </p>
              <div className="flex flex-wrap gap-2">
                {SUPPORT_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSupportNeed(option.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                      supportNeed === option.id
                        ? 'bg-gradient-to-r from-pink-500 to-plum-500 text-white'
                        : 'bg-pink-50 text-gray-600 dark:bg-plum-900/20 dark:text-gray-300'
                    }`}
                  >
                    {option.label[language]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <label className="mb-3 block text-xs uppercase tracking-[0.18em] text-gray-400">
                {language === 'hi' ? 'Optional note' : 'Optional note'}
              </label>
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                className="input-field min-h-28 resize-none"
                placeholder={
                  language === 'hi'
                    ? 'Example: aaj thoda reassurance aur patience chahiye.'
                    : 'Example: I want reassurance today, but not a twenty-minute interrogation.'
                }
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="inline-flex max-w-sm items-start gap-2 text-xs text-gray-400">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {language === 'hi'
                    ? 'Rule simple hai: kisi aur ke mood ko tabhi log karo jab unhone khud bataya ho ya saath mein check-in kar rahe ho.'
                    : "Simple rule: only log someone else's feelings if they told you directly or you are doing the check-in together."}
                </span>
              </div>
              <button onClick={handleSave} className="btn-primary px-5 py-3 text-sm">
                Save check-in
              </button>
            </div>

            <AnimatePresence>
              {saved && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-4 rounded-2xl bg-green-50 p-4 text-sm text-green-700 dark:bg-green-900/10 dark:text-green-300"
                >
                  {language === 'hi'
                    ? 'Check-in save ho gaya. Ab guessing ke bajaye actual information hai.'
                    : 'Check-in saved. You now have actual information instead of a dramatic guessing session.'}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="space-y-6">
            <div className="card p-5">
              <h3 className="mb-3 font-heading text-sm font-bold">
                {language === 'hi' ? 'Aaj ka best move' : "Today's best move"}
              </h3>
              {latestForPartner ? (
                <div className="space-y-3 text-sm">
                  <p className="inline-flex items-center gap-2 rounded-full bg-pink-100/70 px-3 py-1 text-pink-600 dark:bg-pink-900/20 dark:text-pink-200">
                    <span>{MOOD_OPTIONS.find((option) => option.id === latestForPartner.mood)?.emoji}</span>
                    {language === 'hi'
                      ? MOOD_OPTIONS.find((option) => option.id === latestForPartner.mood)?.labelHi
                      : MOOD_OPTIONS.find((option) => option.id === latestForPartner.mood)?.label}
                  </p>
                  <p className="text-gray-700 dark:text-gray-200">
                    {SUPPORT_OPTIONS.find((option) => option.id === latestForPartner.supportNeed)?.tip[language]}
                  </p>
                  <div className="rounded-2xl bg-white/80 p-3 text-xs text-gray-700 dark:bg-plum-900/20 dark:text-gray-200">
                    <span className="mb-1 block text-gray-400">{language === 'hi' ? 'Last note' : 'Last note'}</span>
                    {latestForPartner.note || (language === 'hi' ? 'No note, bas vibe.' : 'No note, just vibes.')}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {language === 'hi'
                    ? 'Abhi tak is partner ke liye koi entry nahi hai. Ek quick check-in save karo.'
                    : 'No entry for this partner yet. Save one quick check-in to unlock useful hints.'}
                </p>
              )}
            </div>

            <div className="card p-5">
              <h3 className="mb-3 font-heading text-sm font-bold">
                {language === 'hi' ? 'Recent check-ins' : 'Recent check-ins'}
              </h3>
              <div className="space-y-3">
                {entries.length > 0 ? (
                  entries.slice(0, 6).map((entry) => {
                    const moodMeta = MOOD_OPTIONS.find((option) => option.id === entry.mood);

                    return (
                      <div
                        key={entry.id}
                        className="rounded-2xl border border-pink-100 bg-white/80 p-3 dark:border-plum-800 dark:bg-plum-900/20"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                              {moodMeta?.emoji} {entry.partnerLabel}
                            </p>
                            <p className="text-xs text-gray-400">
                              {new Date(entry.createdAt).toLocaleString()}
                            </p>
                          </div>
                          <button
                            onClick={() => removeEntry(entry.id)}
                            className="rounded-full p-2 text-gray-400 hover:bg-pink-50 hover:text-pink-500 dark:hover:bg-plum-900/30 cursor-pointer"
                            aria-label="Delete check-in"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2 text-xs">
                          <span className="rounded-full bg-pink-100/80 px-2.5 py-1 text-pink-600 dark:bg-pink-900/20 dark:text-pink-200">
                            {language === 'hi' ? moodMeta?.labelHi : moodMeta?.label}
                          </span>
                          <span className="rounded-full bg-lavender-100/80 px-2.5 py-1 text-plum-600 dark:bg-plum-900/30 dark:text-plum-200">
                            {language === 'hi' ? 'Energy' : 'Energy'} {entry.energy}/5
                          </span>
                          <span className="rounded-full bg-peach-100/80 px-2.5 py-1 text-orange-500 dark:bg-orange-900/20 dark:text-orange-200">
                            {language === 'hi' ? 'Closeness' : 'Closeness'} {entry.closeness}/5
                          </span>
                        </div>
                        {entry.note && (
                          <p className="mt-3 text-xs text-gray-600 dark:text-gray-300">
                            "{entry.note}"
                          </p>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="rounded-2xl border border-dashed border-pink-200 p-4 text-sm text-gray-500 dark:border-plum-700 dark:text-gray-400">
                    {language === 'hi'
                      ? 'No check-ins yet. Aaj ka mood save karo aur tracker ko useful banao.'
                      : "No check-ins yet. Save today's mood and make the tracker actually useful."}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
