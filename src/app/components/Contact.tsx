import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export function Contact() {
  const { t, language } = useLanguage();

  const contactInfo = [
    { icon: MapPin, title: t('location'), detail: t('locationAddress') },
    { icon: Clock, title: t('hours'), detail: t('hoursTime') },
    { icon: Phone, title: t('phone'), detail: t('phoneNumber') },
    { icon: Mail, title: t('email'), detail: t('emailAddress') },
  ];

  return (
    <section id="contact" className="py-24 bg-[#0B3D4A] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 -left-24 w-96 h-96 bg-[#0E7C9B] rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-24 w-96 h-96 bg-[#FBBF24] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#FBBF24] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">
            {t('contactTag')}
          </p>
          <h2 className="font-['Sora'] text-4xl md:text-5xl font-bold text-white">
            {t('contactTitle')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#FBBF24]/15 rounded-xl mb-4">
                <item.icon className="w-5 h-5 text-[#FBBF24]" />
              </div>
              <h3 className="text-white font-['Sora'] font-semibold mb-2 text-sm tracking-wide">{item.title}</h3>
              <p className="text-white/70 text-sm whitespace-pre-line leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="rounded-3xl overflow-hidden h-64 md:h-80 bg-white/5 backdrop-blur border border-white/10"
        >
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-[#FBBF24]/60 mx-auto mb-3" />
              <p className="text-white/50 text-sm">
                {language === 'en' ? 'Interactive map would be embedded here' : 'سيتم تضمين خريطة تفاعلية هنا'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
