const ASSET = "assets/";

const toolIcons = {
  Ps: { src: `${ASSET}icons/footer-photoshop.png`, name: "Adobe Photoshop" },
  Ai: { src: `${ASSET}icons/footer-illustrator.png`, name: "Adobe Illustrator" },
  Ae: { src: `${ASSET}icons/footer-after-effects.png`, name: "Adobe After Effects" },
  Pr: { src: `${ASSET}icons/footer-premiere-pro.png`, name: "Adobe Premiere Pro" },
  Camtasia: { src: `${ASSET}icons/footer-camtasia.png`, name: "Camtasia" },
  ElevenLabs: { src: `${ASSET}icons/footer-elevenlabs.png`, name: "ElevenLabs" },
  Revoicer: { src: `${ASSET}icons/footer-revoicer.png`, name: "Revoicer" },
  Midjourney: { src: `${ASSET}icons/footer-midjourney.png`, name: "Midjourney" },
  Fi: { src: `${ASSET}icons/footer-firefly.png`, name: "Adobe Firefly" },
  HeyGen: { src: `${ASSET}icons/footer-heygen.png`, name: "HeyGen" },
  Wi: { src: `${ASSET}icons/footer-wix.png`, name: "Wix" },
  WordPress: { src: `${ASSET}icons/footer-wordpress.png`, name: "WordPress" },
};

const videos = [
  {
    id: "lse",
    title: "iFOREX: From Private to Public",
    titleHe: "פרופיל חברה של iFOREX",
    description: "Created for iFOREX’s IPO, this profile introduced the company to public markets and showed how its varied capabilities come together. I collaborated with the design team and copywriter, shaping the story through graphics, editing and motion.",
    descriptionHe: "סרט תדמית מורחב המציג את iFOREX באמצעות שפה חזותית, גרפיקה, עריכה ומושן. בעבודה עם התסריטאית בניתי את הסיפור סביב אבני הדרך המרכזיות של החברה, מהקונספט ועד למסירה הסופית.",
    poster: "https://i.vimeocdn.com/video/2238729480-e1a5e72827be36e82bcae51a384d2503b7fa0a7b256e8c3f7be8666aa253dac9-d_640x360?&r=pad&region=us",
    galleryImage: "https://i.vimeocdn.com/video/2238729480-e1a5e72827be36e82bcae51a384d2503b7fa0a7b256e8c3f7be8666aa253dac9-d_640x360?&r=pad&region=us",
    vimeoId: "1256088118",
    tools: ["Ps", "Ai", "Ae", "Pr", "ElevenLabs"],
  },
  {
    id: "30years",
    title: "30 Years of iFOREX: Then & Now",
    titleHe: "30 שנה ל־iFOREX",
    description: "Created to mark iFOREX’s 30-year journey, this film moves from early trading computers and software to today’s modern platforms. I created most of the visuals with AI, then used light editing to connect the different eras.",
    descriptionHe: "עיצבתי את השפה החזותית, ערכתי והוספתי מושן לסרט מותג קצר לציון 30 שנה ל־iFOREX.",
    poster: "https://i.vimeocdn.com/video/2238714810-e8d5309ebe01b9874dc41167b965ee62b605263d1e39731c41d5bd760f04c3a9-d_640x360?&r=pad&region=us",
    galleryImage: "https://i.vimeocdn.com/video/2238714810-e8d5309ebe01b9874dc41167b965ee62b605263d1e39731c41d5bd760f04c3a9-d_640x360?&r=pad&region=us",
    vimeoId: "1256088067",
    tools: ["Ps", "Ae", "ElevenLabs", "Fi"],
  },
  {
    id: "samurai",
    title: "7 Samurai",
    titleHe: "7 Samurai",
    description: "Part of the iFOREX “Trade Like a Japanese” campaign, this film draws on Japanese precision, tradition and discipline to frame a thoughtful approach to trading. I shaped the visual direction and edited it to express preparation, focus and purposeful action.",
    descriptionHe: "פיתחתי את הכיוון החזותי וערכתי סרט קידום לפרויקט 7 Samurai.",
    poster: "https://i.vimeocdn.com/video/2238731115-7469261e143874be3383b3b3bb5fb534a9dc34e0edd69dcf5ba0f154bfd8cdcb-d_640x360?&r=pad&region=us",
    galleryImage: "https://i.vimeocdn.com/video/2238731115-7469261e143874be3383b3b3bb5fb534a9dc34e0edd69dcf5ba0f154bfd8cdcb-d_640x360?&r=pad&region=us",
    vimeoId: "1256088068",
    tools: ["Ae", "Pr", "Revoicer"],
  },
  {
    id: "iforex-app",
    title: "iFOREX App",
    titleHe: "אפליקציית iFOREX",
    description: "Created for App Store and Google Play, this upbeat promo introduces selected iFOREX app features. I designed, edited and animated the sequence to make the product feel clear, engaging and easy to explore.",
    descriptionHe: "עיצבתי, ערכתי והוספתי מושן לסרטון App Store המציג את אפליקציית iFOREX.",
    poster: "https://i.vimeocdn.com/video/2238714815-5777f27cd9a391131c5ec1962b14f820895f56623cbdfbd2d7f5d5d2230693db-d_640x360?&r=pad&region=us",
    galleryImage: "https://i.vimeocdn.com/video/2238714815-5777f27cd9a391131c5ec1962b14f820895f56623cbdfbd2d7f5d5d2230693db-d_640x360?&r=pad&region=us",
    vimeoId: "1256088066",
    tools: ["Ps", "Ai", "Ae", "Camtasia"],
  },
  {
    id: "ferencvaros",
    title: "Ferencváros: iFOREX Sponsorship",
    titleHe: "Ferencváros",
    description: "Created for iFOREX’s sponsorship of Ferencváros, this film introduces the Hungarian club and draws parallels with iFOREX. I edited the footage and created graphics and motion to connect training, discipline and sound decisions with the pursuit of achievement.",
    descriptionHe: "ערכתי סרטון קידום ל־Ferencváros ויצרתי עבורו גרפיקה ומושן.",
    poster: "https://i.vimeocdn.com/video/2238729163-d592ab5ffa28c8842f2910512b8edf76f37cbd544be30d20bcdd3be8ce7b533e-d_640x360?&r=pad&region=us",
    galleryImage: "https://i.vimeocdn.com/video/2238729163-d592ab5ffa28c8842f2910512b8edf76f37cbd544be30d20bcdd3be8ce7b533e-d_640x360?&r=pad&region=us",
    vimeoId: "1256088084",
    tools: ["Ps", "Ai", "Ae", "Pr"],
  },
  {
    id: "be-your-best",
    title: "Be Your Best",
    description: "Part of iFOREX’s “Be Your Best” campaign, this film encourages users to build confidence step by step. Drawing on the company’s 25 years of experience, I helped shape a story about learning, steady progress and growing toward your potential.",
    poster: "https://i.vimeocdn.com/video/2238714829-9f217e124f52b9eaac918730dbd54f045a7315ad25b58b26a12e0aa1137561c3-d_640x360?&r=pad&region=us",
    galleryImage: "https://i.vimeocdn.com/video/2238714829-9f217e124f52b9eaac918730dbd54f045a7315ad25b58b26a12e0aa1137561c3-d_640x360?&r=pad&region=us",
    vimeoId: "1256088078",
    tools: ["Ps", "Ai", "Ae", "Pr", "Camtasia", "Revoicer"],
  },
  {
    id: "deposit-bonus-promotion",
    title: "Deposit Bonus Promotion",
    description: "This archived iFOREX campaign explains how the deposit-bonus offer was presented at the time. Simple illustrations show a deposit paired with bonus funds, followed by the steps for joining through a live account and client portal.",
    poster: "https://i.vimeocdn.com/video/2238730242-dc7f989ceea3f500dced87fb931904199bf887ab231c48caf4db8b0217ce3eee-d_640x360?&r=pad&region=us",
    galleryImage: "https://i.vimeocdn.com/video/2238730242-dc7f989ceea3f500dced87fb931904199bf887ab231c48caf4db8b0217ce3eee-d_640x360?&r=pad&region=us",
    vimeoId: "1256088120",
    tools: ["Ps", "Ai", "Ae", "Revoicer"],
  },
  {
    id: "trade-like-japanese-trader",
    title: "Trade Like a Japanese Trader",
    description: "Part of iFOREX’s “Trade Like a Japanese” campaign, this film uses sushi-making as a dramatic metaphor for precise, disciplined trading. I shaped the visual direction around sharp technique and careful preparation, linking Japanese kitchen craft with professional market practice.",
    poster: "https://i.vimeocdn.com/video/2238714952-e4f3a9ccef86998fb82a0122c131d7f7a297fff240c35cae1bb9438dea8a7869-d_640x360?&r=pad&region=us",
    galleryImage: "https://i.vimeocdn.com/video/2238714952-e4f3a9ccef86998fb82a0122c131d7f7a297fff240c35cae1bb9438dea8a7869-d_640x360?&r=pad&region=us",
    vimeoId: "1256088145",
    tools: ["Ae", "Pr", "Revoicer"],
  },
  {
    id: "uncertain-times",
    title: "Uncertain Times",
    description: "A concise iFOREX Europe brand spot about making considered decisions when markets feel uncertain. The film connects timely market insights with the idea of acting more thoughtfully, then ends with a direct invitation to explore the platform.",
    poster: "https://i.vimeocdn.com/video/2238731702-51c9c58bf48848bd270cc5b079befa1596fcc4dbb46d4f0a6c8d6f8137e9a4a4-d_640x360?&r=pad&region=us",
    galleryImage: "https://i.vimeocdn.com/video/2238731702-51c9c58bf48848bd270cc5b079befa1596fcc4dbb46d4f0a6c8d6f8137e9a4a4-d_640x360?&r=pad&region=us",
    vimeoId: "1256088165",
    tools: ["Ps", "Ae", "Pr", "Camtasia", "Revoicer"],
  },
  {
    id: "iforex-affiliate-india",
    title: "iFOREX Affiliate Campaign — India",
    description: "Created for India, this recruitment film presents iFOREX’s affiliate program and its role in broadening local reach. It highlights the market’s scale and introduces the partner platform. I helped shape a clear, approachable message for prospective affiliates.",
    poster: "https://i.vimeocdn.com/video/2238714992-c56339ba1134bbf5f9ee2e0049cf1516b249f29eba10c382808eeaf2fd92bdea-d_640x360?&r=pad&region=us",
    galleryImage: "https://i.vimeocdn.com/video/2238714992-c56339ba1134bbf5f9ee2e0049cf1516b249f29eba10c382808eeaf2fd92bdea-d_640x360?&r=pad&region=us",
    vimeoId: "1256088180",
    tools: ["Ps", "Ai", "Ae", "Pr", "Camtasia", "Fi", "Midjourney", "Revoicer"],
  },
];

