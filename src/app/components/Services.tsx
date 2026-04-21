import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Home, Sparkles, Briefcase, KeyRound, HardHat, Wind } from 'lucide-react';

export function Services() {
  const { t } = useLanguage();

  const services = [
    { icon: Home, title: t('service1'), desc: t('service1Desc') },
    { icon: Sparkles, title: t('service2'), desc: t('service2Desc') },
    { icon: Briefcase, title: t('service3'), desc: t('service3Desc') },
    { icon: KeyRound, title: t('service4'), desc: t('service4Desc') },
    { icon: HardHat, title: t('service5'), desc: t('service5Desc') },
    { icon: Wind, title: t('service6'), desc: t('service6Desc') },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <p className="text-[#0E7C9B] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">
            {t('servicesTag')}
          </p>
          <h2 className="font-['Sora'] text-4xl md:text-5xl font-bold text-[#0B1A23] mb-5 leading-tight">
            {t('servicesTitle')}
          </h2>
          <p className="text-[#52707A] text-lg leading-relaxed">
            {t('servicesText')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-[#F4FBFC] rounded-2xl p-7 hover:bg-white hover:shadow-xl hover:shadow-[#0E7C9B]/5 transition-all duration-500 border border-transparent hover:border-[#DDEDF1]"
            >
              <div className="w-14 h-14 rounded-xl bg-[#E8F5F8] text-[#0E7C9B] flex items-center justify-center mb-5 group-hover:bg-[#0E7C9B] group-hover:text-white transition-colors duration-500">
                <s.icon className="w-6 h-6" strokeWidth={1.75} />
              </div>
              <h3 className="font-['Sora'] text-xl font-bold text-[#0B1A23] mb-3">{s.title}</h3>
              <p className="text-[#52707A] text-sm leading-relaxed">{s.desc}</p>
              <div className="absolute top-7 right-7 rtl:left-7 rtl:right-auto text-[#DDEDF1] font-['Sora'] font-bold text-sm">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
