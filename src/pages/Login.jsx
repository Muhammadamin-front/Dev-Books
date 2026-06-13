import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    const res = login(email, password);
    setLoading(false);
    if (res.success) navigate('/');
  };

  return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <div style={styles.logo}>📚 Dev<span style={{ color: 'var(--yellow)' }}>Books</span></div>
        <h1 style={styles.title}>Xush kelibsiz!</h1>
        <p style={styles.sub}>Hisobingizga kiring</p>

        <div style={styles.adminHint}>
          <span style={{ color: 'var(--yellow)', fontWeight: 700 }}>Admin:</span>
          {' '}admin@devbooks.uz / Admin123
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>📧</span>
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); clearError(); }}
                placeholder="email@example.com"
                required
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Parol</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>🔒</span>
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => { setPassword(e.target.value); clearError(); }}
                placeholder="Parolni kiriting"
                required
                style={{ ...styles.input, paddingRight: 44 }}
              />
              <button type="button" style={styles.eyeBtn} onClick={() => setShowPass(!showPass)}>
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          {error && (
            <div style={styles.error}>
              ⚠️ {error}
            </div>
          )}

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? <span className="spinner" style={{ display: 'inline-block' }} /> : 'Kirish'}
          </button>
        </form>

        <p style={styles.link}>
          Hisobingiz yo'qmi?{' '}
          <Link to="/register" style={{ color: 'var(--yellow)', fontWeight: 700 }}>
            Ro'yxatdan o'ting
          </Link>
        </p>

        <Link to="/" style={styles.homeLink}>← Bosh sahifaga qaytish</Link>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    background: 'radial-gradient(ellipse at top, #1A1500 0%, var(--bg-primary) 60%)',
  },
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    padding: '40px',
    width: '100%',
    maxWidth: 420,
    textAlign: 'center',
    boxShadow: 'var(--shadow)',
  },
  logo: {
    fontSize: 26,
    fontWeight: 900,
    marginBottom: 20,
    color: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 800,
    marginBottom: 6,
    color: 'var(--text-primary)',
  },
  sub: {
    fontSize: 14,
    color: 'var(--text-secondary)',
    marginBottom: 20,
  },
  adminHint: {
    background: 'var(--yellow-bg)',
    border: '1px solid var(--border-yellow)',
    borderRadius: 8,
    padding: '10px 14px',
    fontSize: 12,
    color: 'var(--text-secondary)',
    marginBottom: 24,
    textAlign: 'left',
  },
  form: { textAlign: 'left' },
  field: { marginBottom: 18 },
  label: {
    display: 'block',
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text-secondary)',
    marginBottom: 6,
  },
  inputWrap: { position: 'relative', display: 'flex', alignItems: 'center' },
  inputIcon: {
    position: 'absolute',
    left: 12,
    fontSize: 15,
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    padding: '11px 14px 11px 38px',
    background: 'var(--bg-input)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    color: 'var(--text-primary)',
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  eyeBtn: {
    position: 'absolute',
    right: 10,
    background: 'none',
    border: 'none',
    fontSize: 16,
    cursor: 'pointer',
  },
  error: {
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.3)',
    borderRadius: 8,
    padding: '10px 14px',
    color: '#EF4444',
    fontSize: 13,
    marginBottom: 16,
  },
  submitBtn: {
    width: '100%',
    padding: '13px',
    background: 'var(--yellow)',
    color: '#000',
    border: 'none',
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 16,
    cursor: 'pointer',
    marginBottom: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  link: {
    fontSize: 14,
    color: 'var(--text-secondary)',
    marginBottom: 16,
  },
  homeLink: {
    fontSize: 13,
    color: 'var(--text-muted)',
    textDecoration: 'none',
  },
};
