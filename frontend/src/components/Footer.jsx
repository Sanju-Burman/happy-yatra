import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass } from 'lucide-react';

const Footer = ({ user }) => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-paper border-t-4 border-ink mt-auto">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-12 items-start">
          <div className="md:col-span-6 space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 no-underline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
            >
              <Compass className="w-5 h-5 text-ink shrink-0" strokeWidth={1.75} />
              <span className="editorial-display text-2xl text-ink">Happy Yatraa</span>
            </Link>
            <p className="text-sm text-ink-2 max-w-[42ch]">
              Personalised destination guides matched to your pace, budget, and interests.
            </p>
          </div>

          <div className="md:col-span-6 flex flex-wrap gap-x-8 gap-y-3 md:justify-end">
            <Link to="/" className="editorial-label text-sm text-ink-2 hover:text-ink">
              Destinations
            </Link>
            {user ? (
              <>
                <Link to="/survey" className="editorial-label text-sm text-ink-2 hover:text-ink">
                  Preference survey
                </Link>
                <Link to="/recommendations" className="editorial-label text-sm text-ink-2 hover:text-ink">
                  Recommendations
                </Link>
                <Link to="/profile" className="editorial-label text-sm text-ink-2 hover:text-ink">
                  Profile
                </Link>
              </>
            ) : (
              <>
                <Link to="/signup" className="editorial-label text-sm text-ink-2 hover:text-ink">
                  Create account
                </Link>
                <Link to="/login" className="editorial-label text-sm text-ink-2 hover:text-ink">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-rule flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-ink-muted editorial-label">
          <span>Happy Yatraa Travel Guide</span>
          <span data-credits>
            Photographs:{' '}
            <a
              href="https://commons.wikimedia.org/wiki/File:Olkhon_Island,_Capes,_cliffs_at_sunset,_Lake_Baikal,_Russia.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Vyacheslav Argenberg
            </a>{' '}
            (CC BY 4.0, Wikimedia Commons)
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
