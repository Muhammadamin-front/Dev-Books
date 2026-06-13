import { useBooksStore } from '../store/booksStore';
import BookCard from '../components/ui/BookCard';
import CategoryFilter from '../components/ui/CategoryFilter';
import { Link } from 'react-router-dom';
import { useMemo } from 'react';

export default function Home() {
  // To'g'ridan-to'g'ri state ga subscribe — filter o'zgarganda re-render bo'ladi
  const allBooks        = useBooksStore(s => s.books);
  const searchQuery     = useBooksStore(s => s.searchQuery);
  const selectedCategory = useBooksStore(s => s.selectedCategory);
  const selectedLanguage = useBooksStore(s => s.selectedLanguage);

  const books = useMemo(() => {
    return allBooks.filter(book => {
      const q = searchQuery.toLowerCase();
      const matchSearch = !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q);
      const matchCat  = selectedCategory === 'all' || book.category === selectedCategory;
      const matchLang = selectedLanguage === 'all' || book.language === selectedLanguage;
      return matchSearch && matchCat && matchLang;
    });
  }, [allBooks, searchQuery, selectedCategory, selectedLanguage]);

  const freeCount = allBooks.filter(b => b.isFree).length;
  const paidCount = allBooks.filter(b => !b.isFree).length;
  const langCount = new Set(allBooks.map(b => b.language)).size;

  const isFiltering = selectedCategory !== 'all' || selectedLanguage !== 'all' || searchQuery;

  return (
    <div className="page">
      <div className="container">

        {/* Hero — faqat filter yo'q bo'lganda */}
        {!isFiltering && (
          <div style={styles.hero}>
            <div style={styles.heroContent}>
              <div style={styles.heroBadge}>🚀 IT ta'lim platformasi</div>
              <h1 style={styles.heroTitle}>
                <span style={{ color: 'var(--yellow)' }}>Dev</span>Books —<br />
                IT kitoblari dunyosi
              </h1>
              <p style={styles.heroDesc}>
                Rus, O'zbek va Ingliz tilidagi eng yaxshi IT kitoblarini o'qing, xarid qiling yoki bepul kitoblardan bahramand bo'ling.
              </p>
              <div style={styles.heroActions}>
                <Link to="/free" style={styles.heroBtnPrimary}>📖 Bepul kitoblar</Link>
                <a href="#books" style={styles.heroBtnSecondary}>Katalogni ko'rish →</a>
              </div>
            </div>
            <div style={styles.heroStats}>
              <StatCard icon="📚" value={allBooks.length} label="Jami kitoblar" />
              <StatCard icon="🆓" value={freeCount}       label="Bepul"         />
              <StatCard icon="💡" value={paidCount}       label="Premium"       />
              <StatCard icon="🌐" value={langCount}       label="Til"           />
            </div>
          </div>
        )}

        {/* Katalog */}
        <div id="books">
          <CategoryFilter />

          {/* Aktiv filtrlar */}
          {isFiltering && (
            <ActiveFilters
              category={selectedCategory}
              language={selectedLanguage}
              query={searchQuery}
              count={books.length}
            />
          )}

          {books.length === 0 ? (
            <div className="empty-state">
              <div className="icon">🔍</div>
              <h3>Hech narsa topilmadi</h3>
              <p>Kategoriyani o'zgartiring yoki filtrlarni tozalang</p>
            </div>
          ) : (
            <>
              <div style={styles.sectionHeader}>
                <h2 className="section-title">
                  {searchQuery ? 'Qidiruv natijalari' : 'Barcha kitoblar'}
                </h2>
                <span style={styles.count}>{books.length} ta kitob</span>
              </div>
              <div className="books-grid fade-in">
                {books.map(book => <BookCard key={book.id} book={book} />)}
              </div>
            </>
          )}
        </div>

        {/* Promo */}
        {!isFiltering && (
          <div style={styles.promo}>
            <div>
              <h3 style={styles.promoTitle}>📖 Bepul IT kitoblar</h3>
              <p style={styles.promoDesc}>
                Open Library kutubxonasidan minglab bepul IT kitoblarni saytda turib o'qing
              </p>
            </div>
            <Link to="/free" style={styles.promoBtn}>Bepul kitoblarni ko'rish →</Link>
          </div>
        )}
      </div>
    </div>
  );
}

