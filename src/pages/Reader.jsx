import { useParams, useNavigate } from 'react-router-dom';
import { useBooksStore } from '../store/booksStore';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { useState, useEffect } from 'react';

export default function Reader() {
  const { id } = useParams();
  const navigate = useNavigate();
  const getById = useBooksStore(s => s.getById);
  const freeBooks = useBooksStore(s => s.freeBooks);
  const { user } = useAuthStore();
  const { isPurchased } = useCartStore();
  const [currentPage, setCurrentPage] = useState(0);
  const [fontSize, setFontSize] = useState(16);
  const [darkMode] = useState(true);

  const book = getById(id) || freeBooks.find(b => b.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  if (!book) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div className="icon">📚</div>
            <h3>Kitob topilmadi</h3>
            <button onClick={() => navigate('/')} style={styles.backBtn}>← Orqaga</button>
          </div>
        </div>
      </div>
    );
  }

  const canRead = book.isFree || isPurchased(book.id) || book.openLibraryKey;

  if (!canRead) {
    return (
      <div className="page">
        <div className="container">
          <div style={styles.locked}>
            <span style={{ fontSize: 64 }}>🔒</span>
            <h2 style={{ marginTop: 16, marginBottom: 8 }}>Bu kitob pullik</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
              O'qish uchun avval kitobni xarid qiling
            </p>
            <button style={styles.backBtn} onClick={() => navigate(`/book/${book.id}`)}>
              Kitobni ko'rish →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (book.openLibraryKey && (!book.samplePages || book.samplePages.length === 0)) {
    return (
      <div className="page">
        <div className="container">
          <button onClick={() => navigate(-1)} style={styles.navBack}>← Orqaga</button>
          <div style={styles.readerHeader}>
            <div>
              <h1 style={styles.bookTitle}>{book.title}</h1>
              <p style={styles.bookAuthor}>{book.author}</p>
            </div>
          </div>

          <div style={styles.externalReader}>
            <div style={{ textAlign: 'center', padding: '48px 20px' }}>
              <span style={{ fontSize: 80 }}>📖</span>
              <h2 style={{ margin: '16px 0 8px', fontSize: 24 }}>Open Library'da o'qish</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 32, lineHeight: 1.7, maxWidth: 500, margin: '8px auto 32px' }}>
                Bu kitob Open Library Internet Archive orqali mavjud. To'liq kitobni o'qish uchun quyidagi tugmani bosing.
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  href={`https://openlibrary.org${book.openLibraryKey}`}
                  target="_blank"
                  rel="noreferrer"
                  style={styles.readOnlineBtn}
                >
                  📖 Open Library'da o'qish
                </a>
                <a
                  href={`https://archive.org/search?query=${encodeURIComponent(book.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  style={styles.archiveBtn}
                >
                  🏛️ Internet Archive
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const pages = book.samplePages || [];
  const totalPages = pages.length;

  return (
    <div style={{ minHeight: '100vh', background: darkMode ? '#0A0A0A' : '#F5F0E8' }}>
      {/* Top bar */}
      <div style={styles.topBar}>
        <button onClick={() => navigate(-1)} style={styles.navBack2}>← Chiqish</button>
        <div style={styles.bookInfo}>
          <span style={styles.bookTitleSmall}>{book.title}</span>
          <span style={styles.pageInfo}>{currentPage + 1} / {totalPages} namuna sahifa</span>
        </div>
        <div style={styles.controls}>
          <button style={styles.fontBtn} onClick={() => setFontSize(f => Math.max(12, f - 2))}>A-</button>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)', minWidth: 30, textAlign: 'center' }}>{fontSize}</span>
          <button style={styles.fontBtn} onClick={() => setFontSize(f => Math.min(24, f + 2))}>A+</button>
        </div>
      </div>

      {/* Content */}
      <div style={styles.readerBody}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={styles.pageMeta}>
            <span style={styles.chapterLabel}>📄 {currentPage + 1}-namuna sahifa</span>
            <span style={styles.freeBadge}>Bepul namuna</span>
          </div>

          <div style={{
            background: darkMode ? '#141414' : '#FFFDF5',
            border: `1px solid ${darkMode ? '#2A2A2A' : '#E0D8C8'}`,
            borderRadius: 12,
            padding: '40px 48px',
            minHeight: 500,
          }}>
            <pre style={{
              fontSize,
              lineHeight: 1.9,
              color: darkMode ? '#D0D0D0' : '#2A2A2A',
              whiteSpace: 'pre-wrap',
              fontFamily: '"Georgia", "Times New Roman", serif',
              margin: 0,
            }}>
              {pages[currentPage]}
            </pre>
          </div>

          {/* Navigation */}
          <div style={styles.pageNav}>
            <button
              style={{ ...styles.pageNavBtn, opacity: currentPage === 0 ? 0.3 : 1 }}
              onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
              disabled={currentPage === 0}
            >
              ← Oldingi
            </button>

            <div style={styles.pageDots}>
              {pages.map((_, i) => (
                <button
                  key={i}
                  style={{
                    width: i === currentPage ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    background: i === currentPage ? 'var(--yellow)' : 'var(--border)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    padding: 0,
                  }}
                  onClick={() => setCurrentPage(i)}
                />
              ))}
            </div>

            <button
              style={{ ...styles.pageNavBtn, opacity: currentPage === totalPages - 1 ? 0.3 : 1 }}
              onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage === totalPages - 1}
            >
              Keyingi →
            </button>
          </div>

          {currentPage === totalPages - 1 && (
            <div style={styles.endCard}>
              <h3 style={{ fontSize: 18, marginBottom: 8, color: 'var(--yellow)' }}>
                📚 Namuna sahifalar tugadi
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: 14 }}>
                {book.isFree
                  ? 'Bu kitobning barcha sahifalarini Open Library\'da bepul o\'qishingiz mumkin.'
                  : 'Kitobni xarid qilib, barcha sahifalarni o\'qing.'}
              </p>
              {book.isFree && book.openLibraryKey && (
                <a href={`https://openlibrary.org${book.openLibraryKey}`} target="_blank" rel="noreferrer" style={styles.readFullBtn}>
                  📖 To'liq kitobni o'qish
                </a>
              )}
              {!book.isFree && (
                <button style={styles.buyBtn} onClick={() => navigate(`/book/${book.id}`)}>
                  🛒 Kitobni xarid qilish
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  topBar: {
    position: 'sticky',
    top: 0,
    background: 'rgba(13,13,13,0.95)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid var(--border)',
    padding: '12px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: 20,
    zIndex: 50,
  },
  navBack: {
    background: 'none',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 8,
    padding: '8px 16px',
    cursor: 'pointer',
    fontSize: 13,
    marginBottom: 24,
  },
  navBack2: {
    background: 'none',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 8,
    padding: '7px 14px',
    cursor: 'pointer',
    fontSize: 13,
    flexShrink: 0,
  },
  bookInfo: { flex: 1, display: 'flex', flexDirection: 'column', gap: 2 },
  bookTitleSmall: { fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  pageInfo: { fontSize: 12, color: 'var(--text-secondary)' },
  controls: { display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 },
  fontBtn: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    borderRadius: 6,
    padding: '4px 10px',
    cursor: 'pointer',
    fontWeight: 700,
    fontSize: 13,
  },
  readerBody: { padding: '32px 24px 80px' },
  pageMeta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  chapterLabel: { fontSize: 14, color: 'var(--text-secondary)', fontWeight: 600 },
  freeBadge: { fontSize: 11, background: 'rgba(34,197,94,0.15)', color: '#22C55E', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 20, padding: '3px 10px', fontWeight: 600 },
  pageNav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 24, gap: 16 },
  pageNavBtn: {
    padding: '10px 20px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 14,
  },
  pageDots: { display: 'flex', gap: 6, alignItems: 'center' },
  endCard: {
    marginTop: 32,
    background: 'var(--bg-card)',
    border: '1px solid var(--border-yellow)',
    borderRadius: 12,
    padding: 28,
    textAlign: 'center',
  },
  readFullBtn: {
    display: 'inline-block',
    padding: '11px 24px',
    background: '#22C55E',
    color: '#fff',
    borderRadius: 10,
    fontWeight: 700,
    textDecoration: 'none',
    fontSize: 14,
  },
  buyBtn: {
    padding: '11px 24px',
    background: 'var(--yellow)',
    color: '#000',
    border: 'none',
    borderRadius: 10,
    fontWeight: 700,
    cursor: 'pointer',
    fontSize: 14,
  },
  locked: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '80px 20px',
    textAlign: 'center',
  },
  backBtn: {
    padding: '11px 24px',
    background: 'var(--yellow)',
    color: '#000',
    border: 'none',
    borderRadius: 10,
    fontWeight: 700,
    cursor: 'pointer',
    fontSize: 14,
  },
  readerHeader: { marginBottom: 24 },
  bookTitle: { fontSize: 24, fontWeight: 800, marginBottom: 4 },
  bookAuthor: { color: 'var(--text-secondary)', fontSize: 15 },
  externalReader: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  readOnlineBtn: {
    padding: '12px 24px',
    background: '#22C55E',
    color: '#fff',
    borderRadius: 10,
    fontWeight: 700,
    textDecoration: 'none',
    fontSize: 14,
  },
  archiveBtn: {
    padding: '12px 24px',
    background: 'var(--bg-hover)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    fontWeight: 600,
    textDecoration: 'none',
    fontSize: 14,
  },
};
