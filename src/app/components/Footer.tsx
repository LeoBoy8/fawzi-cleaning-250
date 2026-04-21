import { useLanguage } from '../context/LanguageContext';
import { Instagram, Facebook, Twitter, Sparkles } from 'lucide-react';

export function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-[#081820] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#0E7C9B] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-['Sora'] text-xl font-bold text-white">
              {language === 'ar' ? 'نور للتنظيف' : 'Noor Cleaning'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-white/40 text-sm">{t('followUs')}</span>
            {[Instagram, Facebook, Twitter].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="w-10 h-10 bg-white/5 hover:bg-[#0E7C9B] rounded-full flex items-center justify-center transition-colors"
              >
                <Icon className="w-4 h-4 text-white/70" />
              </a>
            ))}
          </div>

          <p className="text-white/40 text-sm">
            © 2026 {language === 'ar' ? 'نور للتنظيف' : 'Noor Cleaning'}. {t('allRightsReserved')}
          </p>
        </div>
      </div>
    </footer>
  );
}