function ActiveFilters({ category, language, query, count }) {
  const setCategory = useBooksStore(s => s.setCategory);
  const setLanguage = useBooksStore(s => s.setLanguage);
  const setSearch   = useBooksStore(s => s.setSearch);

  const langLabel = { ru: '🇷🇺 Rus', uz: '🇺🇿 O\'zbek', en: '🇬🇧 English' };

  return (
    <div style={styles.activeFilters}>
      <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
        Filtr natijalari: <strong style={{ color: 'var(--text-primary)' }}>{count} ta kitob</strong>
      </span>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        {query && (
          <Chip label={`🔍 "${query}"`} onRemove={() => setSearch('')} />
        )}
        {category !== 'all' && (
          <Chip label={`📂 ${category.toUpperCase()}`} onRemove={() => setCategory('all')} />
        )}
        {language !== 'all' && (
          <Chip label={langLabel[language] || language} onRemove={() => setLanguage('all')} />
        )}
        <button
          style={styles.clearAll}
          onClick={() => { setCategory('all'); setLanguage('all'); setSearch(''); }}
        >
          Barchasini tozalash ✕
        </button>
      </div>
    </div>
  );
}

function Chip({ label, onRemove }) {
  return (
    <span style={styles.chip}>
      {label}
      <button style={styles.chipRemove} onClick={onRemove}>✕</button>
    </span>
  );
}

function StatCard({ icon, value, label }) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px', textAlign: 'center', minWidth: 100 }}>
      <div style={{ fontSize: 28, marginBottom: 4 }}>{icon}</div>
      <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--yellow)' }}>{value}</div>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{label}</div>
    </div>
  );
}

const styles = {
  hero: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    gap: 40, padding: '48px 0 60px', flexWrap: 'wrap',
  },
  heroContent: { maxWidth: 520 },
  heroBadge: {
    display: 'inline-block', background: 'var(--yellow-bg)', color: 'var(--yellow)',
    border: '1px solid var(--border-yellow)', borderRadius: 20, padding: '4px 14px',
    fontSize: 13, fontWeight: 600, marginBottom: 16,
  },
  heroTitle: { fontSize: 44, fontWeight: 900, lineHeight: 1.15, marginBottom: 16 },
  heroDesc:  { fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 28 },
  heroActions: { display: 'flex', gap: 12, flexWrap: 'wrap' },
  heroBtnPrimary: {
    padding: '12px 24px', background: 'var(--yellow)', color: '#000',
    borderRadius: 10, fontWeight: 700, fontSize: 15, textDecoration: 'none',
  },
  heroBtnSecondary: {
    padding: '12px 24px', background: 'transparent', color: 'var(--text-primary)',
    borderRadius: 10, fontWeight: 600, fontSize: 15, textDecoration: 'none',
    border: '1px solid var(--border)',
  },
  heroStats: { display: 'flex', gap: 12, flexWrap: 'wrap' },
  sectionHeader: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20,
  },
  count: {
    fontSize: 13, color: 'var(--text-muted)', background: 'var(--bg-card)',
    padding: '4px 12px', borderRadius: 20, border: '1px solid var(--border)',
  },
  activeFilters: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    gap: 12, marginBottom: 20, flexWrap: 'wrap',
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: 10, padding: '10px 16px',
  },
  chip: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    background: 'var(--yellow-bg)', color: 'var(--yellow)',
    border: '1px solid var(--border-yellow)', borderRadius: 20,
    padding: '4px 10px', fontSize: 12, fontWeight: 600,
  },
  chipRemove: {
    background: 'none', border: 'none', color: 'var(--yellow)',
    cursor: 'pointer', fontSize: 11, padding: 0, lineHeight: 1,
  },
  clearAll: {
    background: 'none', border: '1px solid var(--border)',
    color: 'var(--text-muted)', borderRadius: 20, padding: '4px 12px',
    fontSize: 12, cursor: 'pointer',
  },
  promo: {
    marginTop: 60,
    background: 'linear-gradient(135deg, #1A1800 0%, #2A2200 50%, #1A1500 100%)',
    border: '1px solid var(--border-yellow)', borderRadius: 16, padding: '32px 36px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    gap: 20, flexWrap: 'wrap',
  },
  promoTitle: { fontSize: 22, fontWeight: 800, color: 'var(--yellow)', marginBottom: 6 },
  promoDesc:  { fontSize: 14, color: 'var(--text-secondary)' },
  promoBtn: {
    padding: '12px 24px', background: 'var(--yellow)', color: '#000',
    borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none', flexShrink: 0,
  },
};
