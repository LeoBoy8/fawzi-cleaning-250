import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const { t, language } = useLanguage();

  const stats = [
    { value: '2,400+', label: t('aboutStat1') },
    { value: '5', label: t('aboutStat2') },
    { value: '40+', label: t('aboutStat3') },
  ];

  return (
    <section id="about" className="py-24 bg-[#F4FBFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative order-2 lg:order-1"
          >
            <div className="overflow-hidden rounded-3xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80"
                alt="Cleaning team at work"
                className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 rtl:-left-6 rtl:right-auto w-44 bg-[#0E7C9B] rounded-2xl p-5 shadow-xl">
              <div className="text-white/70 text-xs tracking-[0.2em] uppercase mb-2">
                {language === 'en' ? 'Rating' : 'التقييم'}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-['Sora'] text-4xl font-bold text-white">4.9</span>
                <span className="text-white/70 text-sm">/ 5.0</span>
              </div>
              <div className="text-white/60 text-xs mt-1">
                {language === 'en' ? 'from 600+ clients' : 'من ٦٠٠+ عميل'}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-1 lg:order-2"
          >
            <p className="text-[#0E7C9B] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">
              {t('aboutTag')}
            </p>
            <h2 className="font-['Sora'] text-4xl md:text-5xl font-bold text-[#0B1A23] mb-6 leading-tight">
              {t('aboutTitle')}
            </h2>
            <p className="text-[#52707A] text-lg leading-relaxed mb-5">
              {t('aboutText1')}
            </p>
            <p className="text-[#52707A] text-lg leading-relaxed mb-10">
              {t('aboutText2')}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[#DDEDF1]">
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="font-['Sora'] text-3xl md:text-4xl font-bold text-[#0E7C9B]">{s.value}</div>
                  <div className="text-xs md:text-sm text-[#52707A] mt-2 leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
