import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useState } from 'react';

export default function Cart() {
  const navigate = useNavigate();
  const { items, removeFromCart, checkout, getTotal } = useCartStore();
  const { user } = useAuthStore();
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  if (!user) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div className="icon">🔒</div>
            <h3>Kirish talab etiladi</h3>
            <p>Savatni ko'rish uchun tizimga kiring</p>
            <button style={styles.primaryBtn} onClick={() => navigate('/login')}>Kirish →</button>
          </div>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div style={{ fontSize: 80, marginBottom: 16 }}>🎉</div>
            <h3 style={{ fontSize: 26, marginBottom: 8 }}>Xarid muvaffaqiyatli!</h3>
            <p style={{ marginBottom: 24, color: 'var(--text-secondary)' }}>
              Kitoblar "Xarid qilinganlar" bo'limiga qo'shildi. Endi o'qishingiz mumkin!
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button style={styles.primaryBtn} onClick={() => navigate('/')}>Katalogga qaytish</button>
              <button style={styles.secondaryBtn} onClick={() => navigate('/')}>📖 O'qishni boshlash</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div className="icon">🛒</div>
            <h3>Savatcha bo'sh</h3>
            <p>Hali birorta kitob tanlamadingiz</p>
            <button style={styles.primaryBtn} onClick={() => navigate('/')}>Kitoblarni ko'rish →</button>
          </div>
        </div>
      </div>
    );
  }

  const handleCheckout = async () => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 1500));
    checkout();
    setProcessing(false);
    setDone(true);
  };

  const total = getTotal();

  return (
    <div className="page">
      <div className="container">
        <div style={styles.header}>
          <h1 style={styles.title}>🛒 Savatcha</h1>
          <span style={styles.count}>{items.length} ta kitob</span>
        </div>

        <div style={styles.layout}>
          <div style={styles.itemsList}>
            {items.map(book => (
              <CartItem
                key={book.id}
                book={book}
                onRemove={() => removeFromCart(book.id)}
                onView={() => navigate(`/book/${book.id}`)}
              />
            ))}
          </div>

          <div style={styles.summary}>
            <h2 style={styles.summaryTitle}>Buyurtma xulosasi</h2>

            <div style={styles.summaryRows}>
              <div style={styles.summaryRow}>
                <span>Kitoblar ({items.length} ta)</span>
                <span>{total.toLocaleString()} so'm</span>
              </div>
              <div style={styles.summaryRow}>
                <span style={{ color: '#22C55E' }}>Chegirma</span>
                <span style={{ color: '#22C55E' }}>- 0 so'm</span>
              </div>
            </div>

            <div style={styles.totalRow}>
              <span style={styles.totalLabel}>Jami</span>
              <span style={styles.totalPrice}>{total.toLocaleString()} so'm</span>
            </div>

            <button style={styles.checkoutBtn} onClick={handleCheckout} disabled={processing}>
              {processing ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <span className="spinner" style={{ width: 18, height: 18, borderColor: 'rgba(0,0,0,0.2)', borderTopColor: '#000' }} />
                  Jarayonda...
                </span>
              ) : (
                `✓ Xarid qilish — ${total.toLocaleString()} so'm`
              )}
            </button>

            <div style={styles.guarantees}>
              <div style={styles.guarantee}>🔒 Xavfsiz to'lov</div>
              <div style={styles.guarantee}>📖 Darhol o'qish imkoni</div>
              <div style={styles.guarantee}>♾️ Cheksiz kirish</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartItem({ book, onRemove, onView }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div style={styles.item}>
      <div style={styles.itemCover} onClick={onView}>
        {imgError ? (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-hover)' }}>
            <span>📚</span>
          </div>
        ) : (
          <img src={book.cover} alt={book.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={() => setImgError(true)} />
        )}
      </div>
      <div style={styles.itemInfo}>
        <h3 style={styles.itemTitle} onClick={onView}>{book.title}</h3>
        <p style={styles.itemAuthor}>{book.author}</p>
        <div style={styles.itemMeta}>
          <span className={`badge badge-${book.language}`} style={{ fontSize: 10 }}>
            {book.language === 'ru' ? '🇷🇺 Rus' : '🇺🇿 O\'zbek'}
          </span>
          {book.pages && <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{book.pages} bet</span>}
        </div>
      </div>
      <div style={styles.itemRight}>
        <span style={styles.itemPrice}>{Number(book.price).toLocaleString()} so'm</span>
        <button style={styles.removeBtn} onClick={onRemove}>🗑️ O'chirish</button>
      </div>
    </div>
  );
}

const styles = {
  header: { display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 },
  title: { fontSize: 28, fontWeight: 800 },
  count: {
    background: 'var(--yellow-bg)',
    color: 'var(--yellow)',
    border: '1px solid var(--border-yellow)',
    borderRadius: 20,
    padding: '4px 14px',
    fontSize: 14,
    fontWeight: 700,
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 340px',
    gap: 32,
    alignItems: 'start',
  },
  itemsList: { display: 'flex', flexDirection: 'column', gap: 14 },
  item: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: 16,
    display: 'flex',
    gap: 16,
    alignItems: 'flex-start',
  },
  itemCover: {
    width: 72,
    height: 96,
    borderRadius: 8,
    overflow: 'hidden',
    flexShrink: 0,
    cursor: 'pointer',
    background: 'var(--bg-hover)',
  },
  itemInfo: { flex: 1, minWidth: 0 },
  itemTitle: {
    fontSize: 16,
    fontWeight: 700,
    marginBottom: 6,
    cursor: 'pointer',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  itemAuthor: { fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 },
  itemMeta: { display: 'flex', gap: 8, alignItems: 'center' },
  itemRight: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, flexShrink: 0 },
  itemPrice: { fontSize: 18, fontWeight: 800, color: 'var(--yellow)' },
  removeBtn: {
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.3)',
    color: '#EF4444',
    borderRadius: 8,
    padding: '6px 12px',
    fontSize: 12,
    cursor: 'pointer',
    fontWeight: 600,
  },
  summary: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: 24,
    position: 'sticky',
    top: 80,
  },
  summaryTitle: { fontSize: 18, fontWeight: 700, marginBottom: 20 },
  summaryRows: { display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: 14,
    color: 'var(--text-secondary)',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 0',
    borderTop: '1px solid var(--border)',
    borderBottom: '1px solid var(--border)',
    marginBottom: 20,
  },
  totalLabel: { fontSize: 17, fontWeight: 700 },
  totalPrice: { fontSize: 22, fontWeight: 900, color: 'var(--yellow)' },
  checkoutBtn: {
    width: '100%',
    padding: '14px',
    background: 'var(--yellow)',
    color: '#000',
    border: 'none',
    borderRadius: 10,
    fontWeight: 800,
    fontSize: 15,
    cursor: 'pointer',
    marginBottom: 16,
  },
  guarantees: { display: 'flex', flexDirection: 'column', gap: 8 },
  guarantee: { fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 },
  primaryBtn: {
    padding: '12px 28px',
    background: 'var(--yellow)',
    color: '#000',
    border: 'none',
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 15,
    cursor: 'pointer',
    marginTop: 16,
  },
  secondaryBtn: {
    padding: '12px 28px',
    background: 'transparent',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    fontWeight: 600,
    fontSize: 15,
    cursor: 'pointer',
    marginTop: 16,
  },
};
