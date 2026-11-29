import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, User, LogOut, Sun, Moon, Menu, X, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { useTheme } from '@/components/theme-provider.jsx';
import ActionButton from '@/components/ActionButton.jsx';

const Navbar = ({ user, onLogout }) => {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  const handleLogout = async () => {
    setIsMobileMenuOpen(false);
    await onLogout();
    toast.success('Logged out');
  };

  const navLinkClass =
    'editorial-label text-sm text-ink-2 hover:text-ink underline-offset-4 decoration-rule-2 hover:underline hover:decoration-signal py-2 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2';

  const NavLinks = ({ onClick }) => (
    <>
      <button
        type="button"
        onClick={() => {
          setTheme(theme === "dark" ? "light" : "dark");
          if (onClick) onClick();
        }}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-rule bg-paper px-3 text-ink-2 hover:bg-paper-2 hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <Sun className="w-4 h-4" strokeWidth={1.75} /> : <Moon className="w-4 h-4" strokeWidth={1.75} />}
        <span className="md:hidden editorial-label text-sm">
          {theme === 'dark' ? 'Light paper' : 'Dark ink'}
        </span>
      </button>

      {user?.role === 'admin' && (
        <Link
          to="/admin"
          onClick={onClick}
          className="editorial-label text-sm text-ink hover:text-signal inline-flex items-center gap-1.5 py-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
        >
          <Shield className="w-4 h-4" strokeWidth={1.75} />
          Admin
        </Link>
      )}

      {user ? (
        <>
          <Link onClick={onClick} to="/survey" className={navLinkClass} data-testid="nav-survey-link">
            Survey
          </Link>
          <Link onClick={onClick} to="/recommendations" className={navLinkClass} data-testid="nav-recommendations-link">
            Recommendations
          </Link>
          <Link
            onClick={onClick}
            to="/profile"
            className={`${navLinkClass} inline-flex items-center gap-1.5`}
            data-testid="nav-profile-link"
          >
            <User className="w-4 h-4" strokeWidth={1.75} />
            Profile
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className={`${navLinkClass} inline-flex items-center gap-1.5 bg-transparent border-0 cursor-pointer`}
            data-testid="logout-button"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.75} />
            Logout
          </button>
        </>
      ) : (
        <>
          <Link onClick={onClick} to="/login" className={navLinkClass} data-testid="nav-login-link">
            Login
          </Link>
          <ActionButton onClick={onClick} to="/signup" size="sm" data-testid="nav-signup-button">
            Start planning
          </ActionButton>
        </>
      )}
    </>
  );

  return (
    <header
      data-testid="main-navbar"
      className="bg-paper border-b border-rule sticky top-0 z-[var(--z-sticky-nav)]"
    >
      <div className="container">
        <div className="flex min-h-[72px] items-center justify-between gap-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 no-underline group focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
            data-testid="logo-link"
            aria-label="Happy Yatraa home"
          >
            <Compass className="w-6 h-6 text-ink shrink-0" strokeWidth={1.75} />
            <span className="editorial-display text-2xl text-ink leading-none">
              Happy Yatraa
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            <NavLinks />
          </nav>

          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-rule bg-paper text-ink focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.75} /> : <Menu className="w-5 h-5" strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav aria-label="Mobile" className="md:hidden border-t border-rule bg-paper-2">
          <div className="container py-6 flex flex-col items-start gap-4">
            <NavLinks onClick={() => setIsMobileMenuOpen(false)} />
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
