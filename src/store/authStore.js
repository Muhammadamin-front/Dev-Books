import { create } from 'zustand';

const ADMIN_EMAIL = 'admin@devbooks.uz';
const ADMIN_PASS = 'Admin123';

const loadUsers = () => {
  try {
    return JSON.parse(localStorage.getItem('db_users') || '[]');
  } catch {
    return [];
  }
};

const saveUsers = (users) => {
  localStorage.setItem('db_users', JSON.stringify(users));
};

const loadCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem('db_current_user') || 'null');
  } catch {
    return null;
  }
};

export const useAuthStore = create((set, get) => ({
  user: loadCurrentUser(),
  users: loadUsers(),
  error: null,

  login: (email, password) => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      const admin = { id: 'admin', name: 'Admin', email: ADMIN_EMAIL, role: 'admin' };
      localStorage.setItem('db_current_user', JSON.stringify(admin));
      set({ user: admin, error: null });
      return { success: true };
    }

    const users = get().users;
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...safe } = found;
      localStorage.setItem('db_current_user', JSON.stringify(safe));
      set({ user: safe, error: null });
      return { success: true };
    }
    set({ error: 'Email yoki parol noto\'g\'ri' });
    return { success: false, error: 'Email yoki parol noto\'g\'ri' };
  },

  register: (name, email, password) => {
    const users = get().users;
    if (users.find(u => u.email === email)) {
      set({ error: 'Bu email allaqachon ro\'yxatdan o\'tgan' });
      return { success: false, error: 'Bu email allaqachon ro\'yxatdan o\'tgan' };
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: 'user',
      createdAt: new Date().toISOString(),
    };

    const updated = [...users, newUser];
    saveUsers(updated);

    const { password: _, ...safe } = newUser;
    localStorage.setItem('db_current_user', JSON.stringify(safe));
    set({ users: updated, user: safe, error: null });
    return { success: true };
  },

  logout: () => {
    localStorage.removeItem('db_current_user');
    set({ user: null });
  },

  clearError: () => set({ error: null }),

  isAdmin: () => get().user?.role === 'admin',
}));