const creatives = [
  {
    id: "nextgold",
    title: "Next Gold",
    titleHe: "Next Gold",
    description: "The Next Gold campaign pairs gold imagery and platform screens with a clear account offer. I set the visual direction and designed desktop and mobile banners, adapting the layout to each format while keeping the campaign visually consistent.",
    descriptionHe: "קבעתי את הכיוון החזותי ועיצבתי את באנרי הקמפיין של Next Gold לדסקטופ ולמובייל, תוך שמירה על שפה אחידה בשני הפורמטים.",
    desktopPreview: `${ASSET}projects/NextGold_br1_desktop_mas.jpg`,
    mobilePreview: `${ASSET}projects/NextGold_br1_mobile_mas.jpg`,
    tools: ["Ps", "Ai", "Midjourney", "Fi"],
  },
  {
    id: "challenge",
    title: "Challenge Yourself",
    titleHe: "Challenge Yourself",
    description: "A campaign promoting a free trader kit. I shaped the visual direction and banner layout, building a clear message hierarchy around the offer in close collaboration with the copywriter.",
    descriptionHe: "קמפיין לקידום ערכת מסחר ללא עלות. גיבשתי את הכיוון החזותי ואת פריסת הבאנרים, ובניתי היררכיית מסרים ברורה סביב ההצעה בשיתוף פעולה עם הקופירייטרית.",
    image: `${ASSET}projects/ChallengeYourself_br1_300x250_mas.jpg`,
    galleryImage: `${ASSET}projects/gallery-challenge.png`,
    tools: ["Ps", "Ai", "Midjourney"],
  },
  {
    id: "teach-you",
    title: "Teach You",
    titleHe: "Teach You",
    description: "The Teach You banner promotes a 12-video course that lets viewers learn trading at their own pace. I shaped the visual direction and designed the layout around the course benefit, the learning scene and the call to action.",
    descriptionHe: "פיתחתי את הכיוון החזותי ועיצבתי את באנר הקמפיין של Teach You, תוך בניית הפריסה סביב המסר המרכזי.",
    image: `${ASSET}projects/TeachYou_br1_300x250_mas.jpg`,
    galleryImage: `${ASSET}projects/gallery-teach-you.png`,
    tools: ["Ps", "Fi"],
  },
  {
    id: "aim-profits",
    title: "Aim for Profits",
    titleHe: "Aim for Profits",
    description: "The Aim for Profits banner promotes a free guide to smart trading tactics. I developed the visual direction and built the layout around the guide, using market imagery to support the message and make the offer easy to spot.",
    descriptionHe: "פיתחתי את הכיוון החזותי ועיצבתי את באנר Aim for Profits, תוך שימוש בדימויי שוק לתמיכה במסר הקמפיין.",
    image: `${ASSET}projects/AimForProfits_br1_300x250_mas.jpg`,
    galleryImage: `${ASSET}projects/gallery-aim-profits.png`,
    tools: ["Ps", "Fi"],
  },
  {
    id: "save-invest",
    title: "Save & Invest",
    titleHe: "Save & Invest",
    description: "The Save & Invest creative contrasts two approaches to the same money: saving and investing. I developed the visual direction and designed the banner around that comparison, leading from the headline to the free-learning call to action.",
    descriptionHe: "פיתחתי את הכיוון החזותי ועיצבתי את באנר Save & Invest, בשילוב מסר הקמפיין עם דימויים פיננסיים.",
    image: `${ASSET}projects/PDF-SaveInvest_300x250_mas.jpg`,
    tools: ["Ps", "Fi"],
  },
  {
    id: "silverrush",
    title: "Silver Rush",
    titleHe: "Silver Rush",
    description: "The Silver Rush campaign promotes silver trading through a dedicated platform and a clear account offer. I set the visual direction and designed the desktop and mobile banners, balancing silver imagery, platform screens and campaign messaging across both formats.",
    descriptionHe: "קבעתי את הכיוון החזותי ועיצבתי את באנרי הקמפיין של Silver Rush לדסקטופ ולמובייל, תוך שמירה על שפה אחידה בשני הפורמטים.",
    desktopPreview: `${ASSET}projects/SilverRush_br1_desktop_mas.jpg`,
    mobilePreview: `${ASSET}projects/SilverRush_br1_mobile_mas.jpg`,
    tools: ["Ps", "Ai", "Midjourney"],
  },
];

const websites = [
  {
    id: "skylabs",
    title: "SkyLabs",
    titleHe: "SkyLabs",
    description: "I designed and built the responsive SkyLabs website in Wix for an iFOREX group company. My work covered UX/UI, the jobs system and CV file management, followed by quality checks across desktop and mobile.",
    descriptionHe: "אתר רספונסיבי לחברה בקבוצת iFOREX, שתוכנן ונבנה מאפס ב־Wix. העבודה כללה UX/UI, מערכת משרות, ניהול קובצי קורות חיים ובדיקות בדסקטופ ובמובייל.",
    tools: ["Ps", "Ai", "Pr", "Fi", "Wi"],
    desktopPreview: `${ASSET}websites/skylabs-desktop.jpg`,
    mobilePreview: `${ASSET}websites/skylabs-mobile.jpg`,
    url: "https://skylabs.co.il",
    domain: "skylabs.co.il",
  },
  {
    id: "iforfintech",
    title: "iForFintech",
    titleHe: "iForFintech",
    description: "As part of the design team, I built and continuously maintained the iForFintech website in Wix. I created focused site experiences for recruiters and applicants, with dedicated areas for each audience.",
    descriptionHe: "כחלק מצוות העיצוב, בניתי ותפעלתי באופן שוטף את אתר iForFintech ב־Wix, ויצרתי בו חוויות ממוקדות למגייסים ולנרשמים.",
    tools: ["Ps", "Ai", "Pr", "Fi", "Wi"],
    desktopPreview: `${ASSET}websites/iforfintech-desktop.jpg`,
    mobilePreview: `${ASSET}websites/iforfintech-mobile.jpg`,
    url: "https://www.iforfintech.com/",
    domain: "iForFintech",
  },
];

