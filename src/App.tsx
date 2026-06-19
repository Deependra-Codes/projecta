import { useEffect, useRef, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Disc3, Pause, Play, Volume2 } from 'lucide-react';
import { useProgress } from './store/useProgress';
import { getCrushName, useCouple } from './store/useCouple';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Setup from './pages/Setup';
import Quiz from './pages/Quiz';
import Results from './pages/Results';
import Lessons from './pages/Lessons';
import LessonDetail from './pages/LessonDetail';
import Challenges from './pages/Challenges';
import Games from './pages/Games';
import ReplyHelper from './pages/ReplyHelper';
import PhraseLibrary from './pages/PhraseLibrary';
import DateMode from './pages/DateMode';
import Dashboard from './pages/Dashboard';
import ComfortSettings from './pages/ComfortSettings';
import FlirtDetector from './pages/FlirtDetector';
import FeelingsTracker from './pages/FeelingsTracker';

const soundtrackOptions = [
  {
    id: 'sapphire',
    title: 'Sapphire',
    subtitle: 'Main entry soundtrack',
    src: new URL('../song/sapphire-x-bollywood-desi-mashup--sush--yohan-best-of-20s-mix-4k.mp3', import.meta.url).href,
  },
  {
    id: 'silsila',
    title: 'Silsila',
    subtitle: 'Alt playback option',
    src: new URL('../song/silsila--amitabh-bachchan-rekha--kishore-kumar-lata-mangeshkar-shiv-hari.mp3', import.meta.url).href,
  },
] as const;

type SoundtrackId = (typeof soundtrackOptions)[number]['id'];

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/setup" element={<Setup />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/results" element={<Results />} />
        <Route path="/lessons" element={<Lessons />} />
        <Route path="/lessons/:lessonId" element={<LessonDetail />} />
        <Route path="/challenges" element={<Challenges />} />
        <Route path="/games" element={<Games />} />
        <Route path="/reply-helper" element={<ReplyHelper />} />
        <Route path="/phrase-library" element={<PhraseLibrary />} />
        <Route path="/date-mode" element={<DateMode />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/comfort-settings" element={<ComfortSettings />} />
        <Route path="/flirt-detector" element={<FlirtDetector />} />
        <Route path="/feelings" element={<FeelingsTracker />} />
      </Routes>
    </AnimatePresence>
  );
}

