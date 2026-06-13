import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import { useBooksStore } from '../../store/booksStore';
import { useState, useEffect, useRef } from 'react';

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return width;
}

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const items = useCartStore(s => s.items);
  const setSearch = useBooksStore(s => s.setSearch);
  const navigate = useNavigate();
  const location = useLocation();
  const width = useWindowWidth();
  const isMobile = width <= 768;

  const [burgerOpen, setBurgerOpen] = useState(false);
  const [userDropOpen, setUserDropOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const searchRef = useRef(null);

  // Close everything on route change
  useEffect(() => {
    setBurgerOpen(false);
    setUserDropOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = burgerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [burgerOpen]);

  const handleSearch = (val) => {
    setSearchVal(val);
    setSearch(val);
    if (location.pathname !== '/') navigate('/');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setBurgerOpen(false);
    setUserDropOpen(false);
  };

  const navLinks = [
    { to: '/', label: 'Bosh sahifa', icon: '🏠' },
    { to: '/free', label: 'Bepul kitoblar', icon: '📖' },
    ...(user?.role === 'admin' ? [{ to: '/admin', label: 'Admin panel', icon: '⚙️' }] : []),
  ];

  return (
    <>
      <nav style={s.nav}>
        <div className="container" style={s.inner}>

          {/* Logo */}
          <Link to="/" style={s.logo} onClick={() => setBurgerOpen(false)}>
            <span style={{ fontSize: 22 }}>📚</span>
            <span style={s.logoText}>Dev<span style={{ color: 'var(--yellow)' }}>Books</span></span>
          </Link>

          {/* Desktop search */}
          {!isMobile && (
            <div style={s.searchBox}>
              <span style={s.searchIcon}>🔍</span>
              <input
                ref={searchRef}
                style={s.searchInput}
                placeholder="Kitob yoki muallif qidiring..."
                value={searchVal}
                onChange={e => handleSearch(e.target.value)}
              />
              {searchVal && (
                <button style={s.clearBtn} onClick={() => handleSearch('')}>✕</button>
              )}
            </div>
          )}

          {/* Desktop nav */}
          {!isMobile && (
            <div style={s.desktopActions}>
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  style={{ ...s.navLink, ...(location.pathname === link.to ? s.navLinkActive : {}) }}
                >
                  {link.label}
                </Link>
              ))}

              <Link to="/cart" style={s.cartBtn}>
                🛒
                {items.length > 0 && <span style={s.cartBadge}>{items.length}</span>}
              </Link>

              {user ? (
                <div style={{ position: 'relative' }}>
                  <button style={s.userBtn} onClick={() => setUserDropOpen(v => !v)}>
                    <span style={s.avatar}>{user.name?.[0]?.toUpperCase()}</span>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{user.name}</span>
                    <span style={{ fontSize: 10, transition: 'transform 0.2s', transform: userDropOpen ? 'rotate(180deg)' : 'none' }}>▼</span>
                  </button>
                  {userDropOpen && (
                    <div style={s.dropdown}>
                      <div style={s.dropUser}>
                        <div style={s.dropAvatar}>{user.name?.[0]?.toUpperCase()}</div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 14 }}>{user.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{user.email}</div>
                        </div>
                      </div>
                      <hr style={s.divider} />
                      <Link to="/cart" style={s.dropItem} onClick={() => setUserDropOpen(false)}>
                        🛒 Savatcha ({items.length})
                      </Link>
                      <hr style={s.divider} />
                      <button style={{ ...s.dropItem, color: 'var(--danger)' }} onClick={handleLogout}>
                        🚪 Chiqish
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link to="/login" style={s.loginBtn}>Kirish</Link>
                  <Link to="/register" style={s.registerBtn}>Ro'yxatdan o'tish</Link>
                </>
              )}
            </div>
          )}

          {/* Mobile right side */}
          {isMobile && (
            <div style={s.mobileRight}>
              <Link to="/cart" style={s.cartBtn}>
                🛒
                {items.length > 0 && <span style={s.cartBadge}>{items.length}</span>}
              </Link>
              <button style={s.burgerBtn} onClick={() => setBurgerOpen(v => !v)} aria-label="Menu">
                <BurgerIcon open={burgerOpen} />
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile drawer */}
      {isMobile && (
        <>
          {/* Backdrop */}
          <div
            style={{
              ...s.backdrop,
              opacity: burgerOpen ? 1 : 0,
              pointerEvents: burgerOpen ? 'all' : 'none',
            }}
            onClick={() => setBurgerOpen(false)}
          />

          {/* Drawer */}
          <div style={{
            ...s.drawer,
            transform: burgerOpen ? 'translateX(0)' : 'translateX(100%)',
          }}>
            {/* Drawer header */}
            <div style={s.drawerHeader}>
              <span style={s.logoText}>Dev<span style={{ color: 'var(--yellow)' }}>Books</span></span>
              <button style={s.closeBtn} onClick={() => setBurgerOpen(false)}>✕</button>
            </div>

            {/* Mobile search */}
            <div style={s.drawerSearch}>
              <div style={s.searchBox}>
                <span style={s.searchIcon}>🔍</span>
                <input
                  style={s.searchInput}
                  placeholder="Kitob qidiring..."
                  value={searchVal}
                  onChange={e => handleSearch(e.target.value)}
                />
                {searchVal && (
                  <button style={s.clearBtn} onClick={() => handleSearch('')}>✕</button>
                )}
              </div>
            </div>

            {/* User info (mobile) */}
            {user && (
              <div style={s.drawerUser}>
                <div style={s.drawerAvatar}>{user.name?.[0]?.toUpperCase()}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{user.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{user.email}</div>
                </div>
              </div>
            )}

            {/* Nav links */}
            <nav style={s.drawerNav}>
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  style={{
                    ...s.drawerLink,
                    ...(location.pathname === link.to ? s.drawerLinkActive : {}),
                  }}
                  onClick={() => setBurgerOpen(false)}
                >
                  <span style={{ fontSize: 18 }}>{link.icon}</span>
                  <span>{link.label}</span>
                  {location.pathname === link.to && <span style={s.activeIndicator} />}
                </Link>
              ))}

              <Link
                to="/cart"
                style={s.drawerLink}
                onClick={() => setBurgerOpen(false)}
              >
                <span style={{ fontSize: 18 }}>🛒</span>
                <span>Savatcha</span>
                {items.length > 0 && (
                  <span style={s.drawerBadge}>{items.length}</span>
                )}
              </Link>
            </nav>

            {/* Auth buttons */}
            <div style={s.drawerFooter}>
              {user ? (
                <button style={s.drawerLogoutBtn} onClick={handleLogout}>
                  🚪 Chiqish
                </button>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <Link to="/login" style={s.drawerLoginBtn} onClick={() => setBurgerOpen(false)}>
                    Kirish
                  </Link>
                  <Link to="/register" style={s.drawerRegisterBtn} onClick={() => setBurgerOpen(false)}>
                    Ro'yxatdan o'tish
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Desktop dropdown overlay */}
      {userDropOpen && !isMobile && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 150 }} onClick={() => setUserDropOpen(false)} />
      )}
    </>
  );
}