const tutorials = [
  {
    id: "platform-introduction",
    title: "iFOREX Platform Introduction",
    description: "A guided introduction to the iFOREX platform, moving from the dashboard through charts, tutorials, learning resources and Trade Signals. It also outlines the three steps shown for getting started: fund an account, complete registration and open a first deal.",
    poster: "https://i.vimeocdn.com/video/2238728624-4a378acd255c11ea63f46ecf8854aca19043d0e1ff263f88599c5d59faba3b68-d_640x360?&r=pad&region=us",
    vimeoId: "1256088102",
    tools: ["Ai", "Ae", "Camtasia", "ElevenLabs"],
  },
  {
    id: "setup-account",
    title: "Set Up an Account",
    titleHe: "פתיחת חשבון",
    description: "This onboarding film shows opening a demo or live account, then introduces the platform’s instruments and deal-management tools. It presents account creation as a first step toward exploring market categories and iFOREX’s learning and decision-support resources.",
    descriptionHe: "הדרכה קצרה לפתיחת חשבון ולהתחלת העבודה בפלטפורמה.",
    poster: "https://i.vimeocdn.com/video/2238714941-ad032bb3698fc69e76e413399b48db05ee24fa894b074e1e87f32bab1aff992b-d_640x360?&r=pad&region=us",
    vimeoId: "1256088134",
    tools: ["Ps", "Ai", "Ae", "Revoicer"],
  },
  {
    id: "trade-signals",
    title: "What Are Trade Signals?",
    titleHe: "מהם Trade Signals?",
    description: "An educational walkthrough of iFOREX Trade Signals across short, medium and long timeframes. It explains where to find them and how Chart View opens deeper analysis, including alternative scenarios and potential support or resistance levels.",
    descriptionHe: "סרטון הסבר על Trade Signals, טווחי הזמן שלהם ואיפה למצוא אותם בפלטפורמה.",
    poster: "https://i.vimeocdn.com/video/2238730008-fdf9f4bec8c107362e2fd09ac32a13ceaff489cb1aed3067605c08c021e287b1-d_640x360?&r=pad&region=us",
    vimeoId: "1256088158",
    tools: ["Ai", "Ae", "ElevenLabs", "Revoicer", "Midjourney"],
  },
  {
    id: "follow-the-experts",
    title: "Follow the Experts",
    description: "This explainer introduces iFOREX Trading Rooms through live demonstrations by independent market experts. Viewers see how the rooms discuss entries, risk management, trade protection and results, while also pointing to technical and fundamental analysis as tools for understanding each decision.",
    poster: "https://i.vimeocdn.com/video/2238726593-39178c808a2f2bc4566087f94ab218b7273128435ea086aabb9c1ab608fd1c43-d_640x360?&r=pad&region=us",
    vimeoId: "1256088085",
    tools: ["Ps", "Ai", "Ae", "Camtasia", "ElevenLabs"],
  },
  {
    id: "fibonacci-strategy",
    title: "Fibonacci Trading Strategy",
    description: "I created this pure motion-graphics explainer after researching Fibonacci in nature and its connection to trading. I selected natural examples linked to the golden ratio and used motion graphics to connect those patterns with Fibonacci retracement levels on market charts.",
    poster: "https://i.vimeocdn.com/video/2238730424-9f6a6f3fcdfe11b2ab047a0649919b869e78cc918877c379372a8a12967e8e85-d_640x360?&r=pad&region=us",
    vimeoId: "1256088173",
    tools: ["Ps", "Ai", "Ae", "Camtasia", "ElevenLabs"],
  },
  {
    id: "get-notified",
    title: "Get Notified",
    titleHe: "קבלת התראות",
    description: "An app promo showing news and iFOREX updates arriving as lock-screen notifications before shifting to the trading app. It ends with a download prompt and presents alerts as a convenient way to stay informed while away from the platform.",
    descriptionHe: "סרטון הדרכה קצר על התראות.",
    poster: "https://i.vimeocdn.com/video/2238728960-0379f945d9eff2f5493517086c33353a33f7bae2b5fb807a9f90fa160c1b82da-d_640x360?&r=pad&region=us",
    vimeoId: "1256088097",
    tools: ["Ps", "Ai", "Ae"],
  },
];

const categories = {
  videos: { items: videos, selected: "lse", layout: "video", galleryLayout: "wide" },
  creatives: { items: creatives, selected: "nextgold", layout: "creative", galleryLayout: "square" },
  websites: { items: websites, selected: "skylabs", layout: "website", galleryLayout: "website" },
  tutorials: { items: tutorials, selected: "platform-introduction", layout: "video", galleryLayout: "wide" },
};

const copy = {
  en: {
    role: "Senior Marketing Designer", specialty: "Video & Motion",
    bio: "I turn marketing briefs into campaigns, brand films and digital experiences. With 15+ years in fintech, technology and media, I shape ideas from concept through design and motion.",
    cv: "CV", email: "Email", myProfile: "My profile", contactMe: "Contact me", videos: "Videos", creatives: "Marketing Creatives", websites: "Websites", tutorials: "Tutorials & Education",
    moreVideos: "More videos", moreCreatives: "More creatives", moreWebsites: "More websites", moreTutorials: "More tutorials",
    previousProjects: "Previous projects", nextProjects: "Next projects", galleryNavigation: "Gallery navigation", projectGallery: "Project gallery",
    toolsUsed: "Tools used", visitSite: "Visit website", openProject: "Open project", websiteProject: "Website project",
    websitePreview: "Desktop and mobile website previews. Hover, focus or tap to preview scrolling.",
    footerNoteLabel: "A Note About These <span class=\"title-hook\">Projects</span>", footerDisclaimer: "I’m sharing selected work from around 14 years with iFOREX and its group companies to show my contribution, not to advertise the brands. Most projects were created hands-on before AI became part of my workflow; all rights remain with their respective owners.", play: "Play", featured: "Selected work",
  },
  he: {
    role: "מעצב שיווק בכיר", specialty: "וידאו ומושן",
    bio: "אני הופך בריפים שיווקיים לקמפיינים, סרטי מותג וחוויות דיגיטליות. עם יותר מ־15 שנות ניסיון בפינטק, טכנולוגיה ומדיה, אני מפתח רעיונות מהקונספט ועד לעיצוב ולמושן.",
    cv: "קורות חיים", email: "דוא״ל", myProfile: "הפרופיל שלי", contactMe: "דברו איתי", videos: "וידאו", creatives: "קריאייטיב שיווקי", websites: "אתרים", tutorials: "הדרכות ולמידה",
    moreVideos: "עוד סרטונים", moreCreatives: "עוד קריאייטיבים", moreWebsites: "עוד אתרים", moreTutorials: "עוד הדרכות",
    previousProjects: "פרויקטים קודמים", nextProjects: "פרויקטים הבאים", galleryNavigation: "דפדוף בגלריה", projectGallery: "גלריית פרויקטים",
    toolsUsed: "כלים בשימוש", visitSite: "מעבר לאתר", openProject: "פתיחת הפרויקט", websiteProject: "פרויקט אתר",
    websitePreview: "תצוגת אתר למחשב ולמובייל. מעבר, מיקוד או נגיעה להצגת גלילה.",
    footerNoteLabel: "הערה על הפרויקטים <span class=\"title-hook\">האלה</span>", footerDisclaimer: "אני משתף כאן מבחר עבודות מתקופה של כ־14 שנים עם iFOREX וחברות בקבוצה, כדי להציג את התרומה שלי ולא לפרסם את המותגים. רוב הפרויקטים נוצרו בעבודה ידנית לפני שכלי AI הפכו לחלק מתהליך העבודה שלי; כל הזכויות שמורות לבעליהן.", play: "הפעלת הסרטון", featured: "עבודות נבחרות",
  },
};

