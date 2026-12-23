import { useState, useEffect } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { Menu, X, ArrowRight, ShieldCheck, Search, LogIn, Home, Building2, Pill, Phone, Lock } from 'lucide-react';
import Container from './common/Container';
import Button from './common/Button';

export default function Header({ companyData, onOpenEnquiryModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const { url, props } = usePage();
  const user = props?.auth?.user;
  const isMR = user && (user.role === 'mr' || user.roles?.includes('mr'));
  const isAdmin = user && (user.role === 'admin' || user.role === 'super_admin' || user.role === 'manager' || user.roles?.includes('admin') || user.roles?.includes('super_admin'));
  const portalHref = isMR ? '/mr/dashboard' : (isAdmin ? '/admin' : '/login');
  const portalTitle = isMR ? 'MR Connect Portal' : (isAdmin ? 'Admin Portal' : 'MR Portal & Accord Healthcare Partner Network');
  const portalMobileLabel = isMR ? 'MR Portal' : (isAdmin ? 'Admin Portal' : 'Portal Login');

  const currentPath = url.split('?')[0];
  const isProductsPage = currentPath.startsWith('/products');

  const getQueryParam = (param) => {
    try {
      const searchParams = new URLSearchParams(url.split('?')[1] || '');
      return searchParams.get(param) || '';
    } catch {
      return '';
    }
  };

  const [searchTerm, setSearchTerm] = useState(getQueryParam('search'));

  useEffect(() => {
    setSearchTerm(getQueryParam('search'));
  }, [url]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      router.get(`/products?search=${encodeURIComponent(trimmed)}`);
      setMobileSearchOpen(false);
      setMobileMenuOpen(false);
    } else if (isProductsPage) {
      router.get('/products');
    }
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    if (isProductsPage && getQueryParam('search')) {
      router.get('/products');
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.overflow = '';
      }
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About Us', href: '/about', icon: Building2 },
    { name: 'Products & Formulations', href: '/products', icon: Pill },
    { name: 'Quality & WHO-GMP', href: '/quality', icon: ShieldCheck },
    { name: 'Contact Corporate Desk', href: '/contact', icon: Phone },
  ];

  const rawCompanyName = companyData?.company_name || companyData?.companyName || 'Ciplon Life Sciences';
  const showPhone = Boolean(companyData?.show_contact_number);
  const companyPhone = showPhone ? (companyData?.company_phone || companyData?.companyPhone || '') : '';
  const logoUrl = companyData?.logo_url || companyData?.logoUrl;

  const displayBrandName = rawCompanyName
    .toUpperCase()
    .replace(' PHARMACEUTICALS', '')
    .replace(' LIFE SCIENCES', '')
    .replace(' PVT. LTD.', '')
    .replace(' LTD.', '')
    .trim() || 'CIPLON';

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Main Navigation Bar */}
      <nav
        className={`bg-white/95 backdrop-blur-xs border-b border-slate-200 transition-all duration-200 ${
          isScrolled ? 'py-1.5 shadow-xs' : 'py-2'
        }`}
      >
        <Container size="wide">
          <div className="flex items-center justify-between gap-4 xl:gap-8">
            {/* Compact Brand Logo */}
            <Link
              href="/"
              onClick={() => {
                if (window.location.pathname === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="flex items-center shrink-0 group focus:outline-none py-0.5"
              title="Ciplon Pharmaceuticals"
            >
              <img
                src={logoUrl || '/images/ciplon_logo.png'}
                alt="Ciplon Pharma Private Limited"
                className="h-11 sm:h-12 lg:h-14 w-auto max-w-[200px] sm:max-w-[240px] lg:max-w-[280px] object-contain transition-all"
                onError={(e) => {
                  e.currentTarget.src = '/images/ciplon_logo.png';
                }}
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs font-semibold tracking-wide text-slate-700 whitespace-nowrap">
              {/* HOME */}
              <Link
                href="/"
                className={`hover:text-[#c59324] transition-colors uppercase whitespace-nowrap ${
                  currentPath === '/' ? 'text-[#c59324]' : ''
                }`}
              >
                HOME
              </Link>

              {/* ABOUT US with dropdown */}
              <div className="relative group/menu py-1">
                <Link
                  href="/about"
                  className="flex items-center gap-1 hover:text-[#c59324] transition-colors uppercase whitespace-nowrap cursor-pointer"
                >
                  <span>ABOUT US</span>
                  <span className="text-[8px] text-slate-400 group-hover/menu:text-[#c59324] transition-transform group-hover/menu:rotate-180">▼</span>
                </Link>
                <div className="absolute top-full left-0 hidden group-hover/menu:block min-w-[240px] w-max bg-white rounded-2xl shadow-xl border border-slate-100 py-2.5 px-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <Link href="/about" className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-amber-50/60 hover:text-[#c59324] rounded-lg transition-colors whitespace-nowrap">Corporate Overview</Link>
                  <Link href="/about" className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-amber-50/60 hover:text-[#c59324] rounded-lg transition-colors whitespace-nowrap">Walpar Manufacturing</Link>
                  <Link href="/quality" className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-amber-50/60 hover:text-[#c59324] rounded-lg transition-colors whitespace-nowrap">Quality & Certifications</Link>
                  <a href="/#news" className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-amber-50/60 hover:text-[#c59324] rounded-lg transition-colors whitespace-nowrap">Corporate Media</a>
                </div>
              </div>

              {/* PRODUCTS */}
              <Link
                href="/products"
                className="hover:text-[#c59324] transition-colors uppercase whitespace-nowrap"
              >
                PRODUCTS
              </Link>

              {/* QUALITY & GMP with dropdown */}
              <div className="relative group/menu py-1">
                <Link
                  href="/quality"
                  className="flex items-center gap-1 hover:text-[#c59324] transition-colors uppercase whitespace-nowrap cursor-pointer"
                >
                  <span>QUALITY &amp; GMP</span>
                  <span className="text-[8px] text-slate-400 group-hover/menu:text-[#c59324] transition-transform group-hover/menu:rotate-180">▼</span>
                </Link>
                <div className="absolute top-full left-0 hidden group-hover/menu:block min-w-[240px] w-max bg-white rounded-2xl shadow-xl border border-slate-100 py-2 px-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <Link href="/quality" className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-amber-50/60 hover:text-[#c59324] rounded-lg transition-colors whitespace-nowrap">WHO-GMP Facilities</Link>
                  <Link href="/quality" className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-amber-50/60 hover:text-[#c59324] rounded-lg transition-colors whitespace-nowrap">ISO 9001:2015 Standards</Link>
                  <Link href="/quality" className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-amber-50/60 hover:text-[#c59324] rounded-lg transition-colors whitespace-nowrap">Quality Control (QC)</Link>
                </div>
              </div>

              {/* R&D */}
              <a
                href="/#science"
                className="hover:text-[#c59324] transition-colors uppercase whitespace-nowrap"
              >
                QUALITY &amp; R&amp;D
              </a>

              {/* CONTACT */}
              <Link
                href="/contact"
                className={`hover:text-[#c59324] transition-colors uppercase whitespace-nowrap cursor-pointer ${
                  currentPath === '/contact' ? 'text-[#c59324]' : ''
                }`}
              >
                CONTACT
              </Link>
            </nav>

            {/* Mobile Action: Hamburger Drawer Toggle */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#c59324] cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

        </Container>
      </nav>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#07172b]/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <aside className="relative z-10 w-[84%] max-w-xs h-full bg-white shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center focus:outline-none"
                >
                  <img
                    src={logoUrl || '/images/ciplon_logo.png'}
                    alt="Ciplon Pharma Private Limited"
                    className="h-10 w-auto max-w-[175px] object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl text-slate-500 hover:text-[#0c2340] hover:bg-slate-100 transition-colors cursor-pointer"
                  aria-label="Close navigation drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="px-4 py-4 space-y-1">
                <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Navigation
                </p>
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive =
                    link.href === '/'
                      ? currentPath === '/'
                      : currentPath.startsWith(link.href);

                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-amber-50/90 text-[#c59324] border border-amber-200/60'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-[#0c2340]'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#c59324]' : 'text-slate-400'}`} />
                      <span>{link.name}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Portal & Admin Access Section */}
              <div className="px-4 pt-2 pb-4 border-t border-slate-100 space-y-2">
                <p className="px-3 pt-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Portals &amp; Access
                </p>

                <Link
                  href={isAdmin ? '/admin' : '/admin/login'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#0c2340] hover:bg-[#13335a] text-white text-xs font-bold transition-colors shadow-xs"
                >
                  <span className="flex items-center gap-2.5">
                    <Lock className="w-4 h-4 text-[#dfad36]" />
                    <span>{isAdmin ? 'Admin Dashboard' : 'Admin Login'}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#dfad36]" />
                </Link>

                <Link
                  href={portalHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-amber-50/70 text-slate-700 hover:text-[#c59324] border border-slate-200/80 text-xs font-semibold transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <LogIn className="w-4 h-4 text-slate-500" />
                    <span>{isMR ? 'MR Connect Portal' : 'MR / Partner Login'}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
              </div>
            </div>

            {/* Drawer Footer CTA & Phone */}
            <div className="p-4 border-t border-slate-100 bg-slate-50/70 space-y-3">
              <Link
                href="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full justify-center bg-gradient-to-r from-[#c59324] to-[#dfad36] hover:brightness-105 text-[#07172b] text-xs font-bold py-3 px-4 rounded-xl flex items-center gap-2 transition-all shadow-sm"
              >
                <span>View Product Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {companyPhone && (
                <a
                  href={`tel:${companyPhone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center gap-2 py-1 text-xs font-semibold text-[#0c2340] hover:text-[#c59324] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#c59324]" />
                  <span>{companyPhone}</span>
                </a>
              )}
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