function BurgerIcon({ open }) {
  return (
    <div style={{ width: 22, height: 16, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      {[0, 1, 2].map(i => (
        <span
          key={i}
          style={{
            display: 'block',
            height: 2,
            borderRadius: 2,
            background: 'var(--text-primary)',
            transition: 'all 0.25s ease',
            transformOrigin: 'center',
            ...(open && i === 0 ? { transform: 'translateY(7px) rotate(45deg)' } : {}),
            ...(open && i === 1 ? { opacity: 0, transform: 'scaleX(0)' } : {}),
            ...(open && i === 2 ? { transform: 'translateY(-7px) rotate(-45deg)' } : {}),
          }}
        />
      ))}
    </div>
  );
}

const s = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 200,
    background: 'rgba(13,13,13,0.97)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border)',
    height: 64,
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    height: '100%',
    gap: 16,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    textDecoration: 'none',
    flexShrink: 0,
  },
  logoText: {
    fontSize: 20,
    fontWeight: 800,
    color: '#fff',
    letterSpacing: -0.5,
  },
  searchBox: {
    flex: 1,
    maxWidth: 400,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: 12,
    fontSize: 14,
    pointerEvents: 'none',
    zIndex: 1,
  },
  searchInput: {
    width: '100%',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 20,
    padding: '9px 36px',
    color: 'var(--text-primary)',
    fontSize: 14,
    outline: 'none',
  },
  clearBtn: {
    position: 'absolute',
    right: 10,
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    fontSize: 12,
    cursor: 'pointer',
    padding: 4,
  },
  desktopActions: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginLeft: 'auto',
    flexShrink: 0,
  },
  navLink: {
    color: 'var(--text-secondary)',
    fontSize: 14,
    fontWeight: 500,
    padding: '6px 10px',
    borderRadius: 6,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
  },
  navLinkActive: {
    color: 'var(--yellow)',
    fontWeight: 700,
  },
  cartBtn: {
    position: 'relative',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    width: 38,
    height: 38,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
    textDecoration: 'none',
    cursor: 'pointer',
    flexShrink: 0,
  },
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    background: 'var(--yellow)',
    color: '#000',
    borderRadius: 10,
    fontSize: 10,
    fontWeight: 700,
    minWidth: 18,
    height: 18,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 4px',
  },
  userBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    padding: '6px 12px',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    fontSize: 14,
  },
  avatar: {
    width: 26,
    height: 26,
    background: 'var(--yellow)',
    color: '#000',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: 12,
    flexShrink: 0,
  },
  dropdown: {
    position: 'absolute',
    top: 'calc(100% + 8px)',
    right: 0,
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    minWidth: 220,
    boxShadow: 'var(--shadow)',
    overflow: 'hidden',
    zIndex: 300,
  },
  dropUser: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: 14,
  },
  dropAvatar: {
    width: 36,
    height: 36,
    background: 'var(--yellow)',
    color: '#000',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: 16,
    flexShrink: 0,
  },
  divider: {
    border: 'none',
    borderTop: '1px solid var(--border)',
    margin: 0,
  },
  dropItem: {
    display: 'block',
    width: '100%',
    textAlign: 'left',
    padding: '10px 14px',
    color: 'var(--text-primary)',
    fontSize: 13,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'none',
  },
  loginBtn: {
    padding: '7px 16px',
    borderRadius: 8,
    background: 'transparent',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    fontSize: 13,
    fontWeight: 500,
    textDecoration: 'none',
  },
  registerBtn: {
    padding: '7px 16px',
    borderRadius: 8,
    background: 'var(--yellow)',
    color: '#000',
    fontSize: 13,
    fontWeight: 700,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
  },

  // Mobile
  mobileRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginLeft: 'auto',
  },
  burgerBtn: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    width: 40,
    height: 40,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
  },
  backdrop: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.6)',
    backdropFilter: 'blur(4px)',
    zIndex: 250,
    transition: 'opacity 0.3s ease',
  },
  drawer: {
    position: 'fixed',
    top: 0,
    right: 0,
    bottom: 0,
    width: 'min(320px, 85vw)',
    background: 'var(--bg-secondary)',
    borderLeft: '1px solid var(--border)',
    zIndex: 300,
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    overflowY: 'auto',
  },
  drawerHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '18px 20px',
    borderBottom: '1px solid var(--border)',
    flexShrink: 0,
  },
  closeBtn: {
    background: 'var(--bg-hover)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 8,
    width: 34,
    height: 34,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: 14,
  },
  drawerSearch: {
    padding: '16px 20px',
    borderBottom: '1px solid var(--border)',
    flexShrink: 0,
  },
  drawerUser: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '16px 20px',
    borderBottom: '1px solid var(--border)',
    background: 'var(--yellow-bg)',
    flexShrink: 0,
  },
  drawerAvatar: {
    width: 42,
    height: 42,
    background: 'var(--yellow)',
    color: '#000',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800,
    fontSize: 18,
    flexShrink: 0,
  },
  drawerNav: {
    padding: '12px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    flex: 1,
  },
  drawerLink: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: '13px 14px',
    borderRadius: 10,
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontSize: 15,
    fontWeight: 500,
    position: 'relative',
    transition: 'background 0.15s, color 0.15s',
  },
  drawerLinkActive: {
    background: 'var(--yellow-bg)',
    color: 'var(--yellow)',
    fontWeight: 700,
  },
  activeIndicator: {
    marginLeft: 'auto',
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: 'var(--yellow)',
  },
  drawerBadge: {
    marginLeft: 'auto',
    background: 'var(--yellow)',
    color: '#000',
    borderRadius: 10,
    fontSize: 11,
    fontWeight: 700,
    minWidth: 20,
    height: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 6px',
  },
  drawerFooter: {
    padding: '16px 20px 32px',
    borderTop: '1px solid var(--border)',
    flexShrink: 0,
  },
  drawerLogoutBtn: {
    width: '100%',
    padding: '12px',
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.3)',
    color: '#EF4444',
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 15,
    cursor: 'pointer',
  },
  drawerLoginBtn: {
    display: 'block',
    width: '100%',
    padding: '12px',
    background: 'transparent',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    borderRadius: 10,
    fontWeight: 600,
    fontSize: 15,
    textDecoration: 'none',
    textAlign: 'center',
  },
  drawerRegisterBtn: {
    display: 'block',
    width: '100%',
    padding: '12px',
    background: 'var(--yellow)',
    color: '#000',
    border: 'none',
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 15,
    textDecoration: 'none',
    textAlign: 'center',
  },
};
