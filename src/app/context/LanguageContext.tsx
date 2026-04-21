import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    gallery: 'Gallery',
    contact: 'Contact',

    heroTag: 'Trusted Cleaning, Riyadh',
    heroTitle: 'Spotless Spaces, Effortless Living',
    heroSubtitle: 'Professional home and office cleaning by a team that treats every corner like it matters — because it does.',
    bookNow: 'Request a Quote',
    ourServices: 'Our Services',

    aboutTag: 'About Noor',
    aboutTitle: 'Cleaner than you remember it.',
    aboutText1: 'Noor started with one van, a small team, and a promise: leave every space brighter than we found it. Five years later, we handle apartments, villas, offices, and post-construction sites across Riyadh — and that promise hasn\'t changed.',
    aboutText2: 'We use eco-conscious products, hospital-grade equipment, and a checklist system trained staff actually follow. You see the difference the moment you walk back in.',
    aboutStat1: 'Homes cleaned',
    aboutStat2: 'Years of service',
    aboutStat3: 'Trained staff',

    servicesTag: 'What We Clean',
    servicesTitle: 'Services built around your space',
    servicesText: 'Whether it\'s a weekly touch-up or a full post-construction deep clean, we bring the same standard to every visit.',
    service1: 'Residential Cleaning',
    service1Desc: 'Weekly, bi-weekly, or one-time cleaning for apartments and villas. All surfaces, all rooms, every detail.',
    service2: 'Deep Cleaning',
    service2Desc: 'The full reset. Grease-free kitchens, sanitized bathrooms, and areas your routine cleans never reach.',
    service3: 'Office Cleaning',
    service3Desc: 'Scheduled cleaning for workspaces — desks, shared areas, glass, and restrooms kept consistently sharp.',
    service4: 'Move-In / Move-Out',
    service4Desc: 'Empty property? We\'ll leave it rental-ready or handover-ready, top to bottom, before keys change hands.',
    service5: 'Post-Construction',
    service5Desc: 'Dust, residue, paint splatter, and debris gone. We prepare newly built or renovated spaces for real living.',
    service6: 'Windows & Facades',
    service6Desc: 'Streak-free interior and exterior glass, including high-rise access with certified rope-access teams.',

    galleryTag: 'Our Work',
    galleryTitle: 'Real spaces. Real results.',

    contactTag: 'Get In Touch',
    contactTitle: 'Book your first clean',
    location: 'Location',
    locationAddress: 'Al Olaya District, Riyadh',
    hours: 'Working Hours',
    hoursTime: 'Sat – Thu: 7AM – 9PM\nFriday: 2PM – 9PM',
    phone: 'Phone',
    phoneNumber: '+966 55 123 4567',
    email: 'Email',
    emailAddress: 'hello@noorcleaning.sa',

    followUs: 'Follow Us',
    allRightsReserved: 'All rights reserved.',
  },
  ar: {
    home: 'الرئيسية',
    about: 'من نحن',
    services: 'خدماتنا',
    gallery: 'أعمالنا',
    contact: 'تواصل معنا',

    heroTag: 'خدمة تنظيف موثوقة، الرياض',
    heroTitle: 'مساحات نظيفة، حياة مريحة',
    heroSubtitle: 'تنظيف احترافي للمنازل والمكاتب من فريق يهتم بكل تفصيل — لأن التفاصيل مهمة.',
    bookNow: 'اطلب عرض سعر',
    ourServices: 'خدماتنا',

    aboutTag: 'عن نور',
    aboutTitle: 'أنظف مما تتذكره.',
    aboutText1: 'بدأت نور بشاحنة واحدة، فريق صغير، ووعد بسيط: نترك كل مساحة أنظف مما وجدناها. بعد خمس سنوات، ننظف الشقق والفلل والمكاتب ومواقع ما بعد البناء في جميع أنحاء الرياض — والوعد لم يتغير.',
    aboutText2: 'نستخدم منتجات صديقة للبيئة، ومعدات بمعايير المستشفيات، ونظام قائمة مراجعة يتبعه فريقنا المدرّب فعلياً. ستلاحظ الفرق من اللحظة التي تدخل فيها.',
    aboutStat1: 'منزل نُظّف',
    aboutStat2: 'سنوات خبرة',
    aboutStat3: 'موظف مدرّب',

    servicesTag: 'ماذا ننظف',
    servicesTitle: 'خدمات مصممة حول مساحتك',
    servicesText: 'سواء كان تنظيفاً أسبوعياً سريعاً أو تنظيفاً عميقاً بعد البناء، نقدم نفس المستوى في كل زيارة.',
    service1: 'تنظيف المنازل',
    service1Desc: 'تنظيف أسبوعي أو نصف شهري أو لمرة واحدة للشقق والفلل. كل الأسطح، كل الغرف، كل تفصيل.',
    service2: 'تنظيف عميق',
    service2Desc: 'إعادة ضبط كاملة. مطابخ خالية من الدهون، حمامات معقّمة، ومناطق لا يصلها التنظيف الروتيني.',
    service3: 'تنظيف المكاتب',
    service3Desc: 'تنظيف مجدول لمساحات العمل — المكاتب، المناطق المشتركة، الزجاج، ودورات المياه بمستوى ثابت.',
    service4: 'دخول وخروج العقارات',
    service4Desc: 'عقار فارغ؟ نجعله جاهزاً للتأجير أو التسليم، من الأعلى للأسفل، قبل انتقال المفاتيح.',
    service5: 'ما بعد البناء',
    service5Desc: 'الغبار، البقايا، رشاش الدهان، والحطام — كلها تختفي. نُجهّز المساحات الجديدة أو المُجدّدة للسكن الفعلي.',
    service6: 'الزجاج والواجهات',
    service6Desc: 'زجاج داخلي وخارجي بدون أثر، بما في ذلك الأبراج العالية بفرق معتمدة للوصول بالحبال.',

    galleryTag: 'أعمالنا',
    galleryTitle: 'مساحات حقيقية. نتائج حقيقية.',

    contactTag: 'تواصل معنا',
    contactTitle: 'احجز تنظيفك الأول',
    location: 'الموقع',
    locationAddress: 'حي العليا، الرياض',
    hours: 'ساعات العمل',
    hoursTime: 'السبت – الخميس: ٧ ص – ٩ م\nالجمعة: ٢ م – ٩ م',
    phone: 'الهاتف',
    phoneNumber: '+966 55 123 4567',
    email: 'البريد الإلكتروني',
    emailAddress: 'hello@noorcleaning.sa',

    followUs: 'تابعنا',
    allRightsReserved: 'جميع الحقوق محفوظة.',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      <div dir={language === 'ar' ? 'rtl' : 'ltr'} className={language === 'ar' ? 'font-arabic' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