const categoryLabels = {
  videos: { en: "Videos", he: "וידאו" },
  creatives: { en: "Marketing Creatives", he: "קריאייטיב שיווקי" },
  websites: { en: "Websites", he: "אתרים" },
  tutorials: { en: "Tutorials & Education", he: "הדרכות ולמידה" },
};

const state = { language: "en", category: "videos", selectedId: "lse" };
const titleHooks = {
  lse: { en: "Public", he: "פרופיל" },
  "30years": { en: "30 Years", he: "30 שנה" },
  samurai: { en: "Samurai", he: "Samurai" },
  "iforex-app": { en: "App", he: "אפליקציית" },
  ferencvaros: { en: "Sponsorship", he: "Ferencváros" },
  "be-your-best": { en: "Best" },
  "deposit-bonus-promotion": { en: "Bonus" },
  "trade-like-japanese-trader": { en: "Japanese" },
  "uncertain-times": { en: "Uncertain" },
  "iforex-affiliate-india": { en: "Affiliate" },
  challenge: { en: "Challenge", he: "Challenge" },
  nextgold: { en: "Gold", he: "Gold" },
  silverrush: { en: "Silver", he: "Silver" },
  "teach-you": { en: "Teach", he: "Teach" },
  "aim-profits": { en: "Profits", he: "Profits" },
  "save-invest": { en: "Invest", he: "Invest" },
  skylabs: { en: "SkyLabs", he: "SkyLabs" },
  iforfintech: { en: "iForFintech", he: "iForFintech" },
  "platform-introduction": { en: "Platform" },
  "trade-signals": { en: "Signals", he: "Signals" },
  "setup-account": { en: "Account", he: "חשבון" },
  "follow-the-experts": { en: "Experts" },
  "fibonacci-strategy": { en: "Fibonacci" },
  "get-notified": { en: "Notified", he: "התראות" },
};
const elements = {
  card: document.querySelector("#featured-card"),
  cardFrame: document.querySelector("#featured-card-frame"),
  stage: document.querySelector("#featured-stage"),
  mediaFrame: document.querySelector("#media-frame"),
  poster: document.querySelector("#project-poster"),
  video: document.querySelector("#project-video"),
  play: document.querySelector("#play-button"),
  siteOpen: document.querySelector("#site-open"),
  creativeFrame: document.querySelector("#creative-frame"),
  creativeImage: document.querySelector("#creative-image"),
  websitePreview: document.querySelector("#website-preview"),
  websiteDomain: document.querySelector("#website-domain"),
  websiteBrand: document.querySelector("#website-brand"),
  websiteMobileBrand: document.querySelector("#website-mobile-brand"),
  websiteDesktopImage: document.querySelector("#website-desktop-image"),
  websiteMobileImage: document.querySelector("#website-mobile-image"),
  websiteDesktopScreen: document.querySelector(".website-screen"),
  websiteMobileScreen: document.querySelector(".website-phone-screen"),
  websiteDesktopMock: document.querySelector("#website-desktop-mock"),
  websiteMobileMock: document.querySelector("#website-mobile-mock"),
  websiteAction: document.querySelector("#website-action"),
  featuredCopy: document.querySelector("#featured-copy"),
  title: document.querySelector("#project-title"),
  description: document.querySelector("#project-description"),
  tools: document.querySelector("#project-tools"),
  toolsBlock: document.querySelector("#tools-block"),
  panel: document.querySelector("#work-panel"),
  galleryTitle: document.querySelector("#gallery-title"),
  gallery: document.querySelector("#gallery-grid"),
  galleryPrevious: document.querySelector("#gallery-previous"),
  galleryNext: document.querySelector("#gallery-next"),
  galleryPager: document.querySelector("#gallery-pager"),
  tabs: document.querySelector(".category-tabs"),
};

const indicatorSlideTimers = new WeakMap();
const tabTextMeasureContext = document.createElement("canvas").getContext("2d");
function measureTabText(tab) {
  const text = tab.textContent.trim().replace(/\s+/g, " ");
  const style = getComputedStyle(tab);
  if (!tabTextMeasureContext) return tab.offsetWidth;
  tabTextMeasureContext.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const letterSpacing = Number.parseFloat(style.letterSpacing) || 0;
  return tabTextMeasureContext.measureText(text).width + Math.max(0, [...text].length - 1) * letterSpacing;
}
function updateTabIndicator(animate = false, tabs = elements.tabs) {
  const selected = tabs.querySelector('[role="tab"][aria-selected="true"]');
  if (!selected) return;
  if (animate && window.matchMedia("(max-width: 960px)").matches && tabs.scrollWidth > tabs.clientWidth) {
    const nextScrollLeft = selected.offsetLeft - (tabs.clientWidth - selected.offsetWidth) / 2;
    tabs.scrollTo({
      left: Math.max(0, nextScrollLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }
  window.clearTimeout(indicatorSlideTimers.get(tabs));
  tabs.classList.toggle("is-indicator-sliding", animate);
  const indicatorLeft = Number.parseFloat(getComputedStyle(tabs).getPropertyValue("--indicator-left")) || 0;
  const desktopTabs = window.matchMedia("(min-width: 961px)").matches;
  const firstMobileTab = window.matchMedia("(max-width: 960px)").matches
    && selected === tabs.querySelector('[role="tab"]');
  const lastMobileTab = window.matchMedia("(max-width: 960px)").matches
    && selected === tabs.querySelector('[role="tab"]:last-of-type');
  if (desktopTabs) {
    tabs.querySelectorAll('[role="tab"]').forEach((tab) => {
      tab.style.setProperty("--hover-pill-width", `${Math.ceil(measureTabText(tab) + 70)}px`);
    });
  }
  const measuredWidth = desktopTabs ? Math.ceil(measureTabText(selected) + 70) : selected.offsetWidth - 3;
  const x = desktopTabs
    ? selected.offsetLeft - tabs.scrollLeft + (selected.offsetWidth - measuredWidth) / 2 - indicatorLeft
    : selected.offsetLeft - tabs.scrollLeft - indicatorLeft + (firstMobileTab ? -1 : lastMobileTab ? 3 : 1);
  tabs.style.setProperty("--indicator-x", `${x}px`);
  tabs.style.setProperty("--indicator-width", `${Math.max(0, measuredWidth)}px`);
  tabs.classList.add("is-ready");
  if (animate) indicatorSlideTimers.set(tabs, window.setTimeout(() => tabs.classList.remove("is-indicator-sliding"), 280));
}

function labelFor(item, property) {
  if (state.language === "he" && item[`${property}He`]) return item[`${property}He`];
  return item[property] || "";
}

function applyLanguage() {
  const languageCopy = copy[state.language];
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === "he" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (languageCopy[key] !== undefined) node.innerHTML = languageCopy[key];
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === state.language));
  });
  document.querySelector(".hero-contact-block .contact-icons").setAttribute("aria-label", state.language === "he" ? "קישורים לפרופיל המקצועי" : "Professional profile links");
  renderContent();
}

function currentCategory() { return categories[state.category]; }
function currentItem() { return currentCategory().items.find((item) => item.id === state.selectedId) || currentCategory().items[0]; }

function renderProjectTitle(item) {
  const title = labelFor(item, "title");
  const hook = titleHooks[item.id]?.[state.language] || title;
  const start = title.toLocaleLowerCase().indexOf(hook.toLocaleLowerCase());
  elements.title.replaceChildren();
  if (start < 0) {
    elements.title.textContent = title;
    return;
  }
  elements.title.append(document.createTextNode(title.slice(0, start)));
  const emphasized = document.createElement("span");
  emphasized.className = "title-hook";
  emphasized.textContent = title.slice(start, start + hook.length);
  elements.title.append(emphasized, document.createTextNode(title.slice(start + hook.length)));
}

function clearVideo() {
  elements.video.removeAttribute("src");
  elements.video.hidden = true;
  elements.poster.hidden = false;
  elements.play.hidden = false;
  elements.mediaFrame.classList.remove("is-playing");
}

