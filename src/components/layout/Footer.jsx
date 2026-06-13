import { Link, useNavigate } from 'react-router-dom';
import { useBooksStore } from '../../store/booksStore';

const footerCategories = [
  { id: 'javascript', label: 'JavaScript' },
  { id: 'python', label: 'Python' },
  { id: 'web', label: 'Web' },
  { id: 'algorithms', label: 'Algoritmlar' },
  { id: 'devops', label: 'DevOps' },
  { id: 'database', label: 'Ma\'lumotlar bazasi' },
  { id: 'aiml', label: 'AI / ML' },
  { id: 'mobile', label: 'Mobile' },
];

export default function Footer() {
  const setCategory = useBooksStore(s => s.setCategory);
  const navigate = useNavigate();

  const handleCategory = (id) => {
    setCategory(id);
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={styles.footer}>
      <div className="container">
        <div style={styles.grid}>
          <div>
            <div style={styles.logo}>
              📚 Dev<span style={{ color: 'var(--yellow)' }}>Books</span>
            </div>
            <p style={styles.desc}>
              IT sohasidagi eng yaxshi rus va o'zbek tilidagi kitoblar platformasi.
            </p>
            <a
              href="https://t.me/+y87U1Hf3OoxmNGY1"
              target="_blank"
              rel="noreferrer"
              style={styles.tgLink}
            >
              ✈️ Telegram kanalimiz
            </a>
          </div>

          <div>
            <div style={styles.colTitle}>Sahifalar</div>
            <div style={styles.links}>
              <Link to="/" style={styles.link}>🏠 Bosh sahifa</Link>
              <Link to="/free" style={styles.link}>📖 Bepul kitoblar</Link>
              <Link to="/cart" style={styles.link}>🛒 Savatcha</Link>
              <Link to="/login" style={styles.link}>🔑 Kirish</Link>
              <Link to="/register" style={styles.link}>📝 Ro'yxatdan o'tish</Link>
            </div>
          </div>

          <div>
            <div style={styles.colTitle}>Kategoriyalar</div>
            <div style={styles.links}>
              {footerCategories.map(cat => (
                <button
                  key={cat.id}
                  style={styles.catBtn}
                  onClick={() => handleCategory(cat.id)}
                >
                  → {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={styles.colTitle}>Aloqa</div>
            <div style={styles.links}>
              <span style={styles.link}>📧 info@devbooks.uz</span>
              <span style={styles.link}>📱 +998 90 123-45-67</span>
              <span style={styles.link}>📍 Toshkent, O'zbekiston</span>
            </div>
          </div>
        </div>

        <div style={styles.bottom}>
          <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>
            © 2025 DevBooks. Barcha huquqlar himoyalangan.
          </span>
          <span style={{ color: 'var(--yellow)', fontSize: 13 }}>
            IT ta'limi — kelajak kaliti 🔑
          </span>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: 'var(--bg-secondary)',
    borderTop: '1px solid var(--border)',
    padding: '48px 0 24px',
    marginTop: 'auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 40,
    marginBottom: 40,
  },
  logo: {
    fontSize: 22,
    fontWeight: 800,
    color: '#fff',
    marginBottom: 10,
  },
  desc: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    lineHeight: 1.7,
    marginBottom: 12,
  },
  tgLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 13,
    color: '#0088CC',
    fontWeight: 600,
    textDecoration: 'none',
  },
  colTitle: {
    color: 'var(--yellow)',
    fontWeight: 700,
    fontSize: 13,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  links: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  link: {
    color: 'var(--text-secondary)',
    fontSize: 13,
    textDecoration: 'none',
  },
  catBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    fontSize: 13,
    cursor: 'pointer',
    textAlign: 'left',
    padding: 0,
    fontFamily: 'inherit',
    transition: 'color 0.15s',
  },
  bottom: {
    borderTop: '1px solid var(--border)',
    paddingTop: 20,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
};
