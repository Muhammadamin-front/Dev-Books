import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { useState } from 'react';

export default function BookCard({ book }) {
  const navigate = useNavigate();
  const { addToCart, isInCart, isPurchased } = useCartStore();
  const [imgError, setImgError] = useState(false);
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const inCart = isInCart(book.id);
  const purchased = isPurchased(book.id);

  const handleCart = (e) => {
    e.stopPropagation();
    if (book.isFree || purchased) {
      navigate(`/reader/${book.id}`);
      return;
    }
    if (inCart) {
      navigate('/cart');
      return;
    }
    const ok = addToCart(book);
    if (ok) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const stars = Array.from({ length: 5 }, (_, i) =>
    i < Math.round(Number(book.rating)) ? '★' : '☆'
  ).join('');

  const btnLabel = () => {
    if (book.isFree || purchased) return '📖 O\'qish';
    if (inCart) return '🛒 Savatda';
    if (added) return '✓ Qo\'shildi!';
    return '🛒 Savatga';
  };

  const btnBg = book.isFree || purchased
    ? '#22C55E'
    : (inCart || added) ? 'var(--bg-hover)' : 'var(--yellow)';
  const btnColor = book.isFree || purchased
    ? '#fff'
    : (inCart || added) ? 'var(--yellow)' : '#000';

  const priceLabel = book.isFree
    ? 'Bepul'
    : book.price === 0
      ? 'Bepul'
      : `${Number(book.price).toLocaleString()} so'm`;

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: `1px solid ${hovered ? 'var(--border-yellow)' : 'var(--border)'}`,
        overflow: 'hidden',
        cursor: 'pointer',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? 'var(--shadow-yellow)' : 'none',
        transition: 'transform 0.2s, border-color 0.2s, box-shadow 0.2s',
      }}
      onClick={() => navigate(`/book/${book.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ position: 'relative', aspectRatio: '2/3', overflow: 'hidden', background: 'var(--bg-secondary)' }}>
        {imgError ? (
          <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-hover)' }}>
            <span style={{ fontSize: 40 }}>📚</span>
          </div>
        ) : (
          <img
            src={book.cover}
            alt={book.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: hovered ? 'scale(1.05)' : 'none', transition: 'transform 0.3s' }}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        )}

        <div style={{ position: 'absolute', top: 8, left: 8 }}>
          <span className={`badge badge-${book.isFree || book.price === 0 ? 'free' : 'paid'}`}>
            {priceLabel}
          </span>
        </div>

        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.65)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: 10,
          gap: 6,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.2s',
        }}>
          <a
            href="https://t.me/+y87U1Hf3OoxmNGY1"
            target="_blank"
            rel="noreferrer"
            style={{
              width: '100%',
              padding: '7px 12px',
              borderRadius: 8,
              border: 'none',
              fontWeight: 700,
              fontSize: 12,
              cursor: 'pointer',
              background: '#0088CC',
              color: '#fff',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
            }}
            onClick={e => e.stopPropagation()}
          >
            ⬇️ PDF yuklab olish
          </a>
          <button
            style={{
              width: '100%',
              padding: '9px 12px',
              borderRadius: 8,
              border: inCart && !book.isFree && !purchased ? '1px solid var(--yellow)' : 'none',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
              background: btnBg,
              color: btnColor,
            }}
            onClick={handleCart}
          >
            {btnLabel()}
          </button>
        </div>
      </div>

      <div style={{ padding: 12 }}>
        <div style={{ marginBottom: 6 }}>
          <span className={`badge badge-${book.language}`}>
            {book.language === 'ru' ? '🇷🇺 Rus' : book.language === 'uz' ? '🇺🇿 O\'zbek' : '🌐 Eng'}
          </span>
        </div>
        <h3 style={{
          fontSize: 14,
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: 4,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          lineHeight: 1.4,
          minHeight: 40,
        }}>
          {book.title}
        </h3>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {book.author}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ color: 'var(--yellow)', fontSize: 12, letterSpacing: -1 }}>{stars}</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--yellow)' }}>{Number(book.rating).toFixed(1)}</span>
          {book.totalRatings && (
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>({book.totalRatings})</span>
          )}
        </div>
      </div>
    </div>
  );
}
