import { Project, SkillCategory, ExperienceItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Ehab Ahmed Saber',
  nameAr: 'إيهاب أحمد صابر',
  role: 'Senior Flutter Developer',
  roleAr: 'مطور تطبيقات فلاتر أول (Senior Flutter Developer)',
  company: 'CyberCode for Software & Digital Marketing',
  companyAr: 'شركة CyberCode للبرمجة والتسويق الإلكتروني',
  tagline: 'Senior Flutter Developer with 4+ years of experience crafting high-performance, responsive cross-platform mobile apps using Clean Architecture, MVVM, and versatile State Management (BLoC, Provider, Riverpod, GetX).',
  taglineAr: 'مطور تطبيقات فلاتر أول (Senior Flutter Developer) بخبرة أكثر من 4 سنوات في بناء وتطوير تطبيقات أندرويد و iOS حديثة وعالية الأداء بمعمارية Clean Architecture ونمط MVVM ومختلف حلول إدارة الحالة (BLoC, Provider, Riverpod, GetX).',
  email: 'ehabahmedelsheikh@gmail.com',
  phone: '01025273191',
  phoneFormatted: '+20 102 527 3191',
  github: 'https://github.com/EhabAhmedSaber',
  linkedin: 'https://www.linkedin.com/in/ehabahmedsaber',
  whatsapp: 'https://wa.me/201025273191',
  location: 'Cairo, Egypt (Available Globally / Remote & Relocation)',
  locationAr: 'القاهرة، مصر (متاح للعمل عن بُعد وللانتقال دولياً)',
  yearsExperience: '4+',
  completedProjects: '20+',
  cleanCodeScore: '100%',
  framerateScore: '60 FPS',
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'tamkeen-app',
    title: 'Tamkeen App (تمكين)',
    titleAr: 'تطبيق تمكين التعليمي والمحاكاة الرقمية',
    category: 'Enterprise & Gov',
    shortDesc: 'A mission-critical digital inclusion platform simulating 10 governmental & public Saudi applications with 58 interactive workflows.',
    shortDescAr: 'منصة تعليمية ومحاكاة تفاعلية شاملة لـ 10 تطبيقات حكومية وخدمية سعودية بواقع 58 خدمة تفاعلية لكبار السن والمبتدئين.',
    fullDesc: 'Tamkeen is a pioneering mobile application engineered with Flutter to bridge the digital divide in Saudi Arabia. It provides fully safe, interactive sandbox simulations mirroring real-life official apps (Tawakkalna, Absher, Nafath, Najiz, Sehhaty, WhatsApp, etc.). Features an intelligent AI guide ("Rafiqi") with voice assistance and a full administrative dashboard synchronized in real-time with Firebase Firestore.',
    fullDescAr: 'تمكين هو تطبيق جوال متقدم مبني بإطار عمل Flutter لكسر الفجوة الرقمية وتمكين كبار السن من استخدام الخدمات الرقمية الحكومية والخدمية (توكلنا، أبشر، نفاذ، ناجز، صحتي، واتساب، بنك الراجحي). يضم محاكاة تفاعلية كاملة، ومساعد ذكي رفيقي بالصوت والدردشة، مع لوحة تحكم إدارية متصلة لحظياً بـ Firebase Firestore.',
    tags: ['Flutter', 'Dart', 'Clean Architecture', 'BLoC / Cubit', 'Firebase Firestore', 'AI Assistant', 'Interactive Simulation'],
    features: [
      'Simulates 10 Saudi public applications across 58 end-to-end interactive scenarios',
      'Multi-modal learning: HD video guides, step-by-step interactive walk-throughs, zoomable visual assets',
      'Rafiqi (رفيقي) Smart AI Assistant with chat guidance and voice synthesis',
      'Real-time Admin Dashboard for dynamic curriculum updates and asset sync',
      'Clean Architecture with feature-first modular decomposition'
    ],
    featuresAr: [
      'محاكاة تفاعلية كاملة لـ 10 تطبيقات رئيسية عبر 58 سيناريو خدمي حقيقي',
      'تنوع أساليب التعلم: فيديوهات عالية الدقة، شروحات خطوة بخطوة، صور تفاعلية مكبرة',
      'المساعد الذكي (رفيقي) لدعم وتوجيه المتعلمين بالصوت والدردشة الفورية',
      'لوحة تحكم إدارية متزامنة لحظياً مع Firebase Firestore لإدارة الدروس والمحتوى',
      'مبني بالكامل وفق معايير Clean Architecture وبنية كود عالية الجودة'
    ],
    metrics: [
      { label: 'Supported Apps', labelAr: 'التطبيقات المدعومة', value: '10' },
      { label: 'Interactive Services', labelAr: 'خدمات المحاكاة', value: '58' },
      { label: 'UI Frame Rate', labelAr: 'معدل الإطارات', value: '60 FPS' },
    ],
    githubUrl: 'https://github.com/EhabAhmedSaber/tamkeen_app',
    iconName: 'ShieldCheck',
    gradient: 'from-blue-600 via-cyan-500 to-teal-400',
    featured: true
  },
  {
    id: 'masar-app',
    title: 'Masar Educational App (مسار)',
    titleAr: 'تطبيق مسار التعليمي الذكي',
    category: 'AI & Educational',
    shortDesc: 'Comprehensive e-learning application featuring real-time LaTeX math rendering, timed adaptive quizzes, and clean state handling.',
    shortDescAr: 'تطبيق تعليمي متطور لدعم طلاب الثانوية والجامعات بمحرك متقدم لصيغ الرياضيات والفيزياء LaTeX، واختبارات تفاعلية بوقت محدد.',
    fullDesc: 'Masar delivers an ultra-smooth learning ecosystem engineered with Flutter & BLoC/Cubit. It integrates complex mathematical formula rendering (fractions, exponents, matrices) with zero lag, countdown exam timers with state preservation, dynamic lesson unlocking algorithms, and exhaustive automated test suites.',
    fullDescAr: 'مسار هو تطبيق تعليمي ذكي مصمم لتقديم أفضل تجربة لطلاب المدارس والجامعات. يحتوي على محرك مخصص لمعالجة المعادلات الرياضية والفيزيائية المعقدة (LaTeX)، نظام امتحانات تفاعلية مع عد تنازلي وحفظ للحالات، خوارزمية فتح الدروس المتسلسلة، وتغطية اختبارات برمجية شاملة.',
    tags: ['Flutter', 'Dart', 'LaTeX Engine', 'Clean Architecture', 'Bloc / Cubit', 'Automated Testing', 'UI Animation'],
    features: [
      'Native LaTeX mathematical & scientific equation parser and renderer',
      'Real-time exam countdown system with background state persistence',
      'Interactive video lesson player with speed control and progress persistence',
      'Course prerequisite engine with sequential level progression',
      'Full unit & cubit test coverage validating business rules'
    ],
    featuresAr: [
      'محرك متقدم لعرض المعادلات والصيغ الرياضية والعلمية بدقة عالية بدون تأخير',
      'نظام امتحانات تفاعلي بمؤقت زمني ذكي يحفظ تقدم الطالب حتى في حال انقطاع التطبيق',
      'مشغل فيديو تفاعلي مع التحكم في سرعة العرض وحفظ التقدم التلقائي',
      'خوارزمية تسلسل فتح المستويات والمحاضرات طبقاً لأداء الطالب',
      'تغطية اختبارات برمجية كاملة لمنطق الـ Cubit وحالات النجاح والخطأ'
    ],
    metrics: [
      { label: 'Test Coverage', labelAr: 'تغطية الاختبارات', value: '95%+' },
      { label: 'Math Rendering Lag', labelAr: 'سرعة معالجة المعادلات', value: '<16ms' },
      { label: 'Crash Rate', labelAr: 'معدل الاستقرار', value: '0.0%' },
    ],
    githubUrl: 'https://github.com/EhabAhmedSaber/masar_app',
    iconName: 'GraduationCap',
    gradient: 'from-purple-600 via-indigo-500 to-blue-500',
    featured: true
  },
  {
    id: 'task-manager-app',
    title: 'Task Manager Pro (Clean Arch)',
    titleAr: 'تطبيق إدارة المهام والمشاريع الاحترافي',
    category: 'Clean Architecture',
    shortDesc: 'Production-ready offline-first productivity app with Hive DB, Dio networking, Mocktail testing, and split-per-abi optimization.',
    shortDescAr: 'تطبيق لإدارة المهام والمشاريع يعمل بدون إنترنت Offline-first باستخدام قاعدة بيانات Hive وDio وهندسة برمجية صارمة.',
    fullDesc: 'A showcase of senior mobile engineering craftsmanship: built from the ground up using strict Clean Architecture (Data, Domain, Presentation) combined with Feature-First packaging. Features instant local caching via Hive, custom Dio network interceptors, dark mode aesthetic, full bloc_test test suites, and 65% smaller APK sizes using split-per-abi compilation.',
    fullDescAr: 'نموذج احترافي لمعايير هندسة البرمجيات المتقدمة: مبني بمعمارية Clean Architecture مع فصل تام للطبقات، تخزين محلي فائق السرعة عبر Hive، شبكات مؤمنة باستخدام Dio Interceptors، دعم الوضع الليلي الداكن، واختبارات شاملة عبر Mocktail مع تقليص حجم الـ APK بنسبة 65%.',
    tags: ['Flutter', 'Hive DB', 'Clean Architecture', 'Dio HTTP', 'Bloc Test', 'Mocktail', 'Offline-First'],
    features: [
      'Strict separation of Domain, Data, and Presentation layers',
      'Ultra-fast local caching with Hive NoSQL embedded engine',
      'Offline-first synchronization with resilient conflict handling',
      'Comprehensive Mocktail unit & BLoC state verification tests',
      'Split-per-ABI build output yielding ultra-lightweight ~12MB APKs'
    ],
    featuresAr: [
      'فصل صارم بين طبقات الأعمال Domain، البيانات Data، والواجهة Presentation',
      'تخزين محلي فائق السرعة بدون استهلاك للبطارية عبر محرك Hive المدمج',
      'مزامنة تعمل دون انترنت مع معالجة ذكية للأخطاء وحفظ التعديلات',
      'حزمة اختبارات شاملة تغطي كافة تدفقات الحالات والاعتماديات باستخدام Mocktail',
      'بناء إنتاج متقدم بنظام Split-per-ABI يقلل حجم التطبيق إلى 12 ميجابايت فقط'
    ],
    metrics: [
      { label: 'APK Size', labelAr: 'حجم ملف الـ APK', value: '~12 MB' },
      { label: 'Offline Speed', labelAr: 'سرعة القراءة المحلية', value: '<5ms' },
      { label: 'Code Health', labelAr: 'معيار جودة الكود', value: 'Grade A' },
    ],
    githubUrl: 'https://github.com/EhabAhmedSaber/task_manager_app',
    iconName: 'CheckSquare',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    featured: true
  },
  {
    id: 'movies-app',
    title: 'Movies & Cinema Explorer',
    titleAr: 'تطبيق استكشاف الأفلام والسينما العالمية',
    category: 'Clean Architecture',
    shortDesc: 'Dynamic cinema discovery app with RESTful API integration, infinite scrolling pagination, and interactive trailer playback.',
    shortDescAr: 'تطبيق لمتابعة وتصفح أحدث الأفلام والمسلسلات مع استهلاك لحظي لـ REST API وتصفح لا نهائي مع كاش للصور.',
    fullDesc: 'Consumes TMDB APIs with optimized caching headers and dynamic pagination. Features hero animations, shimmer skeleton loaders, search debounce, and fluid trailer preview modals.',
    fullDescAr: 'استهلاك متقدم لواجهات TMDB مع تصفية ديناميكية، تحميل لا نهائي وسريع للبيانات، تأثيرات بصرية وانتقالات Hero سلسة بين الشاشات مع وضع حفظ البيانات المؤقتة.',
    tags: ['Flutter', 'REST API', 'Infinite Scroll', 'Shimmer Loading', 'State Management'],
    features: [
      'Real-time movie trending feed & multi-filter search',
      'Debounced live search with instantaneous result preview',
      'Smooth Hero widget transitions and shimmer loading states',
      'Comprehensive error boundary & network recovery handlers'
    ],
    featuresAr: [
      'تغذية لحظية لأحدث الأفلام وقوائم المشاهدة مع فلاتر حسب التصنيف',
      'بحث لحظي مع تقنية Debounce لتفادي استنزاف الـ API',
      'انتقالات Hero سلسة بين بطاقة الفيلم وشاشة التفاصيل مع Shimmer Effect',
      'معالجة استثنائية لأخطاء الشبكة وانقطاع الاتصال'
    ],
    metrics: [
      { label: 'Response Time', labelAr: 'زمن الاستجابة', value: '<120ms' },
      { label: 'Smoothness', labelAr: 'نعومة الواجهات', value: '60 FPS' },
      { label: 'API Endpoints', labelAr: 'النقاط البرمجية', value: '12+' },
    ],
    githubUrl: 'https://github.com/EhabAhmedSaber/Movies-app',
    iconName: 'Film',
    gradient: 'from-rose-500 via-pink-600 to-red-500'
  },
  {
    id: 'carify-app',
    title: 'Carify / Auto E-Commerce',
    titleAr: 'تطبيق كاريفاي للتجارة والخدمات',
    category: 'E-Commerce',
    shortDesc: 'Modern mobile commerce experience with catalog management, real-time cart state, and streamlined checkout.',
    shortDescAr: 'تطبيق تجارة إلكترونية متكامل للسيارات ومستلزماتها مع سلة شراء لحظية وتدفق دفع منظم وسلس.',
    fullDesc: 'Modern e-commerce architecture supporting dynamic category filtering, persistent cart state across sessions, interactive item quantity steppers, and validation-ready checkout screens.',
    fullDescAr: 'واجهة تجارة إلكترونية متطورة تدعم الفلترة المتقدمة، حفظ حالة السلة بشكل دائم، حسابات الضرائب والشحن، وتجربة إتمام طلب سلسة للغاية.',
    tags: ['Flutter', 'E-Commerce', 'Cart Management', 'Clean UI', 'State Flow'],
    features: [
      'Reactive cart management with immediate price calculation',
      'Search by category, price range, and attributes',
      'Animated order confirmation flow with celebration micro-interactions',
      'Clean modular folder organization for rapid scaling'
    ],
    featuresAr: [
      'إدارة تفاعلية لسلة المشتريات مع تحديث فوري للمجاميع والخصومات',
      'بحث وفلترة ذكية حسب التصنيف والماركة والأسعار',
      'شاشات تأكيد الطلب مصحوبة بتأثيرات حركية جذابة',
      'هيكلية برمجية منظمة قابلة للتوسع والتطوير السريع'
    ],
    metrics: [
      { label: 'Checkout Steps', labelAr: 'خطوات الشراء', value: '2 Steps' },
      { label: 'Cart Latency', labelAr: 'سرعة تحديث السلة', value: 'Instant' },
      { label: 'State Sync', labelAr: 'مزامنة الحالة', value: '100%' },
    ],
    githubUrl: 'https://github.com/EhabAhmedSaber/carify',
    iconName: 'ShoppingBag',
    gradient: 'from-amber-500 via-orange-600 to-red-500'
  },
  {
    id: 'store-app',
    title: 'Digital Electronics Store',
    titleAr: 'متجر الإلكترونيات الذكي',
    category: 'E-Commerce',
    shortDesc: 'Clean aesthetic electronics store with dynamic product catalog, discount calculations, and seamless navigation.',
    shortDescAr: 'متجر إلكترونيات بأحدث أساليب التصميم والتنقل، مع حساب الخصومات واستعراض المواصفات بدقة.',
    fullDesc: 'Engineered with Flutter focusing on responsive layout across various phone aspect ratios and tablets. Features dynamic badge indicators, detailed specs drawer, and smooth hero transitions.',
    fullDescAr: 'تطبيق متجر إلكترونيات متجاوب مع جميع أحجام الشاشات والهواتف، يبرز مواصفات الأجهزة مع نظام تقييمات وعروض ترويجية تفاعلية.',
    tags: ['Flutter', 'Responsive UI', 'Electronics Store', 'State Management'],
    features: [
      'Responsive design adapting across diverse screen sizes',
      'Detailed product spec sheet with expandable cards',
      'Favorite wishlist with local state management',
      'Light & dark dynamic theme styling'
    ],
    featuresAr: [
      'تصميم متجاوب بالكامل يتكيف مع شاشات الهواتف والأجهزة اللوحية',
      'شاشة مواصفات تقنية تفصيلية مع بطاقات قابلة للتوسيع والتفاعل',
      'قائمة المفضلة مع حفظ محلي لحظي للمنتجات المختارة',
      'دعم كامل للوضعين الداكن والفاتح بتناسق عالي'
    ],
    metrics: [
      { label: 'Supported Devices', labelAr: 'الأجهزة المدعومة', value: 'Phone & Tab' },
      { label: 'Render Speed', labelAr: 'سرعة العرض', value: '60 FPS' },
      { label: 'User Rating', labelAr: 'تقييم التجربة', value: '4.9/5' },
    ],
    githubUrl: 'https://github.com/EhabAhmedSaber/Store-app',
    iconName: 'Smartphone',
    gradient: 'from-cyan-500 via-blue-600 to-indigo-700'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Mobile & Framework',
    titleAr: 'تطوير الهواتف وإطار العمل',
    icon: 'Smartphone',
    skills: [
      { name: 'Flutter SDK (3.x)', level: 98, description: 'Custom widgets, RenderObjects, animations, slivers, responsive layouts', descriptionAr: 'بناء واجهات متقدمة، رسوم متحركة، Slivers، وتصميم متجاوب', highlight: true },
      { name: 'Dart Language (3.x)', level: 95, description: 'Null safety, records, patterns, isolates, asynchronous programming, streams', descriptionAr: 'برمجة غير متزامنة، معالجة Streams، وأنماط Dart 3 الحديثة', highlight: true },
      { name: 'Android / Native Bridge', level: 85, description: 'Platform channels, Gradle configurations, native splash & permissions', descriptionAr: 'قنوات الاتصال الأصلية Platform Channels، وضبط Gradle والصلاحيات' },
      { name: 'Cross-Platform UI/UX', level: 95, description: 'Pixel-perfect Material 3 & Cupertino adaptation, fluid micro-interactions', descriptionAr: 'مطابقة دقيقة لتصميمات Figma و Material 3 وتفاعلات ناعمة' }
    ]
  },
  {
    title: 'Architecture & Engineering',
    titleAr: 'الهندسة المعمارية وأنماط التصميم',
    icon: 'Layers',
    skills: [
      { name: 'Clean Architecture & MVVM', level: 98, description: 'Decoupled presentation, domain, and data layers with MVVM reactive data binding', descriptionAr: 'فصل طبقات العرض ومجال الأعمال والبيانات مع تطبيق نمط MVVM للربط التفاعلي', highlight: true },
      { name: 'SOLID Principles & OOP', level: 95, description: 'Decoupled, modular, highly maintainable, and enterprise-grade codebases', descriptionAr: 'كتابة كود معياري، قابل لإعادة الاستخدام والصيانة بأعلى المعايير' },
      { name: 'Design Patterns', level: 94, description: 'Repository, Factory, Singleton, Observer, Adapter, Dependency Injection (GetIt)', descriptionAr: 'تطبيق نماذج التصميم المعيارية كـ Repository و DI و Observer' },
      { name: 'Feature-First Modularity', level: 96, description: 'Autonomous feature modules enabling enterprise scalability and team collaboration', descriptionAr: 'تقسيم المشروع لموديولات مستقلة لكل ميزة لتسهيل العمل الجماعي والتوسع' }
    ]
  },
  {
    title: 'State Management',
    titleAr: 'إدارة الحالة (State Management)',
    icon: 'Cpu',
    skills: [
      { name: 'BLoC & Cubit (flutter_bloc)', level: 98, description: 'Predictable unidirectional data flows, reactive state transformation, clean events', descriptionAr: 'التدفق الأحادي للبيانات، إدارة الحالات التفاعلية، ومعالجة الأحداث باحترافية', highlight: true },
      { name: 'Provider', level: 94, description: 'Context-based dependency dispatch and lightweight state listening', descriptionAr: 'إدارة حالة خفيفة وتوزيع الاعتماديات بكفاءة عالية' },
      { name: 'Riverpod', level: 92, description: 'Compile-safe providers, auto-dispose, family scoping and reactive state', descriptionAr: 'إدارة حالة آمنة برمجياً مع دعم الـ Scoping والتخلص التلقائي' },
      { name: 'GetX', level: 92, description: 'High-velocity reactive state management, route navigation, and dependency injection', descriptionAr: 'إدارة حالة سريعة وتفاعلية مع التحكم الكامل في التنقل والاعتماديات' }
    ]
  },
  {
    title: 'Storage, APIs & Backend',
    titleAr: 'التخزين، الشبكات والسحابة',
    icon: 'Database',
    skills: [
      { name: 'Hive DB (Offline-First)', level: 95, description: 'Ultra-fast binary local NoSQL storage, custom TypeAdapters, encryption', descriptionAr: 'تخزين محلي ثنائي فائق السرعة، تشفير وتخصيص محولات النوع', highlight: true },
      { name: 'Dio & RESTful Networking', level: 96, description: 'Automated interceptors, JWT refresh flow, error transformers, cancellation tokens', descriptionAr: 'معترضو الطلبات التلقائية، تجديد التوكنات، وإلغاء الطلبات بكفاءة' },
      { name: 'Firebase Ecosystem', level: 92, description: 'Cloud Firestore, Authentication, Cloud Storage, Push Notifications (FCM)', descriptionAr: 'قواعد بيانات سحابية لحظية، مصادقة مستخدمين، وإشعارات دفع' },
      { name: 'SharedPreferences & Secure Storage', level: 94, description: 'Session tokens, user preferences, hardware-backed keystore integration', descriptionAr: 'حفظ تفضيلات المستخدم والتوكنات الحساسة بأعلى درجات الأمان' }
    ]
  },
  {
    title: 'Quality, Testing & DevOps',
    titleAr: 'الجودة، الاختبارات و DevOps',
    icon: 'Activity',
    skills: [
      { name: 'BLoC & Unit Testing', level: 92, description: 'bloc_test, mocktail, use case verification, domain contract testing', descriptionAr: 'اختبارات دقيقة لتدفق الحالات وحالات النجاح والفشل باستخدام mocktail', highlight: true },
      { name: 'App Optimization & Profiling', level: 94, description: 'Flutter DevTools, memory leak triage, CPU profiling, 60fps frame budgeting', descriptionAr: 'فحص استهلاك الذاكرة والمعالج، التخلص من الـ Jank وضمان 60 إطار' },
      { name: 'Split-per-ABI & ProGuard', level: 95, description: 'App bundling, R8 tree-shaking, shrinking APK size by up to 60%', descriptionAr: 'تقليص حجم ملفات التثبيت عبر R8 و Split-per-ABI لضمان خفة التطبيق' },
      { name: 'Git & Agile Collaboration', level: 95, description: 'Gitflow, trunk-based development, semantic commits, PR code reviews', descriptionAr: 'إدارة الإصدارات، الفروع، ومراجعة الأكواد وفق أفضل الممارسات' }
    ]
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    period: 'May 2026 - Present',
    periodAr: 'مايو 2026 - حتى الآن',
    role: 'Flutter Developer',
    roleAr: 'مطور تطبيقات فلاتر (Flutter Developer)',
    company: 'CyberCode for Software & Digital Marketing',
    companyAr: 'شركة CyberCode للبرمجة والتسويق الإلكتروني',
    location: 'Egypt',
    locationAr: 'مصر',
    bullets: [
      'Engineering and delivering scalable, high-performance cross-platform Flutter applications for Android and iOS using Clean Architecture and MVVM.',
      'Developing dynamic mobile features integrating RESTful APIs, Firebase cloud services, real-time push notifications, and local caching.',
      'Implementing robust state management across client applications using BLoC, Cubit, Provider, and GetX based on project requirements.',
      'Collaborating closely with UI/UX designers and backend engineers to convert design systems into fluid, responsive mobile interfaces.',
      'Ensuring high code quality, clean architecture adherence, and performance optimization for 60 FPS transitions.'
    ],
    bulletsAr: [
      'تطوير وبناء تطبيقات جوال متكاملة وعالية الأداء لنظامي Android و iOS باستخدام إطار عمل Flutter ومعمارية Clean Architecture ونمط MVVM.',
      'ربط واجهات RESTful APIs، وخدمات Firebase السحابية، والإشعارات اللحظية، وتخزين البيانات المحلي بكفاءة عالية.',
      'تطبيق حلول إدارة حالة مرنة واحترافية باستخدام BLoC و Cubit و Provider و GetX بما يتناسب مع متطلبات كل مشروع.',
      'التعاون الوثيق مع مصممي الواجهات UI/UX وفرق الباك إند لتحويل التصاميم إلى واجهات تفاعلية متجاوبة وسلسة.',
      'تحسين أداء واستقرار التطبيقات وضمان كود نظيف وسرعة عرض فائقة بمعدل 60 إطار بالثانية.'
    ],
    technologies: ['Flutter', 'Dart', 'MVVM', 'Clean Architecture', 'BLoC', 'Provider', 'GetX', 'REST API', 'Firebase']
  },
  {
    period: 'Aug 2023 - May 2026',
    periodAr: 'أغسطس 2023 - مايو 2026',
    role: 'Flutter Developer',
    roleAr: 'مطور تطبيقات فلاتر (Flutter Developer)',
    company: 'HappyPrograms',
    companyAr: 'شركة HappyPrograms للبرمجيات',
    location: 'Egypt',
    locationAr: 'مصر',
    bullets: [
      'Developed 8+ feature-rich commercial and consumer mobile applications with responsive Material 3 and Cupertino interfaces.',
      'Architected offline-first mobile solutions using Hive NoSQL database and secure cached storage for seamless offline access.',
      'Integrated complex RESTful APIs with automated Dio interceptors, error fallback banners, and bearer token refreshing flows.',
      'Designed and executed interactive custom animations, page route transitions, and tested components with Mocktail.'
    ],
    bulletsAr: [
      'تطوير أكثر من 8 تطبيقات جوال غنية بالميزات للعملاء والمستخدمين بواجهات عصرية متجاوبة مع مختلف مقاسات الشاشات.',
      'تطبيق بنية برمجية تدعم العمل بدون إنترنت Offline-First باستخدام قاعدة بيانات Hive فائقة السرعة والتخزين الآمن.',
      'ربط واجهات RESTful APIs المعقدة مع معترضي طلبات Dio، وآليات معالجة انقطاع الاتصال وتجديد التوكنات.',
      'تصميم رسوم متحركة مخصصة وانتقالات سلسة بين الصفحات واختبار دقة العمليات بالكامل.'
    ],
    technologies: ['Flutter', 'Dart', 'MVVM', 'Clean Architecture', 'Hive DB', 'REST API', 'BLoC', 'Provider', 'GetX']
  }
];

export const EDUCATION_DATA = {
  degree: 'Bachelor of Computer Science',
  degreeAr: 'بكالوريوس الحاسبات والمعلومات',
  university: 'Faculty of Computers and Information, Minia University',
  universityAr: 'كلية الحاسبات والمعلومات - جامعة المنيا (دفعة 2023)',
  period: '2019 - 2023',
  periodAr: '2019 - 2023 (دفعة 2023)',
  details: 'Graduated from Minia University Faculty of Computers and Information in 2023. Specialized in Mobile Application Architecture, Flutter & Dart engineering, Data Structures & Algorithms, Object-Oriented Analysis & Design, and Distributed Systems.',
  detailsAr: 'خريج كلية الحاسبات والمعلومات جامعة المنيا دفعة 2023. تخصص في معمارية وتطوير تطبيقات الجوال بإطار عمل Flutter/Dart، هياكل البيانات والخوارزميات، وتصميم النظم البرمجية المعيارية.'
};