function renderTools(item) {
  elements.tools.replaceChildren();
  const tools = item.tools || [];
  const twoRows = tools.length > 5 || item.id === "iforex-affiliate-india";
  elements.tools.classList.toggle("is-two-row", twoRows);
  elements.tools.style.setProperty("--tool-columns", String(tools.length > 6 ? 4 : 3));
  elements.toolsBlock.hidden = tools.length === 0;
  tools.forEach((key) => {
    const icon = toolIcons[key];
    if (!icon) return;
    const wrapper = document.createElement("span");
    wrapper.className = "project-tool";
    const image = document.createElement("img");
    image.src = icon.src;
    image.alt = icon.name;
    wrapper.append(image);
    elements.tools.append(wrapper);
  });
}

function renderVideoStage(item) {
  elements.mediaFrame.hidden = false;
  elements.creativeFrame.hidden = true;
  elements.websitePreview.hidden = true;
  elements.websiteAction.hidden = true;
  elements.poster.src = item.poster;
  elements.poster.alt = `${labelFor(item, "title")} video still`;
  elements.poster.hidden = false;
  elements.video.hidden = true;
  elements.play.hidden = false;
  elements.play.setAttribute("aria-label", state.language === "he" ? `הפעלת ${labelFor(item, "title")}` : `Play ${labelFor(item, "title")}`);
  elements.mediaFrame.classList.remove("is-playing");
  elements.siteOpen.hidden = true;
}

function renderCreativeStage(item) {
  if (item.desktopPreview && item.mobilePreview) {
    elements.card.dataset.layout = "website";
    renderWebsiteStage(item);
    elements.websitePreview.classList.add("is-static-preview");
    elements.websiteAction.hidden = true;
    return;
  }
  elements.card.dataset.layout = "creative";
  elements.mediaFrame.hidden = true;
  elements.creativeFrame.hidden = false;
  elements.websitePreview.hidden = true;
  elements.websiteAction.hidden = true;
  elements.creativeFrame.dataset.format = /300x250/i.test(item.image) ? "banner-300x250" : "standard";
  elements.creativeImage.src = item.image;
  elements.creativeImage.alt = labelFor(item, "title");
  elements.siteOpen.hidden = true;
}

function renderWebsiteStage(item) {
  elements.mediaFrame.hidden = true;
  elements.creativeFrame.hidden = true;
  elements.websitePreview.hidden = false;
  elements.websitePreview.classList.remove("is-static-preview");
  document.querySelector(".website-desktop").classList.remove("is-scroll-playing");
  document.querySelector(".website-phone").classList.remove("is-scroll-playing");
  elements.websiteBrand.textContent = labelFor(item, "title");
  elements.websiteMobileBrand.textContent = labelFor(item, "title");
  elements.websiteDomain.textContent = item.domain || labelFor(item, "title");
  elements.websitePreview.setAttribute("aria-label", copy[state.language].websitePreview);
  const desktopPreview = item.desktopPreview || "";
  const mobilePreview = item.mobilePreview || "";
  elements.websiteDesktopImage.hidden = !desktopPreview;
  elements.websiteMobileImage.hidden = !mobilePreview;
  elements.websiteDesktopMock.hidden = Boolean(desktopPreview);
  elements.websiteMobileMock.hidden = Boolean(mobilePreview);
  if (desktopPreview) elements.websiteDesktopImage.src = desktopPreview;
  if (mobilePreview) elements.websiteMobileImage.src = mobilePreview;
  requestAnimationFrame(updateWebsiteCaptureScroll);
  if (item.url) {
    elements.websiteAction.hidden = false;
    elements.websiteAction.href = item.url;
    elements.websiteAction.setAttribute("aria-label", state.language === "he" ? `פתיחת אתר ${labelFor(item, "title")} בחלון חדש` : `Open ${labelFor(item, "title")} website in a new tab`);
  } else {
    elements.websiteAction.hidden = true;
  }
  elements.siteOpen.hidden = true;
}

function updateWebsiteCaptureScroll() {
  const measure = (image, screen, topInset = 0) => {
    if (image.hidden || !image.naturalWidth || !screen.clientWidth) return;
    const renderedHeight = screen.clientWidth * image.naturalHeight / image.naturalWidth;
    const scrollDistance = Math.max(0, renderedHeight - screen.clientHeight + topInset);
    image.style.setProperty("--scroll-distance", `${scrollDistance}px`);
  };
  measure(elements.websiteDesktopImage, elements.websiteDesktopScreen);
  measure(elements.websiteMobileImage, elements.websiteMobileScreen, 12);
}

let websitePhoneFitFrame = 0;
function fitMobileWebsitePhone() {
  const phone = elements.websitePreview.querySelector(".website-phone");
  if (!phone) return;

  if (window.matchMedia("(min-width: 961px)").matches || elements.card.dataset.layout !== "website" || elements.websitePreview.hidden) {
    phone.style.removeProperty("top");
    phone.style.removeProperty("transform");
    phone.style.removeProperty("transform-origin");
    return;
  }

  phone.style.removeProperty("top");
  phone.style.removeProperty("transform");
  phone.style.removeProperty("transform-origin");

  const previewRect = elements.websitePreview.getBoundingClientRect();
  const phoneRect = phone.getBoundingClientRect();
  const titleHook = elements.title.querySelector(".title-hook");
  if (!previewRect.height || !phoneRect.height || !titleHook) return;

  const hookRect = titleHook.getBoundingClientRect();
  const underline = getComputedStyle(titleHook, "::after");
  const underlineHeight = Number.parseFloat(underline.height) || 5;
  const underlineBottom = hookRect.bottom - (Number.parseFloat(underline.bottom) || 0);
  const underlineCenter = underlineBottom - underlineHeight / 2;
  const scale = Math.max(.7, Math.min(1, (underlineCenter - phoneRect.top) / phoneRect.height));

  phone.style.top = `${phoneRect.top - previewRect.top}px`;
  phone.style.transformOrigin = state.language === "he" ? "top left" : "top right";
  phone.style.transform = `scale(${scale})`;
}

function scheduleMobileWebsitePhoneFit() {
  cancelAnimationFrame(websitePhoneFitFrame);
  websitePhoneFitFrame = requestAnimationFrame(fitMobileWebsitePhone);
}

function renderGallery() {
  const category = currentCategory();
  const previousScrollLeft = elements.gallery.scrollLeft;
  const keepPosition = elements.gallery.dataset.category === state.category;
  const items = category.items;
  elements.gallery.dataset.layout = category.galleryLayout;
  elements.gallery.dataset.category = state.category;
  elements.gallery.classList.toggle("is-tutorial-gallery", state.category === "tutorials");
  elements.gallery.classList.toggle("is-paged-desktop-gallery", state.category === "videos" || state.category === "tutorials");
  elements.gallery.setAttribute("aria-label", copy[state.language].projectGallery);
  elements.galleryPrevious.setAttribute("aria-label", copy[state.language].previousProjects);
  elements.galleryNext.setAttribute("aria-label", copy[state.language].nextProjects);
  elements.galleryPager.setAttribute("aria-label", copy[state.language].galleryNavigation);
  elements.galleryPager.dataset.layout = category.galleryLayout;
  elements.gallery.replaceChildren();
  items.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-card";
    button.dataset.item = item.id;
    button.setAttribute("aria-current", String(item.id === state.selectedId));
    button.setAttribute("aria-label", state.language === "he" ? `בחירת ${labelFor(item, "title")}` : `Select ${labelFor(item, "title")}`);

    const thumb = document.createElement("span");
    thumb.className = "gallery-thumb";
    const thumbSource = item.galleryImage || item.desktopPreview || item.poster || item.image;
    if (thumbSource) {
      const image = document.createElement("img");
      image.src = thumbSource;
      image.alt = "";
      image.loading = "lazy";
      thumb.append(image);
    } else {
      thumb.classList.add("website-thumb");
      const monogram = document.createElement("span");
      monogram.className = "website-monogram";
      monogram.textContent = labelFor(item, "title");
      thumb.append(monogram);
    }
    if (item.vimeoId) {
      const playMark = document.createElement("span");
      playMark.className = "gallery-play";
      playMark.setAttribute("aria-hidden", "true");
      playMark.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
      thumb.append(playMark);
    }
    const label = document.createElement("span");
    label.className = "gallery-label";
    label.textContent = labelFor(item, "title");
    label.dir = state.language === "he" ? "rtl" : "ltr";
    button.append(thumb, label);
    button.addEventListener("click", () => selectItem(item.id, { focusTitle: true }));
    elements.gallery.append(button);
  });
  const restoredScrollLeft = keepPosition ? previousScrollLeft : 0;
  elements.gallery.scrollLeft = restoredScrollLeft;
  updateGalleryPager();
  requestAnimationFrame(() => {
    elements.gallery.scrollLeft = restoredScrollLeft;
    updateGalleryPager();
  });
}

