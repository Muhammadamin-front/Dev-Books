import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');
  const { register, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (password !== confirm) {
      setLocalError('Parollar mos kelmaydi');
      return;
    }
    if (password.length < 6) {
      setLocalError('Parol kamida 6 ta belgi bo\'lishi kerak');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const res = register(name, email, password);
    setLoading(false);
    if (res.success) navigate('/');
  };

  const displayError = localError || error;

  return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <div style={styles.logo}>📚 Dev<span style={{ color: 'var(--yellow)' }}>Books</span></div>
        <h1 style={styles.title}>Hisob yaratish</h1>
        <p style={styles.sub}>Minglab IT kitoblariga kirish imkoniga ega bo'ling</p>

        <div style={styles.benefits}>
          {['📖 Bepul kitoblarni o\'qish', '🛒 Kitob xarid qilish', '⭐ Kitoblarni baholash'].map(b => (
            <div key={b} style={styles.benefit}>{b}</div>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Ism</label>
            <div style={styles.inputWrap}>
              <span style={styles.icon}>👤</span>
              <input
                type="text"
                value={name}
                onChange={e => { setName(e.target.value); clearError(); setLocalError(''); }}
                placeholder="Ismingiz"
                required
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <div style={styles.inputWrap}>
              <span style={styles.icon}>📧</span>
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); clearError(); setLocalError(''); }}
                placeholder="email@example.com"
                required
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Parol</label>
            <div style={styles.inputWrap}>
              <span style={styles.icon}>🔒</span>
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => { setPassword(e.target.value); setLocalError(''); }}
                placeholder="Kamida 6 ta belgi"
                required
                style={{ ...styles.input, paddingRight: 44 }}
              />
              <button type="button" style={styles.eyeBtn} onClick={() => setShowPass(!showPass)}>
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Parolni tasdiqlang</label>
            <div style={styles.inputWrap}>
              <span style={styles.icon}>🔒</span>
              <input
                type="password"
                value={confirm}
                onChange={e => { setConfirm(e.target.value); setLocalError(''); }}
                placeholder="Parolni qayta kiriting"
                required
                style={{ ...styles.input, borderColor: confirm && confirm !== password ? '#EF4444' : 'var(--border)' }}
              />
            </div>
          </div>

          {displayError && (
            <div style={styles.error}>⚠️ {displayError}</div>
          )}

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? <span className="spinner" style={{ display: 'inline-block' }} /> : 'Ro\'yxatdan o\'tish'}
          </button>
        </form>

        <p style={styles.linkText}>
          Hisobingiz bormi?{' '}
          <Link to="/login" style={{ color: 'var(--yellow)', fontWeight: 700 }}>
            Kirish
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
    maxWidth: 440,
    textAlign: 'center',
    boxShadow: 'var(--shadow)',
  },
  logo: { fontSize: 26, fontWeight: 900, marginBottom: 16, color: '#fff' },
  title: { fontSize: 26, fontWeight: 800, marginBottom: 6 },
  sub: { fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 },
  benefits: { display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 },
  benefit: {
    background: 'var(--yellow-bg)',
    border: '1px solid var(--border-yellow)',
    borderRadius: 20,
    padding: '4px 12px',
    fontSize: 12,
    color: 'var(--yellow)',
    fontWeight: 600,
  },
  form: { textAlign: 'left' },
  field: { marginBottom: 16 },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 },
  inputWrap: { position: 'relative', display: 'flex', alignItems: 'center' },
  icon: { position: 'absolute', left: 12, fontSize: 15, pointerEvents: 'none' },
  input: {
    width: '100%',
    padding: '11px 14px 11px 38px',
    background: 'var(--bg-input)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    color: 'var(--text-primary)',
    fontSize: 14,
    outline: 'none',
  },
  eyeBtn: { position: 'absolute', right: 10, background: 'none', border: 'none', fontSize: 16, cursor: 'pointer' },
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
  },
  linkText: { fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 },
  homeLink: { fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none' },
};
