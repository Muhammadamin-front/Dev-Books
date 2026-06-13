import { create } from 'zustand';
import { initialBooks } from '../data/books';

const BOOKS_VERSION = '3';

const loadBooks = () => {
  try {
    const version = localStorage.getItem('db_books_version');
    if (version !== BOOKS_VERSION) {
      localStorage.removeItem('db_books');
      localStorage.setItem('db_books_version', BOOKS_VERSION);
      return initialBooks;
    }
    const stored = localStorage.getItem('db_books');
    return stored ? JSON.parse(stored) : initialBooks;
  } catch {
    return initialBooks;
  }
};

const saveBooks = (books) => {
  localStorage.setItem('db_books', JSON.stringify(books));
};

export const useBooksStore = create((set, get) => ({
  books: loadBooks(),
  freeBooks: [],
  loadingFree: false,
  searchQuery: '',
  selectedCategory: 'all',
  selectedLanguage: 'all',

  setSearch: (q) => set({ searchQuery: q }),
  setCategory: (cat) => set({ selectedCategory: cat }),
  setLanguage: (lang) => set({ selectedLanguage: lang }),

  getById: (id) => get().books.find(b => b.id === id),

  addBook: (book) => {
    const newBook = { ...book, id: Date.now().toString() };
    const updated = [newBook, ...get().books];
    saveBooks(updated);
    set({ books: updated });
    return newBook;
  },

  updateBook: (id, data) => {
    const updated = get().books.map(b => b.id === id ? { ...b, ...data } : b);
    saveBooks(updated);
    set({ books: updated });
  },

  deleteBook: (id) => {
    const updated = get().books.filter(b => b.id !== id);
    saveBooks(updated);
    set({ books: updated });
  },

  fetchFreeBooks: async () => {
    set({ loadingFree: true });
    try {
      const queries = ['python programming', 'javascript web development', 'linux system'];
      const all = [];
      for (const q of queries) {
        const res = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&subject=computer+science&limit=6&fields=key,title,author_name,cover_i,first_publish_year,subject`
        );
        const data = await res.json();
        const docs = (data.docs || []).filter(d => d.cover_i).slice(0, 4);
        all.push(...docs);
      }
      const unique = all.filter((d, i, arr) => arr.findIndex(x => x.key === d.key) === i);
      const freeBooks = unique.slice(0, 12).map(doc => ({
        id: `ol_${doc.key.replace('/works/', '')}`,
        title: doc.title,
        author: doc.author_name?.[0] || 'Unknown',
        cover: `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`,
        category: 'web',
        language: 'en',
        isFree: true,
        price: 0,
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        totalRatings: Math.floor(Math.random() * 1000 + 100),
        pages: Math.floor(Math.random() * 400 + 200),
        year: doc.first_publish_year || 2020,
        description: `"${doc.title}" — IT sohasidagi muhim kitoblardan biri. Open Library kutubxonasidan bepul o'qish mumkin.`,
        olKey: doc.key,
        openLibraryKey: doc.key,
        samplePages: [],
      }));
      set({ freeBooks, loadingFree: false });
    } catch {
      set({ loadingFree: false });
    }
  },
}));