function updateGalleryPager() {
  const firstThumbnail = elements.gallery.querySelector(".gallery-thumb");
  if (firstThumbnail) {
    const carouselRect = elements.galleryPager.getBoundingClientRect();
    const thumbnailRect = firstThumbnail.getBoundingClientRect();
    const thumbnailTop = thumbnailRect.top - carouselRect.top;
    const centerY = thumbnailTop + thumbnailRect.height / 2;
    elements.galleryPager.style.setProperty("--gallery-thumb-top", `${thumbnailTop}px`);
    elements.galleryPager.style.setProperty("--gallery-thumb-height", `${thumbnailRect.height}px`);
    elements.galleryPager.style.setProperty("--gallery-nav-center", `${centerY}px`);
  }
  const cards = [...elements.gallery.querySelectorAll(".gallery-card")];
  const firstCard = cards[0];
  const cardWidth = firstCard?.getBoundingClientRect().width || 0;
  const gap = Number.parseFloat(getComputedStyle(elements.gallery).columnGap) || 0;
  const step = cardWidth + gap;
  const desktop = window.matchMedia("(min-width: 961px)").matches;
  const desktopPagedGallery = desktop && elements.gallery.classList.contains("is-paged-desktop-gallery");
  const naturalWidth = cards.length * cardWidth + Math.max(0, cards.length - 1) * gap;
  const tutorialGallery = elements.gallery.classList.contains("is-tutorial-gallery");
  const desktopCarouselLimit = tutorialGallery ? 1320 : 1140;
  const availableCarouselWidth = Math.min(elements.galleryPager.parentElement.clientWidth, desktopCarouselLimit);
  const overflowing = desktopPagedGallery
    ? naturalWidth > availableCarouselWidth + 1
    : elements.gallery.scrollWidth - elements.gallery.clientWidth > 1;
  elements.galleryPager.classList.toggle("has-overflow", overflowing);
  if (desktopPagedGallery && overflowing && step > 0) {
    const availableWidth = Math.min(1064, Math.max(0, elements.galleryPager.clientWidth - 76));
    const visibleCards = Math.max(1, Math.min(5, Math.floor((availableWidth + gap) / step)));
    const visibleWidth = visibleCards * cardWidth + Math.max(0, visibleCards - 1) * gap;
    elements.gallery.style.setProperty("--gallery-visible-width", `${visibleWidth}px`);
    elements.galleryPager.style.setProperty("--gallery-visible-width", `${visibleWidth}px`);
  } else {
    elements.gallery.style.removeProperty("--gallery-visible-width");
    elements.galleryPager.style.removeProperty("--gallery-visible-width");
  }
  const visibleCount = step > 0
    ? Math.max(1, Math.floor((elements.gallery.clientWidth + gap) / step))
    : cards.length;
  const pageSize = Math.max(1, desktopPagedGallery ? Math.min(5, visibleCount) : visibleCount);
  const lastPageStart = Math.max(0, cards.length - pageSize);
  const galleryEnd = desktopPagedGallery ? lastPageStart * step : null;
  const maxScroll = Math.max(0, elements.gallery.scrollWidth - elements.gallery.clientWidth);
  const clipsLeft = overflowing && elements.gallery.scrollLeft > 1;
  const clipsRight = overflowing && elements.gallery.scrollLeft < maxScroll - 1;
  const galleryRect = elements.gallery.getBoundingClientRect();
  const carouselRect = elements.galleryPager.getBoundingClientRect();
  elements.galleryPager.style.setProperty("--gallery-grid-edge-left", `${galleryRect.left - carouselRect.left - 2}px`);
  elements.galleryPager.style.setProperty("--gallery-grid-edge-right", `${carouselRect.right - galleryRect.right - 2}px`);
  const thumbnails = [...elements.gallery.querySelectorAll(".gallery-thumb")];
  const clipsImageLeft = thumbnails.some((thumbnail) => {
    const rect = thumbnail.getBoundingClientRect();
    return rect.left < galleryRect.left - 1 && rect.right > galleryRect.left + 1;
  });
  const clipsImageRight = thumbnails.some((thumbnail) => {
    const rect = thumbnail.getBoundingClientRect();
    return rect.right > galleryRect.right + 1 && rect.left < galleryRect.right - 1;
  });
  elements.galleryPager.classList.toggle("has-left-overflow", clipsLeft);
  elements.galleryPager.classList.toggle("has-right-overflow", clipsRight);
  elements.galleryPager.classList.toggle("has-left-image-clip", clipsImageLeft);
  elements.galleryPager.classList.toggle("has-right-image-clip", clipsImageRight);
  elements.gallery.classList.toggle("is-overflowing", overflowing);
  elements.gallery.classList.toggle("is-centered", !overflowing);
  elements.galleryPrevious.disabled = !overflowing || elements.gallery.scrollLeft <= 1;
  elements.galleryNext.disabled = !overflowing || elements.gallery.scrollLeft >= (galleryEnd ?? maxScroll) - 1;
}

function pageGallery(direction) {
  const cards = [...elements.gallery.querySelectorAll(".gallery-card")];
  if (!cards.length) return;

  const firstCard = cards[0];
  const cardWidth = firstCard.getBoundingClientRect().width;
  const gap = Number.parseFloat(getComputedStyle(elements.gallery).columnGap) || 0;
  const desktopPagedGallery = (state.category === "videos" || state.category === "tutorials")
    && window.matchMedia("(min-width: 961px)").matches;
  const itemsPerPage = Math.max(1, Math.floor((elements.gallery.clientWidth + gap) / (cardWidth + gap)));
  const pageSize = desktopPagedGallery ? Math.min(5, itemsPerPage) : itemsPerPage;
  const step = cardWidth + gap;
  const maxScroll = Math.max(0, elements.gallery.scrollWidth - elements.gallery.clientWidth);
  const lastPageStart = Math.max(0, cards.length - pageSize);
  const currentIndex = Math.round(elements.gallery.scrollLeft / step);
  const targetIndex = direction > 0
    ? Math.min(lastPageStart, currentIndex + pageSize)
    : Math.max(0, currentIndex - pageSize);
  const targetScroll = desktopPagedGallery
    ? targetIndex * step
    : Math.max(0, Math.min(maxScroll, elements.gallery.scrollLeft + direction * step * pageSize));
  elements.gallery.scrollTo({ left: targetScroll, behavior: "smooth" });
}

function renderContent() {
  const item = currentItem();
  const category = currentCategory();
  clearVideo();
  elements.card.dataset.layout = category.layout;
  elements.card.setAttribute("aria-busy", "false");
  elements.panel.setAttribute("aria-labelledby", `tab-${state.category}`);
  renderProjectTitle(item);
  elements.description.textContent = state.language === "he" && item.descriptionHe ? item.descriptionHe : item.description;
  elements.title.dir = state.language === "he" ? "rtl" : "ltr";
  elements.description.dir = state.language === "he" ? "rtl" : "ltr";
  renderTools(item);
  if (category.layout === "creative") renderCreativeStage(item);
  else if (category.layout === "website") renderWebsiteStage(item);
  else renderVideoStage(item);

  const languageCopy = copy[state.language];
  const moreKey = { videos: "moreVideos", creatives: "moreCreatives", websites: "moreWebsites", tutorials: "moreTutorials" }[state.category];
  elements.galleryTitle.textContent = languageCopy[moreKey];
  elements.galleryTitle.id = "gallery-title";
  elements.galleryTitle.dir = state.language === "he" ? "rtl" : "ltr";
  renderGallery();
  document.querySelectorAll(".category-tabs [role=tab]").forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.dataset.category === state.category));
  });
  updateTabIndicator(true);
  scheduleMobileWebsitePhoneFit();
}

let activeFrameOnlyTransition = null;

