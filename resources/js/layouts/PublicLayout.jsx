import { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Home, Pill, ShieldCheck, Building2, Phone } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EnquiryModal from '../components/home/EnquiryModal';

export default function PublicLayout({ children, companyData: propCompanyData, categories: propCategories }) {
  const { url, props } = usePage();
  const companyData = propCompanyData || props.company || {};
  const categories = propCategories || props.navCategories || [];
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);

  const currentPath = (url || '/').split('?')[0];
  const isProductDetailPage = /^\/products\/[^/]+$/.test(currentPath);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [url]);

  const mobileTabs = [
    { name: 'Home', href: '/', icon: Home, active: currentPath === '/' },
    { name: 'Products', href: '/products', icon: Pill, active: currentPath === '/products' },
    { name: 'Quality', href: '/quality', icon: ShieldCheck, active: currentPath === '/quality' },
    { name: 'About', href: '/about', icon: Building2, active: currentPath === '/about' },
    { name: 'Contact', href: '/contact', icon: Phone, active: currentPath === '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#c59324] selection:text-white antialiased">
      <Header
        companyData={companyData}
        categories={categories}
        onOpenEnquiryModal={() => setIsEnquiryModalOpen(true)}
      />

      <main className="flex-1 w-full">
        {typeof children === 'function'
          ? children({ openEnquiryModal: () => setIsEnquiryModalOpen(true) })
          : children}
      </main>

      <div className={isProductDetailPage ? 'pb-16 md:pb-0' : 'pb-16 md:pb-0'}>
        <Footer
          companyData={companyData}
          categories={categories}
        />
      </div>

      {/* Mobile Web App Bottom Navigation Bar */}
      {!isProductDetailPage && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-4px_20px_rgba(12,35,64,0.06)]"
        >
          <div className="grid grid-cols-5 h-16 max-w-md mx-auto px-1">
            {mobileTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.name}
                  href={tab.href}
                  className={`flex flex-col items-center justify-center gap-1 transition-colors relative ${
                    tab.active ? 'text-[#c59324]' : 'text-slate-500 hover:text-[#0c2340]'
                  }`}
                >
                  {tab.active && (
                    <span className="absolute top-0 w-8 h-0.5 rounded-full bg-[#c59324]" />
                  )}
                  <Icon className={`w-5 h-5 ${tab.active ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                  <span className={`text-[10px] tracking-tight ${tab.active ? 'font-bold' : 'font-medium'}`}>
                    {tab.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
      />
    </div>
  );
}