function EntryGate({
  activeTrackId,
  audioNotice,
  hasEntered,
  isPlaying,
  onEnter,
  onTogglePlayback,
  onTrackChange,
}: {
  activeTrackId: SoundtrackId;
  audioNotice: string;
  hasEntered: boolean;
  isPlaying: boolean;
  onEnter: () => void;
  onTogglePlayback: () => void;
  onTrackChange: (trackId: SoundtrackId) => void;
}) {
  const activeTrack = soundtrackOptions.find((track) => track.id === activeTrackId) ?? soundtrackOptions[0];

  if (!hasEntered) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(248,187,208,0.92),_rgba(255,248,251,1)_35%,_rgba(247,236,255,1)_68%,_rgba(255,246,237,1)_100%)]"
      >
        <div className="mx-auto flex min-h-screen max-w-6xl items-center px-5 py-14">
          <div className="w-full max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/78 px-4 py-2 text-sm font-medium text-pink-600 shadow-sm"
            >
              <Disc3 className="h-4 w-4" />
              Click enter first. Then soundtrack start hoga.
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="max-w-4xl font-heading text-5xl font-bold leading-[0.94] tracking-tight text-[#34134b] md:text-7xl"
            >
              Enter with <span className="gradient-text">Sapphire</span>.
              <br />
              Phir website shuru karo.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#654b79] md:text-lg"
            >
              Default track Sapphire hai. Enter click karte hi wahi chalega. Agar dusra gaana chahiye, neeche se Silsila choose kar lo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 }}
              className="mt-10 rounded-[32px] border border-pink-200/70 bg-white/72 p-5 shadow-[0_20px_60px_rgba(236,72,153,0.12)] backdrop-blur"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {soundtrackOptions.map((track) => {
                  const selected = track.id === activeTrackId;

                  return (
                    <button
                      key={track.id}
                      onClick={() => onTrackChange(track.id)}
                      className={`rounded-3xl border px-5 py-4 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-pink-400 bg-gradient-to-r from-pink-50 to-lavender-50 text-[#34134b]'
                          : 'border-pink-100 bg-white/70 text-[#5e476f] hover:bg-pink-50/60'
                      }`}
                    >
                      <span className="block font-heading text-lg font-bold">{track.title}</span>
                      <span className="mt-1 block text-sm text-inherit/80">{track.subtitle}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button onClick={onEnter} className="btn-primary text-base">
                  <Play className="h-5 w-5 fill-white" />
                  Enter with {activeTrack.title}
                </button>
                <p className="text-sm text-[#755d88]">
                  Main default: Sapphire. Backup option: Silsila.
                </p>
              </div>

              {audioNotice && (
                <p className="mt-3 text-sm text-pink-600">{audioNotice}</p>
              )}
            </motion.div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 z-[90] w-[calc(100vw-2rem)] max-w-sm rounded-[28px] border border-pink-200 bg-white/90 p-4 text-[#34134b] shadow-[0_18px_60px_rgba(236,72,153,0.18)] backdrop-blur"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-pink-400">Now playing</p>
          <p className="mt-1 font-heading text-lg font-bold">{activeTrack.title}</p>
          <p className="text-sm text-[#755d88]">{activeTrack.subtitle}</p>
        </div>
        <button
          onClick={onTogglePlayback}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-plum-500 text-white transition-transform hover:scale-[1.03] cursor-pointer"
          aria-label={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
        >
          {isPlaying ? <Pause className="h-5 w-5 fill-white" /> : <Play className="h-5 w-5 fill-white" />}
        </button>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-[#755d88]">
        <Volume2 className="h-4 w-4 text-pink-400" />
        Switch tracks anytime without leaving the page.
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {soundtrackOptions.map((track) => {
          const selected = track.id === activeTrackId;

          return (
            <button
              key={track.id}
              onClick={() => onTrackChange(track.id)}
              className={`rounded-2xl border px-3 py-3 text-left text-sm transition-all cursor-pointer ${
                selected
                  ? 'border-pink-400 bg-pink-50 text-[#34134b]'
                  : 'border-pink-100 bg-white/70 text-[#6d567f] hover:bg-pink-50/60'
              }`}
            >
              <span className="block font-semibold">{track.title}</span>
              <span className="mt-1 block text-xs text-inherit/80">{track.subtitle}</span>
            </button>
          );
        })}
      </div>

      {audioNotice && (
        <p className="mt-3 text-xs text-pink-600">{audioNotice}</p>
      )}
    </motion.div>
  );
}

export default function App() {
  const { updateStreak } = useProgress();
  const { partner2Name } = useCouple();
  const crushName = getCrushName(partner2Name);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState<SoundtrackId>('sapphire');
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioNotice, setAudioNotice] = useState('');

  const activeTrack = soundtrackOptions.find((track) => track.id === activeTrackId) ?? soundtrackOptions[0];

  const playActiveTrack = () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.volume = 0.42;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setAudioNotice('');
      })
      .catch(() => {
        setIsPlaying(false);
        setAudioNotice('Browser ne audio roka hai. Ek baar play dabao.');
      });
  };

  const pauseActiveTrack = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  const handleEnter = () => {
    setHasEntered(true);
    setTimeout(() => {
      playActiveTrack();
    }, 0);
  };

  const handleTrackChange = (trackId: SoundtrackId) => {
    setActiveTrackId(trackId);
  };

  const togglePlayback = () => {
    if (isPlaying) {
      pauseActiveTrack();
      return;
    }

    playActiveTrack();
  };

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    updateStreak();
  }, [updateStreak]);

  useEffect(() => {
    document.title = `Flirt Audit - ${crushName} Said You Cannot Flirt`;
  }, [crushName]);

  useEffect(() => {
    if (hasEntered && isPlaying) {
      playActiveTrack();
    }
  }, [activeTrackId, hasEntered]);

  return (
    <>
      <audio
        ref={audioRef}
        src={activeTrack.src}
        loop
        preload="auto"
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      {!hasEntered ? (
        <EntryGate
          activeTrackId={activeTrackId}
          audioNotice={audioNotice}
          hasEntered={hasEntered}
          isPlaying={isPlaying}
          onEnter={handleEnter}
          onTogglePlayback={togglePlayback}
          onTrackChange={handleTrackChange}
        />
      ) : (
        <Router>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <ScrollToTop />
            <main className="flex-1">
              <AnimatedRoutes />
            </main>
            <Footer />
            <EntryGate
              activeTrackId={activeTrackId}
              audioNotice={audioNotice}
              hasEntered={hasEntered}
              isPlaying={isPlaying}
              onEnter={handleEnter}
              onTogglePlayback={togglePlayback}
              onTrackChange={handleTrackChange}
            />
          </div>
        </Router>
      )}
    </>
  );
}
