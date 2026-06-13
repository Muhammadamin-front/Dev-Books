import { useEffect } from 'react';
import { useBooksStore } from '../store/booksStore';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function FreeBooks() {
  const { freeBooks, loadingFree, fetchFreeBooks, books } = useBooksStore();
  const navigate = useNavigate();
  const [imgErrors, setImgErrors] = useState({});

  useEffect(() => {
    if (freeBooks.length === 0) fetchFreeBooks();
  }, []);

  const localFree = books.filter(b => b.isFree);
  const allFree = [...localFree, ...freeBooks];

  return (
    <div className="page">
      <div className="container">
        <div style={styles.hero}>
          <h1 style={styles.title}>
            📖 Bepul <span style={{ color: 'var(--yellow)' }}>IT Kitoblar</span>
          </h1>
          <p style={styles.sub}>
            Open Library orqali minglab IT kitoblarini bepul o'qing. Internet arxivida mavjud kitoblar saytda to'g'ridan-to'g'ri o'qiladi.
          </p>
          <div style={styles.stats}>
            <span style={styles.stat}>📚 {allFree.length}+ kitob</span>
            <span style={styles.stat}>🆓 100% bepul</span>
            <span style={styles.stat}>🌍 Har qanday qurilmada</span>
          </div>
        </div>

        {loadingFree && (
          <div style={styles.loading}>
            <div className="spinner" style={{ width: 40, height: 40, borderWidth: 3 }} />
            <p style={{ color: 'var(--text-secondary)', marginTop: 12 }}>Open Library dan kitoblar yuklanmoqda...</p>
          </div>
        )}

        {allFree.length > 0 && (
          <>
            <h2 className="section-title">Barcha bepul kitoblar</h2>
            <div className="books-grid fade-in">
              {allFree.map(book => (
                <FreeBookCard
                  key={book.id}
                  book={book}
                  onRead={() => navigate(`/reader/${book.id}`)}
                  onDetails={() => navigate(`/book/${book.id}`)}
                  imgError={imgErrors[book.id]}
                  onImgError={() => setImgErrors(prev => ({ ...prev, [book.id]: true }))}
                />
              ))}
            </div>
          </>
        )}

        {!loadingFree && allFree.length === 0 && (
          <div className="empty-state">
            <div className="icon">🌐</div>
            <h3>Kitoblar yuklanmadi</h3>
            <p>Internet aloqangizni tekshiring va qayta urinib ko'ring</p>
            <button style={styles.retryBtn} onClick={fetchFreeBooks}>Qayta yuklash</button>
          </div>
        )}
      </div>
    </div>
  );
}

function FreeBookCard({ book, onRead, onDetails, imgError, onImgError }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: `1px solid ${hovered ? 'rgba(34,197,94,0.4)' : 'var(--border)'}`,
        overflow: 'hidden',
        cursor: 'pointer',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? '0 4px 20px rgba(34,197,94,0.15)' : 'none',
        transition: 'all 0.2s',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ position: 'relative', aspectRatio: '2/3', overflow: 'hidden', background: 'var(--bg-secondary)' }}>
        {imgError ? (
          <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-hover)', gap: 8 }}>
            <span style={{ fontSize: 40 }}>📚</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Open Library</span>
          </div>
        ) : (
          <img
            src={book.cover}
            alt={book.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: hovered ? 'scale(1.05)' : 'none', transition: 'transform 0.3s' }}
            onError={onImgError}
            loading="lazy"
          />
        )}

        <div style={{ position: 'absolute', top: 8, left: 8 }}>
          <span className="badge badge-free">Bepul</span>
        </div>

        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,0,0,0.7)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
          opacity: hovered ? 1 : 0, transition: 'opacity 0.2s', padding: 12,
        }}>
          <button
            style={{ width: '100%', padding: '9px', borderRadius: 8, border: 'none', background: '#22C55E', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
            onClick={(e) => { e.stopPropagation(); onRead(); }}
          >
            📖 O'qish
          </button>
          <button
            style={{ width: '100%', padding: '9px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.1)', color: '#fff', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}
            onClick={(e) => { e.stopPropagation(); onDetails(); }}
          >
            ℹ️ Batafsil
          </button>
        </div>
      </div>

      <div style={{ padding: 12 }} onClick={onDetails}>
        <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.4, minHeight: 36 }}>
          {book.title}
        </h3>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 6 }}>
          {book.author}
        </p>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ color: '#22C55E', fontSize: 11, fontWeight: 700 }}>✓ Bepul</span>
          {book.pages && <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>· {book.pages} bet</span>}
        </div>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    textAlign: 'center',
    padding: '40px 0 48px',
  },
  title: { fontSize: 36, fontWeight: 900, marginBottom: 12 },
  sub: { fontSize: 16, color: 'var(--text-secondary)', maxWidth: 560, margin: '0 auto 24px', lineHeight: 1.7 },
  stats: { display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' },
  stat: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 20,
    padding: '6px 16px',
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  loading: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '60px 0',
  },
  retryBtn: {
    marginTop: 16,
    padding: '10px 20px',
    background: 'var(--yellow)',
    color: '#000',
    border: 'none',
    borderRadius: 8,
    fontWeight: 700,
    cursor: 'pointer',
  },
};
