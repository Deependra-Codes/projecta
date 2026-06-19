import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Copy, Check, Heart } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useSettings } from '../store/useSettings';
import { phrases, phraseCategories } from '../data/phrases';

export default function PhraseLibrary() {
  const { language } = useSettings();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const filtered = useMemo(() => {
    let result = phrases;
    if (activeCategory === 'Favorites') {
      result = result.filter((p) => favorites.includes(p.id));
    } else if (activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => p.text.toLowerCase().includes(q) || p.textHi.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q)));
    }
    return result;
  }, [activeCategory, searchQuery, favorites]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((f) => f.includes(id) ? f.filter((x) => x !== id) : [...f, id]);
  };

  return (
    <PageWrapper>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-5xl mb-4">📚</motion.div>
          <h1 className="font-heading text-3xl font-bold mb-2">
            {language === 'hi' ? 'Phrase Library' : 'Flirting Phrase Library'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {language === 'hi' ? 'Har mood ke liye perfect lines. Copy karo, personalise karo, bhejo.' : 'Perfect lines for every mood. Copy, personalise, send.'}
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'hi' ? 'Search karo...' : 'Search phrases...'}
            className="input-field pl-10"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['All', 'Favorites', ...phraseCategories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`tab-button ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat === 'Favorites' ? '❤️ ' : ''}{cat}
            </button>
          ))}
        </div>

        {/* Phrases */}
        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p className="text-4xl mb-2">🔍</p>
              <p className="text-sm">{language === 'hi' ? 'Kuch nahi mila' : 'No phrases found'}</p>
            </div>
          )}
          {filtered.map((phrase, i) => (
            <motion.div
              key={phrase.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.5) }}
              className="card p-4 flex items-start gap-3 group"
            >
              <div className="flex-1">
                <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                  "{language === 'hi' ? phrase.textHi : phrase.text}"
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-pink-50 dark:bg-pink-900/15 text-pink-500 font-medium">
                    {phrase.category}
                  </span>
                  {phrase.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="text-xs text-gray-400">#{tag}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                <button
                  onClick={() => toggleFavorite(phrase.id)}
                  className="p-2 rounded-lg hover:bg-pink-50 dark:hover:bg-pink-900/20 transition-colors cursor-pointer"
                  aria-label="Favorite"
                >
                  <Heart className={`w-4 h-4 ${favorites.includes(phrase.id) ? 'fill-pink-500 text-pink-500' : 'text-gray-300'}`} />
                </button>
                <button
                  onClick={() => handleCopy(language === 'hi' ? phrase.textHi : phrase.text, phrase.id)}
                  className="p-2 rounded-lg hover:bg-pink-50 dark:hover:bg-pink-900/20 transition-colors cursor-pointer"
                  aria-label="Copy"
                >
                  {copiedId === phrase.id ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-gray-300" />}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
