import { categories } from '../../data/books';
import { useBooksStore } from '../../store/booksStore';

export default function CategoryFilter() {
  const { selectedCategory, setCategory, selectedLanguage, setLanguage } = useBooksStore();

  return (
    <div style={styles.wrap}>
      <div style={styles.cats}>
        {categories.map(cat => (
          <button
            key={cat.id}
            style={{
              ...styles.btn,
              ...(selectedCategory === cat.id ? styles.btnActive : {}),
            }}
            onClick={() => setCategory(cat.id)}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>
      <div style={styles.langs}>
        {[
          { id: 'all', label: '🌍 Barchasi' },
          { id: 'ru', label: '🇷🇺 Rus' },
          { id: 'uz', label: '🇺🇿 O\'zbek' },
          { id: 'en', label: '🇬🇧 English' },
        ].map(lang => (
          <button
            key={lang.id}
            style={{
              ...styles.langBtn,
              ...(selectedLanguage === lang.id ? styles.langBtnActive : {}),
            }}
            onClick={() => setLanguage(lang.id)}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    flexWrap: 'wrap',
    marginBottom: 28,
  },
  cats: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
  },
  btn: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '7px 14px',
    borderRadius: 20,
    border: '1px solid var(--border)',
    background: 'var(--bg-card)',
    color: 'var(--text-secondary)',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.15s',
    whiteSpace: 'nowrap',
  },
  btnActive: {
    background: 'var(--yellow)',
    color: '#000',
    border: '1px solid var(--yellow)',
    fontWeight: 700,
  },
  langs: {
    display: 'flex',
    gap: 6,
  },
  langBtn: {
    padding: '7px 12px',
    borderRadius: 20,
    border: '1px solid var(--border)',
    background: 'var(--bg-card)',
    color: 'var(--text-secondary)',
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.15s',
    whiteSpace: 'nowrap',
  },
  langBtnActive: {
    background: 'var(--border-yellow)',
    color: 'var(--yellow)',
    border: '1px solid var(--border-yellow)',
  },
};