function animateUpdate(update, { resizeCard = false } = {}) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (activeFrameOnlyTransition) {
    activeFrameOnlyTransition.layoutAnimation?.cancel();
    activeFrameOnlyTransition.fadeAnimations?.forEach((animation) => animation.cancel());
    activeFrameOnlyTransition.snapshot.remove();
    activeFrameOnlyTransition = null;
    elements.stage.style.visibility = "";
    elements.stage.style.opacity = "";
    elements.featuredCopy.style.opacity = "";
    elements.card.style.width = "";
    elements.card.style.height = "";
  }
  if (resizeCard && !reduceMotion) {
    const beforeCard = elements.card.getBoundingClientRect();
    const snapshot = elements.card.cloneNode(true);
    snapshot.classList.add("transition-snapshot");
    snapshot.setAttribute("aria-hidden", "true");
    snapshot.inert = true;
    snapshot.querySelector(".featured-card-frame")?.remove();
    snapshot.removeAttribute("id");
    snapshot.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
    Object.assign(snapshot.style, {
      position: "fixed",
      zIndex: "40",
      top: `${beforeCard.top}px`,
      left: `${beforeCard.left}px`,
      width: `${beforeCard.width}px`,
      height: `${beforeCard.height}px`,
      margin: "0",
      borderColor: "transparent",
      background: "transparent",
      overflow: "visible",
      pointerEvents: "none",
      viewTransitionName: "none",
    });
    document.body.append(snapshot);

    update();
    const afterCard = elements.card.getBoundingClientRect();
    const easing = getComputedStyle(document.documentElement).getPropertyValue("--ease-in-out").trim();
    // Keep page flow continuous while the frame changes size. The content itself
    // remains at its final dimensions; only the card's reserved width and height move.
    elements.card.style.width = `${beforeCard.width}px`;
    elements.card.style.height = `${beforeCard.height}px`;
    elements.stage.style.opacity = "0";
    elements.featuredCopy.style.opacity = "0";
    if (afterCard.width && afterCard.height) {
      const layoutAnimation = elements.card.animate([
        { width: `${beforeCard.width}px`, height: `${beforeCard.height}px` },
        { width: `${afterCard.width}px`, height: `${afterCard.height}px` },
      ], { duration: 280, easing, fill: "both" });
      const transition = { layoutAnimation, snapshot, fadeAnimations: [] };
      activeFrameOnlyTransition = transition;
      const finish = () => {
        if (activeFrameOnlyTransition !== transition) return;
        transition.snapshot.remove();
        // Remove the finished WAAPI fill effect so the next project can measure its natural height.
        transition.layoutAnimation.cancel();
        elements.stage.style.opacity = "";
        elements.featuredCopy.style.opacity = "";
        elements.card.style.width = "";
        elements.card.style.height = "";
        activeFrameOnlyTransition = null;
      };
      const dissolve = () => {
        if (activeFrameOnlyTransition !== transition) return;
        transition.fadeAnimations = [
          elements.stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing }),
          elements.featuredCopy.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing }),
          transition.snapshot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing }),
        ];
        const completion = [layoutAnimation.finished, ...transition.fadeAnimations.map((animation) => animation.finished)];
        Promise.allSettled(completion).then(finish);
      };
      // Crossfade the old and new content at the same time as the frame changes size.
      dissolve();
    } else {
      snapshot.remove();
      elements.stage.style.opacity = "";
      elements.featuredCopy.style.opacity = "";
      elements.card.style.width = "";
      elements.card.style.height = "";
    }
    return;
  }
  if (document.startViewTransition && !reduceMotion) {
    document.startViewTransition(update);
    return;
  }
  update();
}

function selectItem(id, { focusTitle = false } = {}) {
  if (state.selectedId === id) return;
  state.selectedId = id;
  animateUpdate(renderContent, { resizeCard: true });
  if (focusTitle) {
    window.setTimeout(() => {
      elements.title.tabIndex = -1;
      elements.title.focus({ preventScroll: true });
    }, 40);
  }
}

function selectCategory(category) {
  if (!categories[category] || category === state.category) return;
  state.category = category;
  state.selectedId = currentCategory().selected;
  animateUpdate(renderContent, { resizeCard: true });
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    state.language = button.dataset.language;
    applyLanguage();
  });
});

document.querySelectorAll(".category-tabs").forEach((tablist) => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectCategory(tab.dataset.category));
    tab.addEventListener("keydown", (event) => {
      let next = null;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        tabs[next].focus();
        tabs[next].click();
      }
    });
  });
});

elements.galleryPrevious.addEventListener("click", () => pageGallery(-1));
elements.galleryNext.addEventListener("click", () => pageGallery(1));
elements.gallery.addEventListener("scroll", () => requestAnimationFrame(updateGalleryPager), { passive: true });
window.addEventListener("resize", updateGalleryPager, { passive: true });
elements.websiteDesktopImage.addEventListener("load", updateWebsiteCaptureScroll);
elements.websiteMobileImage.addEventListener("load", updateWebsiteCaptureScroll);
window.addEventListener("resize", updateWebsiteCaptureScroll, { passive: true });
window.addEventListener("resize", scheduleMobileWebsitePhoneFit, { passive: true });
if ("ResizeObserver" in window) {
  const websitePhoneFitObserver = new ResizeObserver(scheduleMobileWebsitePhoneFit);
  websitePhoneFitObserver.observe(elements.websitePreview);
  websitePhoneFitObserver.observe(elements.title);
}
elements.websitePreview.addEventListener("click", (event) => {
  if (elements.websitePreview.classList.contains("is-static-preview") || !window.matchMedia("(hover: none)").matches) return;
  const device = event.target.closest(".website-desktop, .website-phone");
  if (device) device.classList.toggle("is-scroll-playing");
});

const navShell = document.querySelector(".category-nav-shell");
const categoryNav = document.querySelector(".category-nav");
let scrollTicking = false;
function syncCompactNavigation() {
  const smallViewport = window.matchMedia("(max-width: 960px)").matches;
  const shouldCompact = !smallViewport && navShell.getBoundingClientRect().top <= -30;
  categoryNav.classList.toggle("is-compact", shouldCompact);
  scrollTicking = false;
}
function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(syncCompactNavigation);
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", syncCompactNavigation, { passive: true });
window.addEventListener("resize", () => {
  updateTabIndicator();
}, { passive: true });
if ("ResizeObserver" in window) {
  const tabResizeObserver = new ResizeObserver(() => {
    updateTabIndicator();
  });
  tabResizeObserver.observe(elements.tabs);
  elements.tabs.querySelectorAll('[role="tab"]').forEach((tab) => tabResizeObserver.observe(tab));
}

