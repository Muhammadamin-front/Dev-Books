import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooksStore } from '../store/booksStore';
import { useAuthStore } from '../store/authStore';
import { categories } from '../data/books';

const emptyForm = {
  title: '', author: '', cover: '', description: '',
  category: 'javascript', language: 'ru', price: '', isFree: false,
  rating: '4.5', totalRatings: '100', pages: '', year: '', publisher: '',
  samplePage1: '', samplePage2: '', samplePage3: '',
};

export default function Admin() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { books, addBook, updateBook, deleteBook } = useBooksStore();
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchQ, setSearchQ] = useState('');

  if (!user || user.role !== 'admin') {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div className="icon">🔒</div>
            <h3>Ruxsat yo'q</h3>
            <p>Bu sahifa faqat adminlar uchun</p>
            <button onClick={() => navigate('/')} style={styles.btn}>Bosh sahifaga</button>
          </div>
        </div>
      </div>
    );
  }

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleEdit = (book) => {
    setEditing(book.id);
    setForm({
      title: book.title,
      author: book.author,
      cover: book.cover || '',
      description: book.description || '',
      category: book.category || 'javascript',
      language: book.language || 'ru',
      price: book.price?.toString() || '',
      isFree: book.isFree || false,
      rating: book.rating?.toString() || '4.5',
      totalRatings: book.totalRatings?.toString() || '100',
      pages: book.pages?.toString() || '',
      year: book.year?.toString() || '',
      publisher: book.publisher || '',
      samplePage1: book.samplePages?.[0] || '',
      samplePage2: book.samplePages?.[1] || '',
      samplePage3: book.samplePages?.[2] || '',
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const samplePages = [form.samplePage1, form.samplePage2, form.samplePage3].filter(Boolean);
    const data = {
      title: form.title,
      author: form.author,
      cover: form.cover,
      description: form.description,
      category: form.category,
      language: form.language,
      price: form.isFree ? 0 : Number(form.price),
      isFree: form.isFree,
      rating: Number(form.rating),
      totalRatings: Number(form.totalRatings),
      pages: Number(form.pages),
      year: Number(form.year),
      publisher: form.publisher,
      samplePages,
      openLibraryKey: null,
    };

    if (editing) {
      updateBook(editing, data);
      showToast('Kitob yangilandi ✓');
    } else {
      addBook(data);
      showToast('Yangi kitob qo\'shildi ✓');
    }
    setForm(emptyForm);
    setEditing(null);
    setShowForm(false);
  };

  const handleDelete = (id) => {
    deleteBook(id);
    setDeleteConfirm(null);
    showToast('Kitob o\'chirildi', 'error');
  };

  const filtered = books.filter(b =>
    !searchQ || b.title.toLowerCase().includes(searchQ.toLowerCase()) || b.author.toLowerCase().includes(searchQ.toLowerCase())
  );

  const f = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.pageTitle}>⚙️ Admin Panel</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
              Jami {books.length} ta kitob | {books.filter(b => b.isFree).length} ta bepul
            </p>
          </div>
          <button
            style={styles.addBtn}
            onClick={() => { setShowForm(!showForm); setEditing(null); setForm(emptyForm); }}
          >
            {showForm && !editing ? '✕ Yopish' : '+ Kitob qo\'shish'}
          </button>
        </div>

        {/* Toast */}
        {toast && (
          <div className={`toast toast-${toast.type === 'error' ? 'error' : 'success'}`} style={{ marginBottom: 16 }}>
            {toast.type === 'error' ? '🗑️' : '✓'} {toast.msg}
          </div>
        )}

        {/* Form */}
        {showForm && (
          <div style={styles.formCard}>
            <h2 style={styles.formTitle}>{editing ? '✏️ Kitobni tahrirlash' : '➕ Yangi kitob qo\'shish'}</h2>
            <form onSubmit={handleSubmit} style={styles.formGrid}>
              <div style={styles.formSection}>
                <h3 style={styles.sectionLabel}>Asosiy ma'lumotlar</h3>
                <FormField label="Kitob nomi *">
                  <input style={styles.input} value={form.title} onChange={e => f('title', e.target.value)} placeholder="Kitob nomi" required />
                </FormField>
                <FormField label="Muallif *">
                  <input style={styles.input} value={form.author} onChange={e => f('author', e.target.value)} placeholder="Muallif ismi" required />
                </FormField>
                <FormField label="Muqova rasmi URL">
                  <input style={styles.input} value={form.cover} onChange={e => f('cover', e.target.value)} placeholder="https://..." />
                  {form.cover && <img src={form.cover} alt="preview" style={styles.coverPreview} onError={() => {}} />}
                </FormField>
                <FormField label="Tavsif *">
                  <textarea style={{ ...styles.input, minHeight: 100, resize: 'vertical' }} value={form.description} onChange={e => f('description', e.target.value)} placeholder="Kitob haqida..." required />
                </FormField>
              </div>

              <div style={styles.formSection}>
                <h3 style={styles.sectionLabel}>Kategoriya va til</h3>
                <FormField label="Kategoriya">
                  <select style={styles.input} value={form.category} onChange={e => f('category', e.target.value)}>
                    {categories.filter(c => c.id !== 'all').map(c => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </FormField>
                <FormField label="Til">
                  <select style={styles.input} value={form.language} onChange={e => f('language', e.target.value)}>
                    <option value="ru">🇷🇺 Rus tili</option>
                    <option value="uz">🇺🇿 O'zbek tili</option>
                    <option value="en">🌐 Ingliz tili</option>
                  </select>
                </FormField>
                <FormField label="">
                  <label style={styles.checkLabel}>
                    <input type="checkbox" checked={form.isFree} onChange={e => f('isFree', e.target.checked)} style={{ accentColor: 'var(--yellow)' }} />
                    <span>Bu kitob bepul</span>
                  </label>
                </FormField>
                {!form.isFree && (
                  <FormField label="Narxi (so'm)">
                    <input type="number" style={styles.input} value={form.price} onChange={e => f('price', e.target.value)} placeholder="79000" />
                  </FormField>
                )}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <FormField label="Reyting (1-5)">
                    <input type="number" min="1" max="5" step="0.1" style={styles.input} value={form.rating} onChange={e => f('rating', e.target.value)} />
                  </FormField>
                  <FormField label="Baholashlar soni">
                    <input type="number" style={styles.input} value={form.totalRatings} onChange={e => f('totalRatings', e.target.value)} />
                  </FormField>
                  <FormField label="Sahifalar soni">
                    <input type="number" style={styles.input} value={form.pages} onChange={e => f('pages', e.target.value)} placeholder="350" />
                  </FormField>
                  <FormField label="Nashr yili">
                    <input type="number" style={styles.input} value={form.year} onChange={e => f('year', e.target.value)} placeholder="2024" />
                  </FormField>
                </div>
                <FormField label="Nashriyot">
                  <input style={styles.input} value={form.publisher} onChange={e => f('publisher', e.target.value)} placeholder="O'Reilly Media" />
                </FormField>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <h3 style={styles.sectionLabel}>Namuna sahifalar (ixtiyoriy)</h3>
                {['samplePage1', 'samplePage2', 'samplePage3'].map((key, i) => (
                  <FormField key={key} label={`${i + 1}-namuna sahifa`}>
                    <textarea
                      style={{ ...styles.input, minHeight: 80, resize: 'vertical' }}
                      value={form[key]}
                      onChange={e => f(key, e.target.value)}
                      placeholder={`${i + 1}-sahifadan parchani kiriting...`}
                    />
                  </FormField>
                ))}
              </div>

              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 12 }}>
                <button type="submit" style={styles.submitBtn}>
                  {editing ? '✓ Saqlash' : '+ Qo\'shish'}
                </button>
                <button type="button" style={styles.cancelBtn} onClick={() => { setShowForm(false); setEditing(null); setForm(emptyForm); }}>
                  Bekor qilish
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Books list */}
        <div style={styles.listHeader}>
          <h2 style={styles.listTitle}>📋 Kitoblar ro'yxati</h2>
          <input
            style={{ ...styles.input, maxWidth: 260 }}
            placeholder="🔍 Qidirish..."
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
          />
        </div>

        <div style={styles.table}>
          {filtered.map(book => (
            <div key={book.id} style={styles.row}>
              <img
                src={book.cover}
                alt={book.title}
                style={styles.rowCover}
                onError={e => { e.target.style.display = 'none'; }}
              />
              <div style={styles.rowInfo}>
                <div style={styles.rowTitle}>{book.title}</div>
                <div style={styles.rowMeta}>
                  <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{book.author}</span>
                  <span className={`badge badge-${book.language}`} style={{ fontSize: 10 }}>
                    {book.language === 'ru' ? 'Rus' : book.language === 'uz' ? 'O\'zbek' : 'EN'}
                  </span>
                  <span className={`badge badge-${book.isFree ? 'free' : 'paid'}`} style={{ fontSize: 10 }}>
                    {book.isFree ? 'Bepul' : `${Number(book.price).toLocaleString()} so'm`}
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--yellow)' }}>⭐ {book.rating}</span>
                </div>
              </div>
              <div style={styles.rowActions}>
                <button style={styles.editBtn} onClick={() => handleEdit(book)}>✏️ Tahrirlash</button>
                <button style={styles.deleteBtn} onClick={() => setDeleteConfirm(book.id)}>🗑️ O'chirish</button>
              </div>
            </div>
          ))}
        </div>

        {/* Delete confirm modal */}
        {deleteConfirm && (
          <div style={styles.modalOverlay} onClick={() => setDeleteConfirm(null)}>
            <div style={styles.modal} onClick={e => e.stopPropagation()}>
              <div style={{ fontSize: 40, textAlign: 'center', marginBottom: 12 }}>⚠️</div>
              <h3 style={{ textAlign: 'center', marginBottom: 8 }}>Kitobni o'chirishni tasdiqlaysizmi?</h3>
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20 }}>
                Bu amalni qaytarib bo'lmaydi
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                <button style={styles.dangerBtn} onClick={() => handleDelete(deleteConfirm)}>Ha, o'chirish</button>
                <button style={styles.cancelBtn} onClick={() => setDeleteConfirm(null)}>Bekor qilish</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 5, textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</label>}
      {children}
    </div>
  );
}

