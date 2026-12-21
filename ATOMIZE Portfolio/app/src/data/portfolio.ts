// ─── Portfolio Projects Data ─────────────────────────────────────────────────
export type ProjectCategory = 'web' | 'ecommerce' | 'edtech' | 'enterprise' | 'extension'

export interface Project {
  id: string
  titleAr: string
  titleEn: string
  typeAr: string
  typeEn: string
  descAr: string
  descEn: string
  problemAr: string
  problemEn: string
  resultAr: string
  resultEn: string
  categories: ProjectCategory[]
  tags: string[]
  liveUrl?: string
  githubUrl?: string
  wip?: boolean
  accentColor: string
  screenshotUrl: string
  screenshotAlt: string
  screenshots?: string[]
}

export const projects: Project[] = [
  {
    id: 'dr-iman-aqabawi',
    titleAr: 'مركز الحياة السعيدة — د. إيمان عبد الرحمن عقباوي',
    titleEn: 'Happy Life Center — Dr. Iman Abdel-Rahman Aqabawi',
    typeAr: 'منصة طبية واستشارات نفسية وسلوكية',
    typeEn: 'Medical & Psychological Counseling Platform',
    descAr: 'الموقع الرسمي لمركز الحياة السعيدة للاستشارات النفسية والسلوكية والتربوية بإدارة د. إيمان عبد الرحمن عقباوي، مع عرض التخصصات وحجز الجلسات أونلاين وفي فروع البدرشين وفيصل.',
    descEn: 'Official website for Happy Life Center for Psychological, Behavioral, and Educational Counseling, led by Dr. Iman Abdel-Rahman Aqabawi, with online and in-clinic booking for Al-Badrashein and Faisal branches.',
    problemAr: 'احتاج المركز إلى بوابة عربية واضحة تشرح تخصصات تعديل السلوك وADHD وتسهّل على أولياء الأمور اختيار نوع الجلسة والحجز.',
    problemEn: 'The center needed a clear Arabic portal explaining ADHD and behavioral therapy services and guiding parents to book the right session.',
    resultAr: 'إطلاق موقع سريع متوافق مع الموبايل يجمع الفروع والاستشارات الأونلاين في مسار حجز مباشر.',
    resultEn: 'Launched a mobile-friendly site unifying branch details and online counseling into one direct booking flow.',
    categories: ['web'],
    tags: ['React', 'Healthcare', 'Online Booking', 'Arabic RTL'],
    liveUrl: 'https://dr-iman-aqabawi.vercel.app/',
    accentColor: '#008084',
    screenshotUrl: '/screenshots/dr-iman-aqabawi.png',
    screenshotAlt: 'Happy Life Center - Dr. Iman Abdel-Rahman Aqabawi',
    screenshots: ['/screenshots/dr-iman-aqabawi.png'],
  },
  {
    id: 'dahab-sender',
    titleAr: 'داهاب سيندر — أداة إرسال وحملات واتساب',
    titleEn: 'Dahab Sender — WhatsApp Campaign Extension',
    typeAr: 'إضافة Chrome · حملات واتساب لمتاجر عطارة دهب الشيخ',
    typeEn: 'Chrome Extension · WhatsApp Tool for Attar Dahab',
    descAr: 'إضافة كروم تتيح لمتاجر عطارة دهب الشيخ إرسال العروض للعملاء مع تأخير زمني عشوائي، استيراد القوائم من ملفات Excel، وتقارير تسليم فورية.',
    descEn: 'Chrome extension built for Attar Dahab Sheikh stores to send customer offers with randomized delays, Excel/CSV list import, and delivery reports.',
    problemAr: 'إرسال العروض يدوياً لآلاف العملاء من جداول Excel كان يستهلك ساعات عمل يومياً ويفتقر لتتبع حالة التسليم.',
    problemEn: 'Manually messaging thousands of customers from Excel sheets took hours daily with no delivery tracking.',
    resultAr: 'أتمتة الإرسال على دفعات من داخل المتصفح مع استيراد مباشر من Excel وسجل فوري لحالة الرسائل.',
    resultEn: 'Automated batched sending directly in the browser with Excel import and real-time delivery logs.',
    categories: ['extension'],
    tags: ['Chrome Extension', 'WhatsApp Automation', 'Excel / CSV'],
    accentColor: '#008084',
    screenshotUrl: '/screenshots/dahab-sender-reports.png',
    screenshotAlt: 'Dahab Sender - WhatsApp Campaign Dashboard & Reports',
    screenshots: ['/screenshots/dahab-sender-reports.png', '/screenshots/dahab-sender-send.png'],
  },
  {
    id: 'auticare',
    titleAr: 'أوتيكير (AutiCare)',
    titleEn: 'AutiCare — Autism Care & Therapy Platform',
    typeAr: 'منصة طبية · حجز جلسات رعاية التوحد',
    typeEn: 'Healthcare · Autism Therapy Booking Platform',
    descAr: 'منصة لحجز جلسات علاج وتأهيل أطفال التوحد مع متخصصين في المخ والأعصاب والتخاطب والعلاج السلوكي، مع متابعة الخطة العلاجية.',
    descEn: 'Platform for booking autism therapy sessions with pediatric neurologists, speech therapists, and behavioral specialists, with session tracking.',
    problemAr: 'صعوبة تنسيق المواعيد بين الأسر والمتخصصين في التخاطب والعلاج السلوكي ومتابعة تقدم الحالة في مكان واحد.',
    problemEn: 'Families struggled to coordinate schedules across speech, neurology, and behavioral specialists in one place.',
    resultAr: 'منصة موحدة لحجز الجلسات ومتابعة الخطة العلاجية بواجهة واضحة ومتاحة عبر الويب.',
    resultEn: 'Unified web platform for booking specialists and tracking therapy progress.',
    categories: ['web', 'edtech'],
    tags: ['React', 'Healthcare', 'Doctor Booking'],
    liveUrl: 'https://auticare-ruddy.vercel.app/',
    githubUrl: 'https://github.com/shahdyasser734-design/Auticare',
    accentColor: '#3580E6',
    screenshotUrl: '/screenshots/auticare.png',
    screenshotAlt: 'AutiCare - Autism Care Specialists Platform',
    screenshots: ['/screenshots/auticare.png'],
  },
  {
    id: 'awlad-khedr',
    titleAr: 'مجموعة أولاد خضر للحديد والطوب الأحمر',
    titleEn: 'Awlad Khedr Group — Brick & Steel',
    typeAr: 'موقع شركة صناعية وتوريد مواد بناء',
    typeEn: 'Industrial Manufacturing & Supply Website',
    descAr: 'الموقع الرسمي لمجموعة أولاد خضر لتصنيع وتوريد الطوب والحديد، يتضمن كتالوج المنتجات وحاسبة كميات وأسعار للمقاولين.',
    descEn: 'Official website for Awlad Khedr Group (brick and steel manufacturing and supply), featuring product catalogs and an interactive quantity/pricing calculator.',
    problemAr: 'المقاولون يحتاجون طريقة سريعة لمعرفة مواصفات المنتجات وحساب الكميات المطلوبة قبل طلب التسعير.',
    problemEn: 'Contractors needed a quick way to check material specifications and estimate quantities before requesting a quote.',
    resultAr: 'موقع مؤسسي سريع يضم كتالوج المنتجات وحاسبة كميات تفاعلية للمقاولين.',
    resultEn: 'Fast corporate website featuring full product catalogs and an interactive contractor calculator.',
    categories: ['web', 'enterprise'],
    tags: ['Next.js', 'Industrial', 'Pricing Calculator'],
    liveUrl: 'https://awlad-khedr.vercel.app/',
    accentColor: '#008084',
    screenshotUrl: '/screenshots/awlad-khedr.png',
    screenshotAlt: 'Awlad Khedr Group - Industrial Brick & Steel Enterprise',
    screenshots: ['/screenshots/awlad-khedr.png'],
  },
  {
    id: 'elomran',
    titleAr: 'شركة العمران للمقاولات العامة',
    titleEn: 'El Omran General Contracting',
    typeAr: 'موقع تعريفي لشركة مقاولات وبنية تحتية',
    typeEn: 'Civil & Infrastructure Contracting Website',
    descAr: 'موقع تعريفي لشركة العمران للمقاولات العامة يعرض سابقة الأعمال في البنية التحتية والاستصلاح الزراعي والأعمال الخرسانية.',
    descEn: 'Corporate website for El Omran General Contracting showcasing completed infrastructure, civil works, and land reclamation projects.',
    problemAr: 'الشركة احتاجت ملفاً رقمياً منظماً يعرض سابقة الأعمال للجهات الرسمية وشركاء التطوير.',
    problemEn: 'The company needed an organized digital profile presenting completed civil works to institutional partners.',
    resultAr: 'بوابة تعريفية ثنائية اللغة تعرض القطاعات والمشاريع المنفذة بوضوح.',
    resultEn: 'Clean bilingual corporate portal presenting sectors and delivered projects.',
    categories: ['web', 'enterprise'],
    tags: ['React', 'Tailwind CSS', 'Construction'],
    liveUrl: 'https://portfolio-elomran-s-projects.vercel.app',
    accentColor: '#008084',
    screenshotUrl: '/screenshots/elomran.png',
    screenshotAlt: 'El Omran Contracting - General Contracting & Infrastructure',
    screenshots: ['/screenshots/elomran.png'],
  },
  {
    id: 'mukth',
    titleAr: 'منصة مُكث لتحفيظ القرآن الكريم',
    titleEn: 'Mukth Platform — Quran Memorization',
    typeAr: 'منصة تعليمية تفاعلية (EdTech)',
    typeEn: 'Interactive EdTech Platform',
    descAr: 'منصة تعليمية لحفظ القرآن الكريم مع معلمين مجازين، تضم فصولاً افتراضية وجداول دراسية مرنة ومتابعة للطلاب.',
    descEn: 'Islamic EdTech platform for Quran memorization with certified teachers, live virtual classes, study schedules, and student progress tracking.',
    problemAr: 'تنظيم الحلقات المباشرة ومتابعة جداول الحفظ للطلاب عن بُعد بواجهة عربية سهلة.',
    problemEn: 'Organizing live memorization circles and student schedules remotely with a clear Arabic interface.',
    resultAr: 'منصة تعليمية قيد التطوير تضم جدولة الفصول ومتابعة تقدم الطلاب.',
    resultEn: 'EdTech platform in active development with class scheduling and student progress tracking.',
    categories: ['web', 'edtech'],
    tags: ['React', 'EdTech', 'Arabic RTL'],
    liveUrl: 'https://mukth-green.vercel.app',
    wip: true,
    accentColor: '#008084',
    screenshotUrl: '/screenshots/mukth.png',
    screenshotAlt: 'Mukth Platform - Quran Memorization EdTech',
    screenshots: ['/screenshots/mukth.png'],
  },
  {
    id: 'nexro',
    titleAr: 'متجر نيكسرو للمكملات الرياضية (NEXRO)',
    titleEn: 'NEXRO — Sports Supplements Store',
    typeAr: 'متجر إلكتروني على Shopify',
    typeEn: 'Shopify E-Commerce Store',
    descAr: 'متجر إلكتروني للمكملات الرياضية في مصر على Shopify، يضم أكثر من 40 منتجاً بتسعير بالجنيه المصري، وخيارات دفع كاش أو InstaPay، وطلب مباشر عبر واتساب.',
    descEn: 'Shopify e-commerce store for sports supplements in Egypt featuring 40+ products, EGP pricing, Cash & InstaPay checkout, and direct WhatsApp ordering.',
    problemAr: 'تجهيز متجر مكملات في مصر يدعم الجنيه المصري والدفع عبر InstaPay أو عند الاستلام مع الطلب السريع عبر واتساب.',
    problemEn: 'Launching a supplement store in Egypt supporting EGP pricing, InstaPay/COD checkout, and quick WhatsApp ordering.',
    resultAr: 'إطلاق متجر Shopify يضم أكثر من 40 منتجاً مع تجربة شراء متكاملة للسوق المصري.',
    resultEn: 'Launched a Shopify storefront with 40+ products tailored for Egyptian shoppers.',
    categories: ['ecommerce'],
    tags: ['Shopify', 'Liquid', 'E-Commerce', 'WhatsApp Support'],
    liveUrl: 'https://nexrosupplements.myshopify.com/',
    accentColor: '#008084',
    screenshotUrl: '/screenshots/nexro.png',
    screenshotAlt: 'NEXRO Supplements - Shopify E-Commerce Store',
    screenshots: ['/screenshots/nexro.png', '/screenshots/nexro-products.jpg'],
  },
]
