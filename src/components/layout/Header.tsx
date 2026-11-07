'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import BrandLogo from '../ui/BrandLogo';
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  Building2,
  Home,
  Calculator,
  ChevronRight,
  User,
  LogOut,
  LayoutDashboard,
  ArrowRight,
} from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/formatters';

interface HeaderProps {
  whatsappNumber?: string;
  phoneNumber?: string;
}

export default function Header({
  whatsappNumber = '254100382352',
  phoneNumber = '+254100382352',
}: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch session
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch('/api/auth/user');
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setCurrentUser(data.user);
          } else {
            setCurrentUser(null);
          }
        } else {
          setCurrentUser(null);
        }
      } catch {
        setCurrentUser(null);
      }
    }
    checkAuth();
  }, [pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await fetch('/api/auth/login', { method: 'DELETE' });
    setCurrentUser(null);
    router.push('/login');
    router.refresh();
  };

  const navLinks = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Rentals', href: '/rentals', icon: Home },
    { label: 'Airbnbs', href: '/airbnbs', icon: Building2 },
    { label: 'Calc', href: '/calculator', icon: Calculator },
    { label: 'Contact Us', href: '/contact', icon: Phone },
  ];

  const whatsappLink = buildWhatsAppUrl(
    whatsappNumber,
    'Hello Rentals Kenya, I am inquiring about rental apartments and houses on Rentals.ke.'
  );

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-navy/95 backdrop-blur-xl shadow-xl shadow-brand-darkest/20 border-b border-white/10 py-2.5'
          : 'bg-brand-navy/90 backdrop-blur-lg border-b border-white/10 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <BrandLogo variant="light" size="md" />
          </div>

          {/* Desktop Floating Pill Navigation */}
          <nav className="hidden lg:flex items-center p-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md shadow-inner">
            {navLinks.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 xl:px-5 py-2 rounded-full text-sm xl:text-base font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-brand-darkest font-bold shadow-sm scale-[1.02]'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Action Area: User + High Impact Pill Button */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Direct WhatsApp Pill */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-emerald-300 bg-emerald-950/70 border border-emerald-500/40 hover:bg-emerald-900/70 transition-all shadow-sm"
              title="Chat directly on WhatsApp"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>+254100382352</span>
            </a>

            {/* Auth / Account */}
            {currentUser ? (
              <div className="flex items-center gap-2 pl-1">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold bg-white text-brand-navy hover:bg-slate-100 transition-all shadow-sm"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={handleLogout}
                  title="Sign Out"
                  className="p-2 rounded-full text-white/70 hover:text-rose-400 hover:bg-white/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="p-2.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                  title="Sign In"
                >
                  <User className="w-5 h-5" />
                </Link>
                <Link
                  href="/rentals"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold rounded-full bg-[#10B981] hover:bg-[#059669] text-white transition-all shadow-md shadow-emerald-500/20 active:scale-[0.98]"
                >
                  <span>Browse Units</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-emerald-400 bg-emerald-950/70 border border-emerald-500/30 rounded-full"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-white bg-white/10 hover:bg-white/20 border border-white/15 focus:outline-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-primary-navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-primary-navigation"
          className="lg:hidden bg-brand-navy/98 backdrop-blur-2xl border-b border-white/15 px-4 pt-4 pb-6 space-y-4 animate-in slide-in-from-top duration-200"
        >
          <div className="space-y-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-5 py-3 rounded-full text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-white text-brand-darkest font-bold shadow'
                      : 'text-white/85 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {Icon && <Icon className={`w-5 h-5 ${isActive ? 'text-brand-navy' : 'text-sky-400'}`} />}
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-60" />
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2.5">
            {currentUser ? (
              <div className="space-y-2.5">
                <Link
                  href="/dashboard"
                  className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-white text-brand-navy font-bold text-base shadow-md"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>My Dashboard ({currentUser.name})</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-5 rounded-full border border-rose-500/30 text-rose-400 font-semibold text-sm"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/login"
                  className="flex items-center justify-center py-3 px-5 rounded-full border border-white/20 text-white font-bold text-sm hover:bg-white/10"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="flex items-center justify-center py-3 px-5 rounded-full bg-emerald-500 text-slate-950 font-bold text-sm shadow"
                >
                  Register
                </Link>
              </div>
            )}

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat on WhatsApp (+254100382352)</span>
            </a>

            <div className="pt-2 flex justify-between items-center text-xs text-white/60 px-2">
              <span>Support: {phoneNumber}</span>
              <Link href="/admin/login" className="text-sky-400 hover:underline">
                Admin
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