const styles = {
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 },
  pageTitle: { fontSize: 26, fontWeight: 800 },
  addBtn: {
    padding: '10px 22px',
    background: 'var(--yellow)',
    color: '#000',
    border: 'none',
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 15,
    cursor: 'pointer',
  },
  formCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: 28,
    marginBottom: 32,
  },
  formTitle: { fontSize: 18, fontWeight: 700, marginBottom: 24 },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 24,
  },
  formSection: {},
  sectionLabel: {
    fontSize: 12,
    fontWeight: 700,
    color: 'var(--yellow)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 16,
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    background: 'var(--bg-input)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    color: 'var(--text-primary)',
    fontSize: 14,
    outline: 'none',
  },
  checkLabel: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, cursor: 'pointer' },
  coverPreview: {
    width: 60,
    height: 80,
    objectFit: 'cover',
    borderRadius: 6,
    marginTop: 8,
    border: '1px solid var(--border)',
  },
  submitBtn: {
    flex: 1,
    padding: '12px',
    background: 'var(--yellow)',
    color: '#000',
    border: 'none',
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 15,
    cursor: 'pointer',
  },
  cancelBtn: {
    flex: 1,
    padding: '12px',
    background: 'transparent',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    fontWeight: 600,
    fontSize: 15,
    cursor: 'pointer',
  },
  listHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 },
  listTitle: { fontSize: 20, fontWeight: 700 },
  table: { display: 'flex', flexDirection: 'column', gap: 10 },
  row: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    padding: '14px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  rowCover: {
    width: 44,
    height: 60,
    objectFit: 'cover',
    borderRadius: 6,
    flexShrink: 0,
  },
  rowInfo: { flex: 1, minWidth: 0 },
  rowTitle: { fontWeight: 700, fontSize: 15, marginBottom: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  rowMeta: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  rowActions: { display: 'flex', gap: 8, flexShrink: 0 },
  editBtn: {
    padding: '7px 14px',
    background: 'var(--bg-hover)',
    border: '1px solid var(--border)',
    color: 'var(--yellow)',
    borderRadius: 7,
    fontSize: 13,
    cursor: 'pointer',
    fontWeight: 600,
  },
  deleteBtn: {
    padding: '7px 14px',
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.3)',
    color: '#EF4444',
    borderRadius: 7,
    fontSize: 13,
    cursor: 'pointer',
    fontWeight: 600,
  },
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 14,
    padding: 32,
    maxWidth: 360,
    width: '100%',
  },
  dangerBtn: {
    flex: 1,
    padding: '12px',
    background: '#EF4444',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    fontWeight: 700,
    cursor: 'pointer',
  },
  btn: {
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
