import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, MapPin, Users, BarChart2, LogOut, ChevronLeft, Menu, X } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const sidebarLinks = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/destinations', label: 'Destinations', icon: MapPin },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart2 },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [navOpen, setNavOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row bg-paper">
      {/* Mobile Admin Topbar */}
      <div className="flex lg:hidden items-center justify-between border-b border-rule bg-paper-2 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex h-10 w-10 items-center justify-center border border-rule bg-paper text-ink-2 hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus"
            aria-label="Back to site"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="editorial-display text-xl text-ink">Admin Panel</span>
        </div>
        <button
          type="button"
          onClick={() => setNavOpen(!navOpen)}
          className="inline-flex h-10 w-10 items-center justify-center border border-rule bg-paper text-ink focus-visible:outline-2 focus-visible:outline-focus"
          aria-label="Toggle admin navigation"
          aria-expanded={navOpen}
        >
          {navOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          navOpen ? 'flex' : 'hidden'
        } lg:flex w-full lg:w-64 shrink-0 flex-col border-b lg:border-b-0 lg:border-r border-rule bg-paper-2 px-4 py-6 lg:py-8`}
      >
        <div className="hidden lg:flex px-3 mb-8 items-center justify-between">
          <p className="editorial-display text-xl text-ink">Admin Panel</p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex h-9 w-9 items-center justify-center border border-rule bg-paper text-ink-2 hover:border-ink hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus"
            title="Back to site"
            aria-label="Back to site"
          >
            <ChevronLeft size={18} />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="flex flex-1 flex-col gap-1.5">
          {sidebarLinks.map(({ to, label, icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setNavOpen(false)}
              className={({ isActive }) =>
                `editorial-label flex items-center gap-3 px-4 py-2.5 text-sm no-underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus ${
                  isActive
                    ? 'bg-ink text-paper border-l-4 border-l-signal'
                    : 'text-ink-2 hover:bg-paper-3 hover:text-ink'
                }`
              }
            >
              {React.createElement(icon, { size: 16, strokeWidth: 1.75 })}
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 border-t border-rule pt-4">
          <button
            type="button"
            onClick={handleLogout}
            className="editorial-label flex w-full items-center gap-3 px-4 py-2.5 text-sm text-ink-2 hover:bg-paper-3 hover:text-destructive transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-focus"
          >
            <LogOut size={16} strokeWidth={1.75} /> Logout
          </button>
        </div>
      </aside>

      {/* Page content */}
      <main className="flex-1 overflow-y-auto bg-paper p-6 md:p-8 lg:p-12">
        <div className="mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
