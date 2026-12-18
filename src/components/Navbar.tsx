import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from './context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem('token')
  );

  useEffect(() => {
    const checkAuth = () => {
      setIsAuthenticated(!!localStorage.getItem('token'));
    };

    window.addEventListener('authChange', checkAuth);
    const checkScroll = () => setScrolled(window.scrollY > 24);
    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });

    return () => {
      window.removeEventListener('authChange', checkAuth);
      window.removeEventListener('scroll', checkScroll);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');

    window.dispatchEvent(new Event('authChange'));

    navigate('/login');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/products' },
    { label: 'Orders', path: '/orders' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-300 md:h-[72px] ${
        scrolled
          ? 'border-b border-white/8 bg-[#0B0B0C]/95'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto h-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid h-full grid-cols-[1fr_auto_1fr] items-center">
          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`text-xs transition-colors ${
                    isActive(link.path)
                      ? 'text-[#FAFAFA]'
                      : 'text-[#9A9AA2] hover:text-[#FAFAFA]'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            className="-ml-1 text-[#FAFAFA] md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeWidth={1.5} d="M3 7h18M3 12h18M3 17h18" />
              )}
            </svg>
          </button>

          <Link
            to="/"
            className="justify-self-center text-[15px] font-medium tracking-[0.32em] text-[#FAFAFA] sm:text-base"
            aria-label="DarkStore home"
          >
            DARKSTORE
          </Link>

          <div className="flex items-center justify-self-end gap-4">
            <button
              onClick={() => setSearchOpen((open) => !open)}
              aria-label="Search"
              aria-expanded={searchOpen}
              className="text-[#FAFAFA] transition-colors hover:text-[#9A9AA2]"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="6.5" strokeWidth={1.5} />
                <path strokeLinecap="round" strokeWidth={1.5} d="m16 16 4 4" />
              </svg>
            </button>

            {isAuthenticated ? (
              <Link
                to="/profile"
                aria-label="Profile"
                className="hidden text-[#FAFAFA] transition-colors hover:text-[#9A9AA2] md:block"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="3.5" strokeWidth={1.5} />
                  <path strokeLinecap="round" strokeWidth={1.5} d="M4.5 20c.8-4 3.3-6 7.5-6s6.7 2 7.5 6" />
                </svg>
              </Link>
            ) : (
              <Link
                to="/login"
                aria-label="Sign in"
                className="hidden text-[#FAFAFA] transition-colors hover:text-[#9A9AA2] md:block"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="3.5" strokeWidth={1.5} />
                  <path strokeLinecap="round" strokeWidth={1.5} d="M4.5 20c.8-4 3.3-6 7.5-6s6.7 2 7.5 6" />
                </svg>
              </Link>
            )}

            <Link
              to="/cart"
              aria-label={`Shopping bag with ${totalItems} items`}
              className="relative text-[#FAFAFA] transition-colors hover:text-[#9A9AA2]"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14l-1 12H6L5 8Zm4 1V6a3 3 0 0 1 6 0v3" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -right-2 -top-2 min-w-4 text-center text-[9px] leading-4 text-[#FAFAFA]">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {searchOpen && (
        <div className="absolute inset-x-0 top-full border-y border-white/8 bg-[#0B0B0C] px-4 py-5">
          <form onSubmit={handleSearch} className="quiet-container flex items-center gap-4">
            <input
              autoFocus
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search"
              className="quiet-field min-h-12 flex-1 text-base"
              aria-label="Search products"
            />
            <button type="submit" className="quiet-button h-12 px-5">
              Search
            </button>
          </form>
        </div>
      )}

      {menuOpen && (
        <div className="absolute inset-x-0 top-full border-t border-white/8 bg-[#0B0B0C] px-4 py-6 md:hidden">
          <div className="mx-auto max-w-7xl space-y-5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`block font-heading text-3xl ${
                  isActive(link.path) ? 'text-[#FAFAFA]' : 'text-[#9A9AA2]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <div className="flex gap-6 border-t border-white/8 pt-5">
                <Link
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="quiet-label hover:text-[#FAFAFA]"
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="quiet-label hover:text-[#FAFAFA]"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="quiet-label block border-t border-white/8 pt-5"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}