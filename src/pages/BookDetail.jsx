import { useParams, useNavigate } from 'react-router-dom';
import { useBooksStore } from '../store/booksStore';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useState } from 'react';

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const getById = useBooksStore(s => s.getById);
  const freeBooks = useBooksStore(s => s.freeBooks);
  const { addToCart, isInCart, isPurchased } = useCartStore();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('about');
  const [activePage, setActivePage] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [added, setAdded] = useState(false);

  const book = getById(id) || freeBooks.find(b => b.id === id);

  if (!book) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div className="icon">📚</div>
            <h3>Kitob topilmadi</h3>
            <button onClick={() => navigate('/')} style={styles.backBtn}>← Bosh sahifaga</button>
          </div>
        </div>
      </div>
    );
  }

  const inCart = isInCart(book.id);
  const purchased = isPurchased(book.id);
  const stars = Array.from({ length: 5 }, (_, i) =>
    i < Math.round(Number(book.rating)) ? '★' : '☆'
  ).join('');

  const handleAction = () => {
    if (book.isFree || purchased) {
      navigate(`/reader/${book.id}`);
      return;
    }
    if (!user) {
      navigate('/login');
      return;
    }
    if (inCart) {
      navigate('/cart');
      return;
    }
    const ok = addToCart(book);
    if (ok) {
      setAdded(true);
      setTimeout(() => setAdded(false), 3000);
    }
  };

  const actionLabel = () => {
    if (book.isFree || purchased) return '📖 Hozir o\'qish';
    if (inCart || added) return added ? '✓ Savatga qo\'shildi!' : '🛒 Savatga o\'tish';
    return '🛒 Savatga qo\'shish';
  };

  const actionColor = book.isFree || purchased ? '#22C55E' :
    (inCart || added) ? 'var(--bg-hover)' : 'var(--yellow)';
  const actionTextColor = book.isFree || purchased ? '#fff' :
    (inCart || added) ? 'var(--yellow)' : '#000';

  return (
    <div className="page fade-in">
      <div className="container">
        <button onClick={() => navigate(-1)} style={styles.back}>← Orqaga</button>

        <div style={styles.layout}>
          {/* Left: Cover + actions */}
          <div style={styles.left}>
            <div style={styles.coverWrap}>
              {imgError ? (
                <div style={styles.noCover}><span style={{ fontSize: 60 }}>📚</span></div>
              ) : (
                <img src={book.cover} alt={book.title} style={styles.cover} onError={() => setImgError(true)} />
              )}
            </div>

            <div style={styles.badges}>
              <span className={`badge badge-${book.isFree ? 'free' : 'paid'}`}>
                {book.isFree ? 'Bepul' : `${Number(book.price).toLocaleString()} so'm`}
              </span>
              <span className={`badge badge-${book.language}`}>
                {book.language === 'ru' ? '🇷🇺 Rus' : book.language === 'uz' ? '🇺🇿 O\'zbek' : '🌐 English'}
              </span>
            </div>

            <button
              style={{ ...styles.actionBtn, background: actionColor, color: actionTextColor, border: (inCart || added) && !book.isFree && !purchased ? '1px solid var(--yellow)' : 'none' }}
              onClick={handleAction}
            >
              {actionLabel()}
            </button>

            {!book.isFree && !purchased && !inCart && !added && (
              <button style={styles.wishBtn} onClick={() => navigate('/cart')}>
                ♡ Wishlist
              </button>
            )}

            <a
              href="https://t.me/+y87U1Hf3OoxmNGY1"
              target="_blank"
              rel="noreferrer"
              style={styles.downloadBtn}
            >
              <span style={{ fontSize: 16 }}>⬇️</span>
              <span>PDF yuklab olish</span>
              <span style={styles.tgIcon}>✈️</span>
            </a>

            <div style={styles.metaBox}>
              {book.pages && <MetaRow label="Sahifalar" value={`${book.pages} bet`} />}
              {book.year && <MetaRow label="Nashr yili" value={book.year} />}
              {book.publisher && <MetaRow label="Nashriyot" value={book.publisher} />}
              <MetaRow label="Til" value={book.language === 'ru' ? 'Ruscha' : book.language === 'uz' ? 'O\'zbekcha' : 'English'} />
            </div>
          </div>

          {/* Right: Info */}
          <div style={styles.right}>
            <h1 style={styles.title}>{book.title}</h1>
            <p style={styles.author}>✍️ {book.author}</p>

            <div style={styles.ratingRow}>
              <span style={styles.stars}>{stars}</span>
              <span style={styles.ratingNum}>{Number(book.rating).toFixed(1)}</span>
              {book.totalRatings && (
                <span style={styles.ratingCount}>({book.totalRatings} ta baho)</span>
              )}
            </div>

            {/* Tabs */}
            <div style={styles.tabs}>
              {['about', 'sample', 'details'].map(tab => (
                <button
                  key={tab}
                  style={{ ...styles.tab, ...(activeTab === tab ? styles.tabActive : {}) }}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === 'about' ? 'Tavsif' : tab === 'sample' ? 'Namuna sahifalar' : 'Tafsilotlar'}
                </button>
              ))}
            </div>

            {activeTab === 'about' && (
              <div style={styles.tabContent}>
                <p style={styles.description}>{book.description}</p>
              </div>
            )}

            {activeTab === 'sample' && (
              <div style={styles.tabContent}>
                {book.samplePages && book.samplePages.length > 0 ? (
                  <>
                    <div style={styles.pageNav}>
                      {book.samplePages.map((_, i) => (
                        <button
                          key={i}
                          style={{ ...styles.pageBtn, ...(activePage === i ? styles.pageBtnActive : {}) }}
                          onClick={() => setActivePage(i)}
                        >
                          {i + 1}-sahifa
                        </button>
                      ))}
                    </div>
                    <div style={styles.samplePage}>
                      <pre style={styles.sampleText}>{book.samplePages[activePage]}</pre>
                    </div>
                    <p style={styles.sampleNote}>
                      * Bu kitobning bepul namuna sahifalari. To'liq o'qish uchun {book.isFree ? 'bepul o\'qish tugmasini bosing.' : 'xarid qiling.'}
                    </p>
                  </>
                ) : (
                  <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>📄</div>
                    <p>Bu kitob uchun namuna sahifalar mavjud emas.</p>
                    {book.isFree && book.openLibraryKey && (
                      <a
                        href={`https://openlibrary.org${book.openLibraryKey}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: 'var(--yellow)', marginTop: 12, display: 'inline-block' }}
                      >
                        Open Library da o'qish →
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'details' && (
              <div style={styles.tabContent}>
                <div style={styles.detailGrid}>
                  {book.pages && <DetailItem icon="📄" label="Sahifalar soni" value={`${book.pages} bet`} />}
                  {book.year && <DetailItem icon="📅" label="Nashr yili" value={book.year} />}
                  {book.publisher && <DetailItem icon="🏢" label="Nashriyot" value={book.publisher} />}
                  <DetailItem icon="🌐" label="Til" value={book.language === 'ru' ? 'Rus tili' : book.language === 'uz' ? 'O\'zbek tili' : 'Ingliz tili'} />
                  <DetailItem icon="📂" label="Kategoriya" value={book.category?.toUpperCase()} />
                  <DetailItem icon="⭐" label="Reyting" value={`${book.rating}/5`} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MetaRow({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{value}</span>
    </div>
  );
}

function DetailItem({ icon, label, value }) {
  return (
    <div style={{ background: 'var(--bg-hover)', borderRadius: 8, padding: 14 }}>
      <div style={{ fontSize: 20, marginBottom: 4 }}>{icon}</div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2, textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</div>
      <div style={{ fontWeight: 700, fontSize: 14 }}>{value}</div>
    </div>
  );
}

const styles = {
  back: {
    background: 'none',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 8,
    padding: '8px 16px',
    cursor: 'pointer',
    fontSize: 13,
    marginBottom: 28,
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '280px 1fr',
    gap: 48,
    alignItems: 'start',
  },
  left: { position: 'sticky', top: 80 },
  coverWrap: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    boxShadow: '0 8px 40px rgba(0,0,0,0.6)',
    aspectRatio: '2/3',
  },
  cover: { width: '100%', height: '100%', objectFit: 'cover' },
  noCover: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-hover)',
  },
  badges: { display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' },
  actionBtn: {
    width: '100%',
    padding: '13px',
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 15,
    cursor: 'pointer',
    marginBottom: 10,
    border: 'none',
  },
  wishBtn: {
    width: '100%',
    padding: '10px',
    borderRadius: 10,
    fontWeight: 600,
    fontSize: 14,
    cursor: 'pointer',
    background: 'transparent',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    marginBottom: 16,
  },
  downloadBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    padding: '11px',
    borderRadius: 10,
    background: 'linear-gradient(135deg, #0088CC 0%, #005fa3 100%)',
    color: '#fff',
    fontWeight: 700,
    fontSize: 14,
    textDecoration: 'none',
    marginBottom: 16,
    border: 'none',
    cursor: 'pointer',
  },
  tgIcon: { marginLeft: 'auto', fontSize: 15 },
  metaBox: { borderTop: '1px solid var(--border)', paddingTop: 16 },
  right: {},
  title: { fontSize: 30, fontWeight: 900, lineHeight: 1.2, marginBottom: 10, color: 'var(--text-primary)' },
  author: { fontSize: 16, color: 'var(--text-secondary)', marginBottom: 14 },
  ratingRow: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 },
  stars: { color: 'var(--yellow)', fontSize: 18, letterSpacing: -1 },
  ratingNum: { fontSize: 22, fontWeight: 800, color: 'var(--yellow)' },
  ratingCount: { fontSize: 13, color: 'var(--text-muted)' },
  tabs: { display: 'flex', gap: 4, marginBottom: 24, borderBottom: '1px solid var(--border)', paddingBottom: 0 },
  tab: {
    padding: '10px 20px',
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    borderBottom: '2px solid transparent',
    marginBottom: -1,
  },
  tabActive: {
    color: 'var(--yellow)',
    borderBottomColor: 'var(--yellow)',
    fontWeight: 700,
  },
  tabContent: { animation: 'fadeIn 0.3s ease' },
  description: { fontSize: 15, lineHeight: 1.8, color: 'var(--text-secondary)' },
  pageNav: { display: 'flex', gap: 8, marginBottom: 16 },
  pageBtn: {
    padding: '7px 14px',
    borderRadius: 8,
    border: '1px solid var(--border)',
    background: 'var(--bg-card)',
    color: 'var(--text-secondary)',
    fontSize: 13,
    cursor: 'pointer',
  },
  pageBtnActive: {
    background: 'var(--yellow)',
    color: '#000',
    border: '1px solid var(--yellow)',
    fontWeight: 700,
  },
  samplePage: {
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    padding: 24,
    marginBottom: 12,
    maxHeight: 400,
    overflow: 'auto',
  },
  sampleText: {
    fontSize: 14,
    lineHeight: 1.9,
    color: 'var(--text-secondary)',
    whiteSpace: 'pre-wrap',
    fontFamily: 'inherit',
    margin: 0,
  },
  sampleNote: {
    fontSize: 12,
    color: 'var(--text-muted)',
    fontStyle: 'italic',
  },
  detailGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: 12,
  },
  backBtn: {
    padding: '10px 20px',
    background: 'var(--yellow)',
    color: '#000',
    border: 'none',
    borderRadius: 8,
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: 16,
  },
};
