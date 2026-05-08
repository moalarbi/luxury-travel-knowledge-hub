const sources = [
  // Initial sources from the prompt
  {
    name: "Luxury Travel Expert",
    type: "YouTube Channel",
    category: "YouTube Channels",
    link: "https://www.youtube.com/@luxurytravelexpert",
    arabicSummary: "قناة يوتيوب متخصصة في استعراض الفنادق الفاخرة وتجارب السفر الحصرية، مع التركيز على الجودة والتفاصيل.",
    whyMatters: "مصدر ممتاز لفهم معايير الفخامة في الفنادق والتجارب، وكيفية تقديم العروض الراقية.",
    whatToLearn: "فهم الفنادق الفاخرة جداً، تجارب كبار الشخصيات، العروض الفاخرة، الخصوصية والحصرية، سرد القصص العاطفي للرفاهية.",
    importance: "Essential",
    keywords: ["Ultra luxury hotels", "VIP experiences", "Luxury presentation", "Privacy and exclusivity", "Emotional luxury storytelling"]
  },
  {
    name: "Trek Trendy",
    type: "YouTube Channel",
    category: "YouTube Channels",
    link: "https://www.youtube.com/@TrekTrendy",
    arabicSummary: "قناة يوتيوب تعرض تجارب سفر فاخرة، بما في ذلك السفر بالدرجة الأولى واليخوت والقطارات الفاخرة.",
    whyMatters: "توفر رؤى حول أنواع مختلفة من السفر الفاخر وكيفية سرد قصص جذابة حول هذه التجارب.",
    whatToLearn: "السفر بالدرجة الأولى، اليخوت، القطارات الفاخرة، سرد قصص السفر الفاخرة، تجارب السفر النخبوية.",
    importance: "Advanced",
    keywords: ["First class travel", "Yachts", "Luxury trains", "Luxury travel storytelling", "Elite travel experiences"]
  },
  {
    name: "Sam Chui",
    type: "YouTube Channel",
    category: "YouTube Channels",
    link: "https://www.youtube.com/@SamChui",
    arabicSummary: "قناة يوتيوب شهيرة تركز على تجارب الطيران الفاخرة، بما في ذلك الطائرات الخاصة والدرجة الأولى.",
    whyMatters: "مهم لفهم سيكولوجية السفر بالدرجة الأولى وكيفية بناء علامات تجارية مميزة في مجال الطيران الفاخر.",
    whatToLearn: "الطيران الخاص، سيكولوجية الدرجة الأولى، العلامات التجارية لشركات الطيران الممتازة، التسويق للولاء والمكانة.",
    importance: "Essential",
    keywords: ["Private aviation", "First class psychology", "Premium airline branding", "Loyalty and status marketing"]
  },
  {
    name: "Doug and Niki",
    type: "YouTube Channel",
    category: "YouTube Channels",
    link: "https://www.youtube.com/@DougandNiki",
    arabicSummary: "قناة يوتيوب تستعرض الفنادق الفاخرة وتجارب الخدمة الممتازة، مع التركيز على أنظمة السفر المخصصة.",
    whyMatters: "تقدم نظرة عملية على تقييم الفنادق الفاخرة وأهمية الخدمة المتميزة في تجارب السفر.",
    whatToLearn: "مراجعات الفنادق الفاخرة، تجارب الخدمة الممتازة، السفر بأسلوب الكونسيرج، أنظمة السفر المخصصة.",
    importance: "Advanced",
    keywords: ["Luxury hotel reviews", "Premium service experiences", "Concierge-style travel", "Bespoke travel systems"]
  },
  // Additional sources from research
  {
    name: "The 2026 luxury travel trends that you need to hear - OutThere magazine",
    type: "Article",
    category: "Reports & Articles",
    link: "https://www.outthere.travel/2026-luxury-travel-trends/",
    arabicSummary: "مقالة تستعرض أبرز اتجاهات السفر الفاخر لعام 2026، مع التركيز على السفر القائم على القيم وأهمية التجارب الهادفة.",
    whyMatters: "توفر رؤى حديثة حول ما يحرك المسافرين الأثرياء في المستقبل، مثل التركيز على التأثير والقيم الشخصية.",
    whatToLearn: "السفر القائم على القيم، التجارب الهادفة، دور مستشار السفر في التنقل عبر التعقيدات العالمية، أمثلة على المبادرات المستدامة في الفنادق الفاخرة.",
    importance: "Essential",
    keywords: ["Luxury travel trends 2026", "Values-driven travel", "Purpose-driven experiences", "Role of travel advisor", "Sustainable luxury tourism"]
  },
  {
    name: "Aman Resorts - Case - Harvard Business School",
    type: "Case Study",
    category: "Case Studies",
    link: "https://www.hbs.edu/faculty/Pages/item.aspx?num=39628",
    arabicSummary: "دراسة حالة من كلية هارفارد للأعمال تصف نموذج التشغيل وفلسفة منتجعات أمان الفاخرة، مع التركيز على مبادرة الموظفين.",
    whyMatters: "تقدم فهمًا عميقًا لكيفية بناء علامة تجارية فاخرة للغاية تعتمد على الخدمة الشخصية والتميز التشغيلي.",
    whatToLearn: "نموذج تشغيل منتجعات أمان، فلسفة الخدمة الفاخرة، أهمية مبادرة الموظفين، بناء ولاء العملاء (Amanjunkies)، الخصوصية والفخامة غير المعلنة.",
    importance: "Essential",
    keywords: ["Aman Resorts", "Luxury hospitality operating model", "Employee initiative", "UHNW client loyalty", "Understated luxury"]
  },
  {
    name: "Belmond unveils reimagined slow luxury icons, crafting... - Belmond Media Hub",
    type: "Article",
    category: "Luxury Travel Marketing",
    link: "https://mediahub.belmond.com/?p=45254",
    arabicSummary: "مقالة من مركز بلموند الإعلامي تكشف عن رؤيتهم للرفاهية البطيئة وكيف يواصلون الارتقاء بمحفظتهم العالمية.",
    whyMatters: "تسلط الضوء على استراتيجية بلموند في التسويق الفاخر، مع التركيز على مفهوم 'الرفاهية البطيئة' والتجارب الأصيلة.",
    whatToLearn: "مفهوم الرفاهية البطيئة، استراتيجيات التسويق الفاخر، بناء العلامة التجارية في قطاع السفر الفاخر، أهمية التجارب الحرفية.",
    importance: "Advanced",
    keywords: ["Belmond", "Slow Luxury", "Luxury travel marketing", "Authentic experiences", "Brand building"]
  },
  {
    name: "Why Dior, Jean Paul Gaultier & Belmond Are Winning the Luxury Influence Game in 2025 - Wearisma",
    type: "Article",
    category: "Luxury Travel Marketing",
    link: "https://www.wearisma.com/why-dior-jean-paul-gaultier-belmond-are-winning-the-luxury-influence-game-in-2025/",
    arabicSummary: "تحليل من Wearisma حول كيفية تفوق علامات تجارية فاخرة مثل ديور وبلموند في مجال التسويق المؤثر في عام 2025.",
    whyMatters: "يقدم رؤى حول استراتيجيات التسويق المؤثر الفعالة في قطاع الرفاهية وكيفية جذب العملاء الأثرياء.",
    whatToLearn: "التسويق المؤثر للعلامات التجارية الفاخرة، استراتيجيات جذب العملاء الأثرياء، نمو سوق الضيافة الفاخرة، دور المؤثرين في قطاع الرفاهية.",
    importance: "Advanced",
    keywords: ["Luxury influence marketing", "UHNW client acquisition", "Luxury hospitality market growth", "Influencer marketing luxury"]
  },
  {
    name: "Belmond Hotel Group's Anti-TikTok, Slow TV Marketing Push - Skift",
    type: "Article",
    category: "Luxury Travel Marketing",
    link: "https://skift.com/2025/01/13/belmond-hotel-groups-anti-tiktok-slow-tv-marketing-push/",
    arabicSummary: "مقالة من Skift تناقش استراتيجية بلموند التسويقية 'المضادة لتيك توك' والتركيز على 'التلفزيون البطيء' لتعزيز تجاربهم الفاخرة.",
    whyMatters: "يوضح كيف يمكن للعلامات التجارية الفاخرة أن تتبنى استراتيجيات تسويقية مبتكرة ومختلفة عن الاتجاهات السائدة لجذب جمهورها.",
    whatToLearn: "استراتيجيات التسويق البديلة للعلامات التجارية الفاخرة، مفهوم 'التلفزيون البطيء' في التسويق، التركيز على الجوهر والتجربة بدلاً من المحتوى السريع.",
    importance: "Advanced",
    keywords: ["Belmond marketing strategy", "Anti-TikTok marketing", "Slow TV marketing", "Luxury brand differentiation", "Experiential marketing"]
  },
  {
    name: "The world's best luxury concierge services for the super rich - Tatler",
    type: "Article",
    category: "Luxury Concierge Business",
    link: "https://www.tatler.com/article/best-luxury-concierge-services",
    arabicSummary: "مقالة من Tatler تستعرض أفضل خدمات الكونسيرج الفاخرة في العالم المخصصة للأثرياء.",
    whyMatters: "تقدم نظرة عامة على اللاعبين الرئيسيين في صناعة الكونسيرج الفاخر وما يميزهم.",
    whatToLearn: "أفضل شركات الكونسيرج الفاخرة، الخدمات المقدمة للعملاء الأثرياء، معايير التميز في خدمات الكونسيرج.",
    importance: "Essential",
    keywords: ["Luxury concierge services", "UHNW concierge", "Elite lifestyle management", "VIP services"]
  },
  {
    name: "The Concierge Company With The Longest Waiting List Right Now - Forbes",
    type: "Article",
    category: "Luxury Concierge Business",
    link: "https://www.forbes.com/sites/lewisnunn/2024/07/17/the-concierge-company-with-the-longest-waiting-list-right-now/",
    arabicSummary: "مقالة من Forbes تسلط الضوء على شركة كونسيرج VZ Bespoke التي لديها أطول قائمة انتظار، وتخدم الأفراد ذوي الثروات الفائقة.",
    whyMatters: "تكشف عن نموذج عمل ناجح في قطاع الكونسيرج الفاخر، مع التركيز على الحصرية والتجارب المخصصة.",
    whatToLearn: "نماذج أعمال الكونسيرج الفاخر، خدمة العملاء الأثرياء جداً، أهمية الحصرية والتخصيص في الخدمات الفاخرة.",
    importance: "Essential",
    keywords: ["VZ Bespoke", "UHNW concierge business model", "Exclusive services", "Personalized luxury experiences"]
  },
  {
    name: "Saudi Vision 2030: Transforming Tourism for the Future - Visit Saudi",
    type: "Report/Website",
    category: "Saudi & GCC Luxury Tourism Opportunities",
    link: "https://www.visitsaudi.com/en/stories/vision-2030",
    arabicSummary: "صفحة من موقع 'زوروا السعودية' توضح كيف تعمل رؤية 2030 على تحويل قطاع السياحة في المملكة، مع أهداف طموحة لعدد السياح.",
    whyMatters: "مصدر رسمي لفهم استراتيجية السعودية في تطوير السياحة الفاخرة وجذب الزوار الأثرياء.",
    whatToLearn: "أهداف رؤية السعودية 2030 للسياحة، المشاريع السياحية الكبرى (مثل البحر الأحمر)، التركيز على السياحة الفاخرة والمستدامة.",
    importance: "Essential",
    keywords: ["Saudi Vision 2030", "Saudi luxury tourism", "Red Sea Global", "Sustainable tourism Saudi Arabia"]
  },
  {
    name: "Amaan Resorts Marketing Strategy Plan - Scribd",
    type: "Report",
    category: "Luxury Travel Marketing",
    link: "https://www.scribd.com/document/939451933/Presentation-for-Amaan-Resorts",
    arabicSummary: "تقرير يقدم خطة استراتيجية تسويقية لمنتجعات أمان، مع تحديد التحديات الحالية واقتراح استراتيجيات للنمو.",
    whyMatters: "يوفر نظرة عملية على كيفية تطوير خطة تسويقية لعلامة تجارية فاخرة في قطاع الضيافة.",
    whatToLearn: "تحديات التسويق الرقمي للعلامات التجارية الفاخرة، استراتيجيات المبيعات المباشرة، التعاونات، التدريب التشغيلي.",
    importance: "Advanced",
    keywords: ["Aman Resorts marketing plan", "Luxury hospitality marketing strategy", "Digital presence luxury brands", "Direct sales luxury"]
  },
  {
    name: "Luxury Market Strategies: Monte-Carlo vs. Aman - Scribd",
    type: "Report",
    category: "Luxury Travel Marketing",
    link: "https://www.scribd.com/document/783848437/Cantillo-Case-2",
    arabicSummary: "دراسة مقارنة لاستراتيجيات السوق الفاخرة بين مونت كارلو ومنتجعات أمان.",
    whyMatters: "تحليل معمق لكيفية تموضع علامتين تجاريتين فاخرتين مختلفتين في السوق.",
    whatToLearn: "استراتيجيات التموضع للعلامات التجارية الفاخرة، تحليل المنافسين في سوق الرفاهية، بناء الهوية الفاخرة.",
    importance: "Advanced",
    keywords: ["Luxury market strategies", "Brand positioning luxury", "Competitive analysis luxury", "Aman vs Monte-Carlo"]
  },
  {
    name: "Understanding Luxury: Decoding the High End Pursuit - Amazon",
    type: "Book",
    category: "Books & Frameworks",
    link: "https://www.amazon.com/Understanding-Luxury-Decoding-PSYCHOLOGY-PURCHASING/dp/B0DM2GKX69",
    arabicSummary: "كتاب يستكشف العوامل النفسية والاجتماعية والاقتصادية التي تشكل كيفية إدراك المستهلكين للرفاهية وتقييمها وشرائها.",
    whyMatters: "يقدم إطارًا شاملاً لفهم سيكولوجية العميل الثري ودوافع الشراء في سوق الرفاهية.",
    whatToLearn: "سيكولوجية العميل الثري، عوامل الشراء الفاخرة، العوامل الاجتماعية والاقتصادية للرفاهية، إدراك القيمة في المنتجات الفاخرة.",
    importance: "Essential",
    keywords: ["UHNW client psychology", "Luxury purchasing behavior", "Psychology of luxury", "High-end consumer behavior"]
  },
  {
    name: "The Luxury Library: 21 Must-Read Books by World... - LinkedIn",
    type: "Article",
    category: "Books & Frameworks",
    link: "https://www.linkedin.com/pulse/luxury-library-21-must-read-books-world-chamber-toj8f",
    arabicSummary: "قائمة من 21 كتابًا يجب قراءتها حول التسويق الفاخر وتجربة العملاء واستراتيجيات المبيعات.",
    whyMatters: "مرجع قيم لاكتشاف الكتب الأساسية في مجال التسويق الفاخر التي يمكن أن تعمق الفهم وتوفر استراتيجيات عملية.",
    whatToLearn: "أفضل الكتب في التسويق الفاخر، استراتيجيات تجربة العملاء، تكتيكات المبيعات في قطاع الرفاهية.",
    importance: "Inspiration",
    keywords: ["Luxury marketing books", "Customer experience luxury", "Luxury sales strategies", "Recommended luxury reading"]
  }
];
