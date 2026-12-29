// ─── Portfolio Projects Data ─────────────────────────────────────────────────
export type ProjectCategory = 'web' | 'ecommerce' | 'edtech' | 'enterprise' | 'extension'

export interface ProjectImage {
  src: string
  width: number
  height: number
}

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
  solutionAr: string
  solutionEn: string
  resultAr: string
  resultEn: string
  categories: ProjectCategory[]
  tags: string[]
  liveUrl?: string
  githubUrl?: string
  wip?: boolean
  screenshot: ProjectImage
  screenshotAlt: string
  screenshots: ProjectImage[]
}

export const projects: Project[] = [
  {
    id: 'apex-fitness',
    titleAr: 'أبيكس فتنس جيم (APEX Fitness) — نظام إدارة الجيمات المتكامل',
    titleEn: 'APEX Fitness — Complete Gym Management System',
    typeAr: 'نظام إدارة متكامل · أندية رياضية',
    typeEn: 'Full Gym Management System · Memberships, POS & Attendance',
    descAr: 'نظام شامل لإدارة الجيمات والأندية الرياضية متعدد الفروع — يشمل حضور QR Code المباشر، إدارة الأعضاء والاشتراكات، التدريب الخاص (PT)، نقطة بيع المكملات (POS)، تقارير الإيراد اليومي والشهري، الموظفين والشفتات، ودعم وسائل الدفع المصرية.',
    descEn: 'A comprehensive multi-branch gym management system featuring live QR attendance, membership tracking, personal training (PT), supplements POS, daily/monthly revenue analytics, staff shifts, and Egyptian payment channels.',
    problemAr: 'تشتّت بيانات الأعضاء والاشتراكات والحضور والمبيعات اليومية بين دفاتر وملفات منفصلة صعّب متابعة الاشتراكات المنتهية وصافي الكاش.',
    problemEn: 'Member records, subscriptions, attendance, and daily sales were scattered across separate sheets, making expiring memberships and net cash hard to track.',
    solutionAr: 'نظام موحّد متعدد الفروع يجمع تسجيل الحضور بـ QR Code، نقطة بيع المكملات (POS)، التدريب الخاص، تقارير الإيراد والمصروفات، ودعم الكاش وفودافون كاش وإنستاباي وفيزا/فوري/Paymob مع واجهة عربية وإنجليزية وبحث Ctrl+K.',
    solutionEn: 'A unified multi-branch system combining QR check-in, supplements POS, personal training management, revenue & expense reports, and Cash/Vodafone Cash/InstaPay/Visa/Fawry/Paymob payments with AR/EN RTL and Ctrl+K search.',
    resultAr: '12 وحدة تشغيلية مترابطة في لوحة تحكم واحدة تمنح الإدارة رؤية لحظية لحالة الاشتراكات (السارية، المنتهية، والمنتهية خلال 7 أيام) وصافي الإيراد اليومي.',
    resultEn: '12 interconnected operational modules inside one dashboard giving management real-time visibility into active/expired/expiring memberships and daily net cash.',
    categories: ['web', 'enterprise'],
    tags: ['Gym Management', 'QR Attendance', 'POS', 'Multi-Branch', 'AR / EN'],
    screenshot: { src: '/screenshots/apex-fitness-dashboard.jpg', width: 1024, height: 535 },
    screenshotAlt: 'لوحة تحكم نظام أبيكس فتنس جيم لإدارة الأعضاء والإيراد اليومي',
    screenshots: [
      { src: '/screenshots/apex-fitness-dashboard.jpg', width: 1024, height: 535 },
      { src: '/screenshots/apex-fitness-modules.jpg', width: 1024, height: 534 },
    ],
  },
  {
    id: 'dahab-sender',
    titleAr: 'داهاب سيندر — أداة إرسال وحملات واتساب',
    titleEn: 'Dahab Sender — WhatsApp Bulk Marketing Extension',
    typeAr: 'إضافة Chrome · عطارة دهب الشيخ',
    typeEn: 'Chrome Extension · Attar Dahab Sheikh',
    descAr: 'إضافة متصفح تتيح لمتاجر عطارة دهب الشيخ إرسال العروض الترويجية للعملاء — مع حماية Anti-Spam، تأخير عشوائي، استيراد من Excel، وسجل تسليم فوري.',
    descEn: 'A Chrome extension for Attar Dahab Sheikh stores to send promotional WhatsApp campaigns with anti-spam protection, random delays, Excel import, and real-time delivery logs.',
    problemAr: 'الإرسال اليدوي لعروض المتجر إلى قوائم عملاء كبيرة عبر واتساب يستهلك وقتاً طويلاً ويعرّض الرقم للحظر عند الإرسال المتكرر السريع.',
    problemEn: 'Manually messaging large customer lists on WhatsApp took hours and risked account restrictions from rapid repetitive sends.',
    solutionAr: 'إضافة Chrome تستورد قوائم العملاء من Excel/CSV وتنفّذ الحملات على دفعات مع معرّف فريد لكل رسالة وتأخير عشوائي قابل للتخصيص وتقارير تسليم.',
    solutionEn: 'A Chrome extension that imports customer lists from Excel/CSV, batches messages with unique identifiers, applies configurable random delays, and logs delivery status.',
    resultAr: 'إدارة حملات متاجر عطارة دهب الشيخ من واجهة واحدة مع تقارير فورية توضح حالة كل رسالة (مرسلة / فاشلة) دون اعتماد على الإرسال اليدوي.',
    resultEn: 'Centralized campaign execution for Attar Dahab Sheikh stores with live per-message delivery reporting, eliminating manual copy-paste sending.',
    categories: ['extension'],
    tags: ['Chrome Extension', 'WhatsApp Automation', 'Excel / CSV'],
    screenshot: { src: '/screenshots/dahab-sender-reports.png', width: 1024, height: 919 },
    screenshotAlt: 'شاشة تقارير حملات واتساب في إضافة داهاب سيندر',
    screenshots: [
      { src: '/screenshots/dahab-sender-reports.png', width: 1024, height: 919 },
      { src: '/screenshots/dahab-sender-send.png', width: 1024, height: 872 },
    ],
  },
  {
    id: 'auticare',
    titleAr: 'أوتيكير (AutiCare)',
    titleEn: 'AutiCare — Autism Care & Treatment Platform',
    typeAr: 'منصة طبية · رعاية وعلاج التوحد',
    typeEn: 'Healthcare & Therapy Platform',
    descAr: 'منصة طبية لإدارة جلسات وعلاج أطفال التوحد وحجز مواعيد مع استشاريين متخصصين في المخ والأعصاب والتخاطب والعلاج السلوكي.',
    descEn: 'A medical platform for managing autism therapy sessions and booking appointments with pediatric neurologists, speech therapists, and behavioral specialists.',
    problemAr: 'صعوبة وصول أولياء الأمور إلى متخصصين موثوقين في علاج التوحد وتنظيم جلسات المتابعة العلاجية في مكان واحد.',
    problemEn: 'Families struggled to find verified autism specialists and coordinate recurring therapy sessions in one place.',
    solutionAr: 'منصة ويب تفاعلية تتيح تصفح الأطباء حسب التخصص وحجز الجلسات إلكترونياً ومتابعة الخطة العلاجية للطفل.',
    solutionEn: 'An interactive web platform enabling specialist discovery by discipline, online session booking, and therapy progress tracking.',
    resultAr: 'تطبيق ويب منشور ومتاح مباشرة للزوار مع مستودع كود مفتوح على GitHub يوضح جودة البناء الهندسي.',
    resultEn: 'Live deployed web application with a public GitHub repository demonstrating clean React architecture.',
    categories: ['web', 'edtech'],
    tags: ['React', 'Healthcare', 'Booking'],
    liveUrl: 'https://auticare-ruddy.vercel.app/',
    githubUrl: 'https://github.com/shahdyasser734-design/Auticare',
    screenshot: { src: '/screenshots/auticare.png', width: 1024, height: 437 },
    screenshotAlt: 'الواجهة الرئيسية لمنصة أوتيكير لرعاية وعلاج أطفال التوحد',
    screenshots: [{ src: '/screenshots/auticare.png', width: 1024, height: 437 }],
  },
  {
    id: 'awlad-khedr',
    titleAr: 'مجموعة أولاد خضر للحديد والطوب الأحمر',
    titleEn: 'Awlad Khedr Group — Industrial Leader',
    typeAr: 'منصة مؤسسية · قطاع صناعي',
    typeEn: 'Industrial Enterprise Platform',
    descAr: 'الموقع الرسمي لمجموعة أولاد خضر لتصنيع وتوريد الطوب والحديد — مزود بحاسبة أسعار ومعاينة تفاعلية ثلاثية الأبعاد للمنتجات.',
    descEn: 'Official corporate platform for Awlad Khedr Group, brick and steel manufacturers, featuring a pricing calculator and interactive 3D product inspection.',
    problemAr: 'احتياج شركة صناعية ومورّد لمشاريع كبرى إلى واجهة رقمية تعكس حجم المجموعة وتسهّل على العملاء تقدير الكميات والأسعار مبدئياً.',
    problemEn: 'An industrial supplier serving major infrastructure projects needed a digital presence reflecting its scale and helping buyers estimate pricing upfront.',
    solutionAr: 'موقع مؤسسي مبني بـ Next.js يضم عرض المنتجات، معاينة 3D تفاعلية للطوب، وحاسبة أسعار سريعة للمقاولين والعملاء.',
    solutionEn: 'A Next.js corporate platform featuring product catalogs, an interactive 3D brick viewer, and a quick pricing calculator.',
    resultAr: 'بوابة رقمية منشورة تمكّن المقاولين والعملاء من استعراض المواصفات وطلب التسعير مباشرة من الموقع.',
    resultEn: 'Published enterprise portal allowing contractors and buyers to inspect specifications and estimate orders online.',
    categories: ['web', 'enterprise'],
    tags: ['Next.js', 'Enterprise', '3D Inspection', 'Pricing Calculator'],
    liveUrl: 'https://awlad-khedr.vercel.app/',
    screenshot: { src: '/screenshots/awlad-khedr.png', width: 1024, height: 436 },
    screenshotAlt: 'الموقع الرسمي لمجموعة أولاد خضر للحديد والطوب الأحمر',
    screenshots: [{ src: '/screenshots/awlad-khedr.png', width: 1024, height: 436 }],
  },
  {
    id: 'elomran',
    titleAr: 'شركة العمران للمقاولات العامة',
    titleEn: 'El Omran General Contracting',
    typeAr: 'منصة مؤسسية · مقاولات وبنية تحتية',
    typeEn: 'Civil & Infrastructure Contracting',
    descAr: 'بوابة رقمية لشركة العمران للمقاولات العامة تستعرض أعمال البنية التحتية والاستصلاح الزراعي والأعمال المدنية والخرسانية.',
    descEn: 'A corporate portal for El Omran General Contracting showcasing infrastructure, construction, and agricultural reclamation projects.',
    problemAr: 'غياب واجهة رسمية منظمة تعرض سجل أعمال الشركة وقدراتها في مشاريع المقاولات والبنية التحتية أمام الشركاء والجهات.',
    problemEn: 'Lack of a structured official site presenting the company track record across civil contracting and infrastructure.',
    solutionAr: 'موقع تعريفي متجاوب مبني بـ React و Tailwind CSS يبرز مجالات العمل والمشاريع ووسائل التواصل المباشر.',
    solutionEn: 'A responsive React and Tailwind CSS corporate site highlighting services, completed works, and direct contact paths.',
    resultAr: 'موقع منشور يعزز الظهور المهني للشركة ويسهّل على العملاء والمطورين مراجعة ملف الأعمال عبر الإنترنت.',
    resultEn: 'Live corporate website giving prospective partners instant online access to capabilities and portfolio.',
    categories: ['web', 'enterprise'],
    tags: ['React', 'Tailwind CSS', 'Construction'],
    liveUrl: 'https://portfolio-elomran-s-projects.vercel.app',
    screenshot: { src: '/screenshots/elomran.png', width: 1024, height: 439 },
    screenshotAlt: 'موقع شركة العمران للمقاولات العامة والبنية التحتية',
    screenshots: [{ src: '/screenshots/elomran.png', width: 1024, height: 439 }],
  },
  {
    id: 'mukth',
    titleAr: 'منصة مُكث لتحفيظ القرآن الكريم',
    titleEn: 'Mukth Platform — Quran Memorization',
    typeAr: 'منصة تعليمية · تحفيظ القرآن (قيد التطوير)',
    typeEn: 'EdTech · Quran Memorization (WIP)',
    descAr: 'منصة تعليمية تفاعلية لحفظ القرآن الكريم مع معلمين مجازين من الأزهر الشريف، تشمل فصولاً افتراضية وجداول مرنة للطلاب.',
    descEn: 'An interactive Islamic EdTech platform for Quran memorization with certified Al-Azhar scholars, live classes, and flexible schedules.',
    problemAr: 'حاجة الطلاب حول العالم إلى منصة عربية واضحة تنظّم الحلقات المباشرة والجداول الدراسية مع معلمين مجازين.',
    problemEn: 'Students worldwide needed a clear Arabic-first platform organizing live Quran classes and flexible schedules.',
    solutionAr: 'تطبيق ويب عربي RTL مبني بـ React يضم عرض البرامج التعليمية وجداول الدراسة ومسارات التسجيل المباشر.',
    solutionEn: 'An Arabic RTL React web app offering structured learning tracks, flexible scheduling, and streamlined enrollment.',
    resultAr: 'نسخة أولية منشورة وقيد التطوير النشط لاستكمال الفصول المباشرة ولوحات متابعة تقدم الطلاب.',
    resultEn: 'Live working preview under active development toward full live classrooms and progress dashboards.',
    categories: ['web', 'edtech'],
    tags: ['React', 'EdTech', 'Arabic RTL'],
    liveUrl: 'https://mukth-green.vercel.app',
    wip: true,
    screenshot: { src: '/screenshots/mukth.png', width: 1024, height: 437 },
    screenshotAlt: 'الصفحة الرئيسية لمنصة مكث لتحفيظ القرآن الكريم',
    screenshots: [{ src: '/screenshots/mukth.png', width: 1024, height: 437 }],
  },
  {
    id: 'nexro',
    titleAr: 'متجر نيكسرو للمكملات الرياضية (NEXRO)',
    titleEn: 'NEXRO — Sports Supplements & Nutrition Store',
    typeAr: 'متجر إلكتروني · Shopify',
    typeEn: 'Shopify E-Commerce Store',
    descAr: 'متجر إلكتروني على Shopify لبيع المكملات الرياضية في مصر — واجهة ثنائية اللغة، تسعير بالجنيه المصري، دعم الدفع كاش أو InstaPay، وتكامل مع واتساب.',
    descEn: 'A Shopify e-commerce store for sports supplements in Egypt with bilingual navigation, EGP pricing, Cash & InstaPay support, and direct WhatsApp ordering.',
    problemAr: 'متاجر المكملات تحتاج عرض عشرات المنتجات والعلامات التجارية بوضوح مع خيارات دفع محلية (كاش وInstaPay) وتجربة شراء سريعة على الموبايل.',
    problemEn: 'Supplement stores need clear browsing across dozens of brands with local Egyptian payment options (Cash & InstaPay) and fast mobile checkout.',
    solutionAr: 'متجر Shopify مخصص بقالب Liquid متجاوب يدعم العربية والإنجليزية والتسعير بالجنيه المصري وربط الطلبات مباشرة بواتساب.',
    solutionEn: 'A custom responsive Shopify Liquid storefront supporting Arabic/English, EGP pricing, and direct WhatsApp order support.',
    resultAr: 'متجر فعلي منشور وجاهز لاستقبال الطلبات وتصفّح المنتجات من الهاتف وسطح المكتب.',
    resultEn: 'Live storefront ready for mobile and desktop browsing and order intake.',
    categories: ['ecommerce'],
    tags: ['Shopify', 'Liquid', 'E-Commerce', 'WhatsApp Support'],
    liveUrl: 'https://nexrosupplements.myshopify.com/',
    screenshot: { src: '/screenshots/nexro.png', width: 1024, height: 640 },
    screenshotAlt: 'الصفحة الرئيسية لمتجر نيكسرو للمكملات الرياضية على Shopify',
    screenshots: [
      { src: '/screenshots/nexro.png', width: 1024, height: 640 },
      { src: '/screenshots/nexro-products.jpg', width: 1024, height: 438 },
    ],
  },
]