const softwareRail = document.querySelector(".software-rail");
if (softwareRail) {
  const softwareMeasureCanvas = document.createElement("canvas");
  const softwareMeasureContext = softwareMeasureCanvas.getContext("2d");
  softwareRail.querySelectorAll(".software-label").forEach((label) => {
    const name = label.textContent.trim();
    if (!name.startsWith("Adobe ")) return;
    const secondLine = name.slice("Adobe ".length);
    label.dataset.secondLine = secondLine;
    label.replaceChildren(document.createTextNode("Adobe"), document.createElement("br"), document.createTextNode(secondLine));
  });
  const measureSoftwareLabel = (label) => {
    const forcedAdobeLine = label.dataset.secondLine;
    const words = label.textContent.trim().split(/\s+/).filter(Boolean);
    if (!softwareMeasureContext || !words.length) return Math.ceil(label.scrollWidth);
    const labelStyle = getComputedStyle(label);
    softwareMeasureContext.font = `${labelStyle.fontStyle} ${labelStyle.fontWeight} ${labelStyle.fontSize} ${labelStyle.fontFamily}`;
    const measure = (text) => softwareMeasureContext.measureText(text).width;
    if (forcedAdobeLine) return Math.ceil(Math.max(measure("Adobe"), measure(forcedAdobeLine)));
    if (words.length === 1) return Math.ceil(measure(words[0]));
    let balancedWidth = Infinity;
    for (let split = 1; split < words.length; split += 1) {
      const firstLine = words.slice(0, split).join(" ");
      const secondLine = words.slice(split).join(" ");
      balancedWidth = Math.min(balancedWidth, Math.max(measure(firstLine), measure(secondLine)));
    }
    return Math.ceil(balancedWidth);
  };
  const sizeSoftwareLabels = () => {
    if (!window.matchMedia("(min-width: 961px)").matches) return;
    if (document.fonts && document.fonts.status !== "loaded") return;
    const items = [...softwareRail.querySelectorAll('.software-set:not([aria-hidden="true"]) .software-item')];
    items.forEach((item) => {
      const label = item.querySelector(".software-label");
      if (!label) return;
      const labelWidth = measureSoftwareLabel(label);
      item.style.setProperty("--label-width", `${labelWidth}px`);
      item.style.setProperty("--item-expanded-width", `${56 + 14 + labelWidth}px`);
    });
    softwareRail.classList.add("is-labels-ready");
  };
  const softwareItems = [...softwareRail.querySelectorAll('.software-set:not([aria-hidden="true"]) .software-item')];
  const adjustSoftwareGaps = (item, open) => {
    if (!window.matchMedia("(min-width: 961px)").matches) return;
    item.style.removeProperty("margin-right");
    item.style.removeProperty("margin-left");
    if (!open || !softwareRail.classList.contains("is-labels-ready")) return;
    const label = item.querySelector(".software-label");
    if (!label || softwareItems.length < 3) return;
    const extraWidth = 14 + measureSoftwareLabel(label);
    const availableGapWidth = softwareRail.querySelector(".software-track").clientWidth - softwareItems.length * 56 - extraWidth;
    const adjacentGap = 12;
    const margin = (adjacentGap * (softwareItems.length - 1) - availableGapWidth) / (softwareItems.length - 2);
    if (margin < 0 && item !== softwareItems.at(-1)) item.style.setProperty("margin-right", `${margin}px`);
  };
  softwareItems.forEach((item) => {
    item.addEventListener("pointerenter", () => adjustSoftwareGaps(item, true));
    item.addEventListener("pointerleave", () => {
      if (!item.matches(":focus-visible")) adjustSoftwareGaps(item, false);
    });
    item.addEventListener("focusin", () => adjustSoftwareGaps(item, true));
    item.addEventListener("focusout", () => {
      if (!item.matches(":hover")) adjustSoftwareGaps(item, false);
    });
  });
  if (document.fonts?.ready) document.fonts.ready.then(sizeSoftwareLabels);
  else sizeSoftwareLabels();
  window.addEventListener("resize", sizeSoftwareLabels, { passive: true });

  const pauseSoftwareMarquee = () => softwareRail.classList.add("is-paused");
  const resumeSoftwareMarquee = () => softwareRail.classList.remove("is-paused");
  softwareRail.addEventListener("pointerdown", pauseSoftwareMarquee, { passive: true });
  softwareRail.addEventListener("pointerup", resumeSoftwareMarquee, { passive: true });
  softwareRail.addEventListener("pointercancel", resumeSoftwareMarquee, { passive: true });
  softwareRail.addEventListener("pointerleave", resumeSoftwareMarquee, { passive: true });
}

elements.play.addEventListener("click", () => {
  const item = currentItem();
  if (!item.vimeoId) return;
  elements.video.src = `https://player.vimeo.com/video/${item.vimeoId}?autoplay=1&title=0&byline=0&portrait=0`;
  elements.video.title = `${labelFor(item, "title")} — Vimeo video player`;
  elements.video.hidden = false;
  elements.poster.hidden = true;
  elements.play.hidden = true;
  elements.mediaFrame.classList.add("is-playing");
});

if (window.portfolioContacts?.email) {
  const mailto = `mailto:${window.portfolioContacts.email}`;
  document.querySelector("#mobile-email-link").href = mailto;
  document.querySelector("#footer-email-link").href = mailto;
}
if (window.portfolioContacts?.linkedin) {
  document.querySelector("#linkedin-link").href = window.portfolioContacts.linkedin;
}
if (window.portfolioContacts?.whatsapp) {
  document.querySelector("#mobile-whatsapp-link").href = window.portfolioContacts.whatsapp;
  document.querySelector("#footer-whatsapp-link").href = window.portfolioContacts.whatsapp;
}

renderContent();
syncCompactNavigation();

const heroTitle = document.querySelector(".hero h1");
const heroRole = document.querySelector(".hero-role");
const heroSpecialty = document.querySelector(".hero-specialty");
const heroBio = document.querySelector(".hero-bio");
const heroContent = document.querySelector(".hero-content");
const heroContactBlock = document.querySelector(".hero-contact-block");
let heroTypographyFrame = 0;

function syncMobilePortraitCenter() {
  if (!heroContent || !heroContactBlock) return;
  if (!window.matchMedia("(max-width: 960px)").matches) {
    heroContent.style.removeProperty("--portrait-shift-x");
    return;
  }
  const contentBounds = heroContent.getBoundingClientRect();
  const contactBounds = heroContactBlock.getBoundingClientRect();
  const reservedLeft = Math.max(0, contactBounds.right - contentBounds.left);
  heroContent.style.setProperty("--portrait-shift-x", `${reservedLeft / 2}px`);
}

function fitHeroTypography() {
  const heroLabels = [heroTitle, heroRole, heroSpecialty];
  if (!heroTitle || !heroRole || !heroSpecialty || !heroBio) return;

  cancelAnimationFrame(heroTypographyFrame);
  heroTypographyFrame = requestAnimationFrame(() => {
    const titleEndPadding = Number.parseFloat(getComputedStyle(heroTitle).paddingInlineEnd) || 0;
    const targetWidth = Math.max(0, heroBio.getBoundingClientRect().width - titleEndPadding);
    if (!targetWidth) return;

    heroLabels.forEach((label) => {
      label.style.removeProperty("font-size");
      label.style.whiteSpace = "nowrap";
    });

    const getTextMetrics = (element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const measuredWidth = range.getBoundingClientRect().width;
      const baseFontSize = Number.parseFloat(getComputedStyle(element).fontSize);
      range.detach?.();
      return { measuredWidth, baseFontSize };
    };

    const title = getTextMetrics(heroTitle);
    const role = getTextMetrics(heroRole);
    const specialty = getTextMetrics(heroSpecialty);
    if ([title, role, specialty].some(({ measuredWidth, baseFontSize }) => !measuredWidth || !baseFontSize)) return;

    const titleSize = title.baseFontSize * (targetWidth / title.measuredWidth);
    if (window.innerWidth <= 600) {
      const referenceWidth = targetWidth + (600 - window.innerWidth);
      const roleSizeAtReference = role.baseFontSize * (referenceWidth * 0.66 / role.measuredWidth);
      const specialtySizeAtReference = specialty.baseFontSize * (referenceWidth * 0.33 / specialty.measuredWidth);
      const widestFixedLabel = Math.max(referenceWidth * 0.66, referenceWidth * 0.33);
      const sharedScale = Math.min(1, targetWidth / widestFixedLabel);

      heroTitle.style.fontSize = `${titleSize}px`;
      heroRole.style.fontSize = `${roleSizeAtReference * sharedScale}px`;
      heroSpecialty.style.fontSize = `${specialtySizeAtReference * sharedScale}px`;
      return;
    }

    heroTitle.style.fontSize = `${titleSize}px`;
    heroRole.style.fontSize = `${role.baseFontSize * (targetWidth * 0.66 / role.measuredWidth)}px`;
    heroSpecialty.style.fontSize = `${specialty.baseFontSize * (targetWidth * 0.33 / specialty.measuredWidth)}px`;
  });
}

window.addEventListener("resize", fitHeroTypography, { passive: true });
window.addEventListener("resize", syncMobilePortraitCenter, { passive: true });
if ("ResizeObserver" in window && heroBio) new ResizeObserver(fitHeroTypography).observe(heroBio);
if (heroTitle?.parentElement) new MutationObserver(fitHeroTypography).observe(heroTitle.parentElement, { childList: true, characterData: true, subtree: true });
if (document.fonts?.ready) document.fonts.ready.then(fitHeroTypography);
else fitHeroTypography();
if (heroContactBlock) {
  if ("ResizeObserver" in window) new ResizeObserver(syncMobilePortraitCenter).observe(heroContactBlock);
  new MutationObserver(syncMobilePortraitCenter).observe(heroContactBlock, { childList: true, characterData: true, subtree: true });
  if (document.fonts?.ready) document.fonts.ready.then(syncMobilePortraitCenter);
  syncMobilePortraitCenter();
}

