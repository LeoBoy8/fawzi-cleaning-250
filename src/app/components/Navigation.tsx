import { useState, useEffect } from 'react';
import { Menu, X, Globe, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Navigation() {
  const { language, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { id: 'home', label: t('home') },
    { id: 'about', label: t('about') },
    { id: 'services', label: t('services') },
    { id: 'gallery', label: t('gallery') },
    { id: 'contact', label: t('contact') },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button onClick={() => scrollToSection('home')} className="flex items-center gap-2">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${isScrolled ? 'bg-[#0E7C9B]' : 'bg-white/15 backdrop-blur'}`}>
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className={`font-['Sora'] text-xl font-bold transition-colors duration-300 ${isScrolled ? 'text-[#0B1A23]' : 'text-white'}`}>
              {language === 'ar' ? 'نور' : 'Noor'}
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-60 ${isScrolled ? 'text-[#0B1A23]' : 'text-white'}`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={toggleLanguage}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 text-sm font-medium ${isScrolled ? 'border-[#0E7C9B] text-[#0E7C9B] hover:bg-[#0E7C9B] hover:text-white' : 'border-white/40 text-white hover:bg-white/10'}`}
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'en' ? 'AR' : 'EN'}</span>
            </button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button onClick={toggleLanguage} className={`p-2 rounded-lg ${isScrolled ? 'text-[#0E7C9B]' : 'text-white'}`}>
              <Globe className="w-5 h-5" />
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`p-2 rounded-lg ${isScrolled ? 'text-[#0E7C9B]' : 'text-white'}`}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#DDEDF1]">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="block w-full text-left rtl:text-right px-4 py-3 text-[#0B1A23] hover:bg-[#E8F5F8] rounded-lg transition-colors text-sm font-medium"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
