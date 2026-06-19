import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Shield, ArrowRight } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { getCrushName, getSelfName, useCouple } from '../store/useCouple';
import { useSettings } from '../store/useSettings';

const stages = [
  { value: 'just-talking', label: 'Just started talking', labelHi: 'Abhi baat shuru hui hai' },
  { value: 'dating', label: 'Dating', labelHi: 'Dating' },
  { value: 'long-term', label: 'Long-term relationship', labelHi: 'Long-term relationship' },
  { value: 'long-distance', label: 'Long-distance relationship', labelHi: 'Long-distance relationship' },
  { value: 'married-awkward', label: 'Married but still awkward', labelHi: 'Married lekin abhi bhi awkward' },
];

const comfortLevels = [
  { value: 'very-shy', label: 'Very shy', labelHi: 'Bahut shy', emoji: '🙈' },
  { value: 'playful', label: 'Playful', labelHi: 'Playful', emoji: '😜' },
  { value: 'comfortable', label: 'Comfortable', labelHi: 'Comfortable', emoji: '😊' },
  { value: 'bold', label: 'Bold but respectful', labelHi: 'Bold lekin respectful', emoji: '😏' },
];

const pronounOptions = ['he/him', 'she/her', 'they/them'];

export default function Setup() {
  const navigate = useNavigate();
  const { language } = useSettings();
  const couple = useCouple();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const youName = getSelfName(couple.partner1Name);
  const crushName = getCrushName(couple.partner2Name);

  const validateAndNext = () => {
    const newErrors: Record<string, string> = {};

    if (step === 0) {
      if (!couple.partner1Name.trim()) {
        newErrors.partner1Name = 'Name is required';
      }
      if (!couple.partner2Name.trim()) {
        newErrors.partner2Name = 'Name is required';
      }
    }

    if (step === 1 && !couple.relationshipStage) {
      newErrors.stage = 'Please select one';
    }

    if (step === 2 && !couple.comfortLevel) {
      newErrors.comfort = 'Please select one';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      if (step === 2) {
        couple.completeSetup();
        navigate('/quiz');
      } else {
        setStep(step + 1);
      }
    }
  };

  return (
    <PageWrapper>
      <div className="mx-auto max-w-lg">
        <div className="mb-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mb-4 inline-flex rounded-full bg-gradient-to-br from-pink-400 to-plum-500 p-4 text-white"
          >
            <Heart className="h-8 w-8" />
          </motion.div>
          <h1 className="mb-2 font-heading text-3xl font-bold">Case Setup</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {language === 'hi'
              ? 'Case file set karo. Kisne roast kiya aur kiski flirting ko emergency support chahiye?'
              : 'Set up the case file. Who did the roasting, and whose flirting needs emergency support?'}
          </p>
        </div>

        <div className="mb-8 flex gap-2">
          {[0, 1, 2].map((s) => (
            <div key={s} className="h-2 flex-1 overflow-hidden rounded-full bg-pink-100 dark:bg-plum-900/30">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: step >= s ? '100%' : '0%' }}
                className="h-full rounded-full bg-gradient-to-r from-pink-500 to-plum-500"
              />
            </div>
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="card p-6"
        >
          {step === 0 && (
            <div className="space-y-5">
              <h2 className="font-heading text-xl font-bold">
                {language === 'hi' ? 'Case Mein Kaun Kaun Hai?' : 'Who Is In This Mess?'}
              </h2>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  {language === 'hi' ? 'Tumhara Naam' : 'Your Name'}
                </label>
                <input
                  type="text"
                  value={couple.partner1Name}
                  onChange={(event) => couple.setPartner1Name(event.target.value)}
                  placeholder="e.g. Deependra"
                  className="input-field"
                />
                {errors.partner1Name && <p className="mt-1 text-xs text-red-500">{errors.partner1Name}</p>}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Your Pronouns</label>
                <div className="flex flex-wrap gap-2">
                  {pronounOptions.map((pronoun) => (
                    <button
                      key={pronoun}
                      onClick={() => couple.setPartner1Pronouns(pronoun)}
                      className={`rounded-xl px-3 py-2 text-sm font-medium transition-all cursor-pointer ${
                        couple.partner1Pronouns === pronoun
                          ? 'bg-gradient-to-r from-pink-500 to-plum-500 text-white'
                          : 'bg-pink-50 hover:bg-pink-100 dark:bg-plum-900/30'
                      }`}
                    >
                      {pronoun}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  {language === 'hi' ? 'Uska Naam' : 'Her Name'}
                </label>
                <input
                  type="text"
                  value={couple.partner2Name}
                  onChange={(event) => couple.setPartner2Name(event.target.value)}
                  placeholder="e.g. Priya"
                  className="input-field"
                />
                {errors.partner2Name && <p className="mt-1 text-xs text-red-500">{errors.partner2Name}</p>}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  {language === 'hi' ? 'Uske Pronouns' : 'Her Pronouns'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {pronounOptions.map((pronoun) => (
                    <button
                      key={pronoun}
                      onClick={() => couple.setPartner2Pronouns(pronoun)}
                      className={`rounded-xl px-3 py-2 text-sm font-medium transition-all cursor-pointer ${
                        couple.partner2Pronouns === pronoun
                          ? 'bg-gradient-to-r from-pink-500 to-plum-500 text-white'
                          : 'bg-pink-50 hover:bg-pink-100 dark:bg-plum-900/30'
                      }`}
                    >
                      {pronoun}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Case Name (optional)</label>
                <input
                  type="text"
                  value={couple.nickname}
                  onChange={(event) => couple.setNickname(event.target.value)}
                  placeholder="e.g. DeePri, The Chaos Duo"
                  className="input-field"
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold">Situation Status</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {language === 'hi' ? 'Abhi scene kya chal raha hai?' : 'What exactly is the situation right now?'}
              </p>
              {stages.map((stage) => (
                <button
                  key={stage.value}
                  onClick={() => couple.setRelationshipStage(stage.value)}
                  className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                    couple.relationshipStage === stage.value
                      ? 'bg-gradient-to-r from-pink-500 to-plum-500 text-white'
                      : 'bg-pink-50 hover:bg-pink-100 dark:bg-plum-900/30 dark:hover:bg-plum-800/30'
                  }`}
                >
                  {language === 'hi' ? stage.labelHi : stage.label}
                </button>
              ))}
              {errors.stage && <p className="text-xs text-red-500">{errors.stage}</p>}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold">Current Confidence</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {language === 'hi' ? 'Flirting ke maamle mein kitne stable ho?' : 'How stable are you when flirting enters the chat?'}
              </p>
              {comfortLevels.map((level) => (
                <button
                  key={level.value}
                  onClick={() => couple.setComfortLevel(level.value)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                    couple.comfortLevel === level.value
                      ? 'bg-gradient-to-r from-pink-500 to-plum-500 text-white'
                      : 'bg-pink-50 hover:bg-pink-100 dark:bg-plum-900/30 dark:hover:bg-plum-800/30'
                  }`}
                >
                  <span className="text-xl">{level.emoji}</span>
                  {language === 'hi' ? level.labelHi : level.label}
                </button>
              ))}
              {errors.comfort && <p className="text-xs text-red-500">{errors.comfort}</p>}
            </div>
          )}

          <div className="mt-6 flex justify-between gap-3">
            {step > 0 && (
              <button onClick={() => setStep(step - 1)} className="btn-secondary px-4 py-2 text-sm">
                ← Back
              </button>
            )}
            <button onClick={validateAndNext} className="btn-primary ml-auto px-4 py-2 text-sm">
              {step === 2 ? (language === 'hi' ? 'Chalo Shuru Karein!' : "Let's Go!") : 'Next'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="card mt-5 bg-gradient-to-r from-pink-50/80 to-lavender-50/80 p-5 dark:from-plum-900/25 dark:to-pink-900/15"
        >
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-gray-400">Mission preview</p>
          <p className="mb-2 font-heading text-lg font-bold">
            {language === 'hi'
              ? `${youName === 'You' ? 'Tum' : youName}, mission simple hai.`
              : `${youName}, the mission is simple.`}
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-200">
            {language === 'hi'
              ? `${crushName} ko hasaao ya impress karo bina food, sleep, ya Instagram reels ko poori personality banaye.`
              : `Make ${crushName} laugh or get impressed without relying on food, sleep, or Instagram reels as the whole personality.`}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-gray-400"
        >
          <Shield className="h-4 w-4" />
          {language === 'hi'
            ? 'Tumhare answers tumhare device pe rehte hain. Hum flirting sikha rahe hain, evidence nahi collect kar rahe.'
            : 'Your answers stay on your device. We are teaching flirting, not collecting evidence.'}
        </motion.div>
      </div>
    </PageWrapper>
  );
}
