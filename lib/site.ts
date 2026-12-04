// Central place for business details and course content.
// Edit text, prices and links here; every page reads from this file.

export const site = {
  name: "Alhuda Tutors",
  url: "https://alhudatutors.com",
  description:
    "Learn Quran online with expert tutors. One-on-one live classes in Noorani Qaida, Nazra, Tajweed, Hifz, Quran with Translation and Islamic Studies for kids.",
  email: "contact@alhudatutors.com",
  phoneDisplay: "+92 300 789 9688",
  phoneHref: "tel:+923007899688",
  whatsappHref: "https://wa.me/+923007899688",
  trialHref: "https://calendly.com/alhudatutors786/30min",
  address: "Model Town -- A , Gulberg Road Bahawalpur",
  mapQuery: "Bahawalpur",
  social: {
    facebook: "https://www.facebook.com/alhuda.quran.tutors",
    instagram: "https://www.instagram.com/tutorsalhuda",
    whatsapp: "https://whatsapp.com/channel/0029VbCrpGq4CrfZnwRCZA3K",
    // The live site shows YouTube and TikTok icons without links. Add the URLs here to show them.
    youtube: "",
    tiktok: "",
  },
} as const;

export type Plan = {
  name: string;
  blurb: string;
  price: string;
  features: string[];
  popular?: boolean;
};

export type Course = {
  slug: string;
  name: string;
  image: string;
  cardText: string;
  students: string;
  rating: string;
  // Course page
  badge: string;
  headlineStart: string;
  intro: string;
  sectionLabel: string;
  modules: { title: string; text: string; outcome: string }[];
  plans: Plan[];
};

const planBlurbs = {
  beginner: "A starting option for learners beginning with the basics.",
  intermediate: "For learners ready to continue building their reading skills.",
  advance: "For learners working on more developed Qaida reading skills.",
};

const plans = (b: string[], i: string[], a: string[]): Plan[] => [
  { name: "Beginner", blurb: planBlurbs.beginner, price: "$30", features: b },
  { name: "Intermediate", blurb: planBlurbs.intermediate, price: "$40", features: i, popular: true },
  { name: "Advance", blurb: planBlurbs.advance, price: "$50", features: a },
];

export const courses: Course[] = [
  {
    slug: "noorani-qaida",
    name: "Noorani Qaida",
    image: "/images/courses/noorani-qaida.jpg",
    cardText: "Build a strong foundation in Quranic reading with clear guidance for beginners.",
    students: "1300+",
    rating: "5.0/5.0",
    badge: "Noorani Qaida Course",
    headlineStart: "Learn Noorani Qaida with",
    intro:
      "Learn the Noorani Qaida step by step with expert tutors, covering Arabic letters, pronunciation, joining rules and essential reading principles.",
    sectionLabel: "Noorani Qaida",
    modules: [
      {
        title: "Arabic Alphabets",
        text: "In the first module, you will learn to recognize all 29 Arabic letters in their isolated forms. You'll understand the different shapes of each letter and how they look at the beginning, middle, and end of words. This is the foundation of all Quranic reading.",
        outcome: "Recognize and distinguish Arabic letters",
      },
      {
        title: "Harakat – Short Vowels",
        text: "Here you'll learn about the three short vowels in Arabic: Fatha (زَبر), Kasra (زیر), and Damma (پیش). These diacritical marks change the sound of letters and are essential for proper pronunciation.",
        outcome: "Read simple letter combinations with short vowels.",
      },
      {
        title: "Letter Pronunciation",
        text: "This module focuses on the correct articulation points of each Arabic letter. You'll learn exactly where each letter originates from the throat, tongue, lips, or nasal cavity. Proper Makharij is essential for beautiful and correct Quran recitation.",
        outcome: "Develop clearer, more accurate letter sounds",
      },
      {
        title: "Tanween – Double Vowels",
        text: "Tanween refers to the doubling of short vowels at the end of words. You'll learn double fatha (تنوین نصب), double kasra (تنوین جر), and double damma (تنوین رفع). This is a common feature in Quranic Arabic.",
        outcome: "Handle common vowel and consonant-ending patterns",
      },
      {
        title: "Joined Letters",
        text: "Arabic script changes when letters join together. In this module, you'll learn how letters connect to form words. You'll practice reading simple words by joining letters correctly, understanding the different forms of each letter.",
        outcome: "Recognize and practise connected reading patterns.",
      },
      {
        title: "Madd – Elongation",
        text: "Madd rules determine how long to stretch certain vowel sounds. You'll learn about short and long vowels, the different types of Madd, and when to apply elongation in recitation.",
        outcome: "Read common Madd exercises more confidently",
      },
    ],
    plans: plans(
      ["30 mins session", "3 classes per week", "Letter recognition and basic Makharij practice", "Slow-paced lessons for complete beginners", "Monthly progress update"],
      ["30 mins session", "5 classes per week", "Letter recognition and basic Makharij practice", "Slow-paced lessons for complete beginners", "Monthly progress update"],
      ["30 mins session", "6 classes per week", "Letter recognition and basic Makharij practice", "Slow-paced lessons for complete beginners", "Monthly progress update"],
    ),
  },
  {
    slug: "nazra-quran",
    name: "Nazra Quran",
    image: "/images/courses/nazra-quran.jpg",
    cardText: "Learn to read the Quran fluently with correct pronunciation and basic Tajweed.",
    students: "1000+",
    rating: "5.0/5.0",
    badge: "Nazra Quran Course",
    headlineStart: "Learn Nazra Quran with",
    intro:
      "Learn to read the Holy Quran(Nazra) with proper pronunciation and tajweed, step by step, under the guidance of expert Quran tutors.",
    sectionLabel: "Nazra Quran",
    modules: [
      { title: "Arabic Alphabets", text: "Recognize Arabic letters, learn their names and sounds, and identify different written forms.", outcome: "letter recognition" },
      { title: "Vowels & Madd (Stretching)", text: "Learn short vowels (Harakat) and foundational long-vowel patterns to distinguish short from extended sounds.", outcome: "basic reading and vowel awareness" },
      { title: "Pronunciation & Makharij", text: "Practise articulation points through demonstrations, repetition and tutor feedback.", outcome: "clearer letter sounds" },
      { title: "Sukoon & Tanween", text: "Master the resting sign (Sukoon) for connecting letters and double vowels (Tanween) producing the 'N' sound.", outcome: "syllable joining and blending" },
      { title: "Essential Tajweed Rules", text: "Learn rules like Ghunnah, Qalqalah, Ikhfa, and Idgham to apply essential nasal and echoing sounds properly.", outcome: "rhythmic and rule-based recitation" },
      { title: "Fluent Quran Recitation", text: "Progress systematically from short Surahs to reading the entire Quran with proper pauses (Waqf) and high fluency.", outcome: "independent cover-to-cover reading" },
    ],
    plans: plans(
      ["30 mins session", "3 classes per week", "Focus on improving letter recognition & fluency", "Correction of basic pronunciation mistakes", "Slow-paced reading practice for beginners", "Monthly progress update"],
      ["30 mins session", "5 classes per week", "Continuous fluency-building exercises", "Tajweed basics applied during recitation", "Regular correction of common errors", "Weekly reading progress summary"],
      ["30 mins session", "6 classes per week", "Intensive fluency + strong Tajweed application", "Verse-by-verse correction and pacing guidance", "Priority scheduling + detailed progress tracking", "Access to practice audio & session recordings"],
    ),
  },
  {
    slug: "tajweed",
    name: "Tajweed",
    image: "/images/courses/tajweed.jpg",
    cardText: "Master proper pronunciation and advanced rules for flawless Quranic recitation.",
    students: "100+",
    rating: "4.8/5.0",
    badge: "Tajweed Course",
    headlineStart: "Learn Tajweed Quran with",
    intro:
      "Master Tajweed rules with proper pronunciation and read the Quran the right way, step by step, under the guidance of expert Quran tutors.",
    sectionLabel: "Tajweed",
    modules: [
      { title: "Articulation Points (Makharij)", text: "Locate the specific origins of Arabic letters in the throat, tongue, lips, and nose.", outcome: "precise letter pronunciation" },
      { title: "Characteristics of Letters (Sifat)", text: "Master the permanent and temporary traits of letters, such as heavy/light sounds (Tafkheem/Tarqeeq) and echoing (Qalqalah).", outcome: "authentic Arabic accent and tone" },
      { title: "Rules of Noon & Meem Sakinah", text: "Apply rules for static Noon and Meem, including merging (Idgham), hiding (Ikhfa), changing (Iqlab), and clearing (Izhar).", outcome: "correct nasalization (Ghunnah) and blending" },
      { title: "Rules of Madd (Lengthening)", text: "Learn the different types of elongation (Madd Al-Asli and Madd Al-Far'ee) and how many counts to stretch each vowel.", outcome: "rhythmic and balanced recitation timing" },
      { title: "Rules of Stopping & Starting (Waqf-o-Ibtida)", text: "Recognize punctuation marks in the Quran to know where to pause, breathe, and how to correctly restart a verse.", outcome: "continuous reading without altering the meaning" },
      { title: "Practical Application & Evaluation", text: "Recite advanced passages under expert supervision to eliminate hidden mistakes (Lahn-e-Khafi) and gain certification.", outcome: "flawless, fluent, and confident recitation" },
    ],
    plans: plans(
      ["30 mins session", "3 classes per week", "Introduction to basic Tajweed rules (Makharij & Sifaat)", "Focused correction of common recitation mistakes", "Access to digital Tajweed reference sheets", "Monthly progress update"],
      ["30 mins session", "5 classes per week", "Detailed Tajweed application in daily recitation", "Regular pronunciation and articulation correction", "Weekly progress report with guidance for home practice", "Audio examples and practice worksheets included"],
      ["30 mins session", "6 classes per week", "Intensive practice with advanced Tajweed rules (Idgham, Qalqalah, Madd)", "Personalized feedback and session recordings", "Priority scheduling + detailed weekly progress tracking", "Step-by-step mastery plan for fluent, error-free recitation"],
    ),
  },
  {
    slug: "hifz-ul-quran",
    name: "Hifz-ul-Quran",
    image: "/images/courses/hifz-ul-quran.jpg",
    cardText: "Memorize the Quran confidently with expert guidance and structured lessons.",
    students: "300+",
    rating: "4.9/5.0",
    badge: "Hifz-ul-Quran Course",
    headlineStart: "Hifz-ul-Quran Course with",
    intro: "A structured and proven Hifz program to help your child memorize the Holy Quran step by step.",
    sectionLabel: "Hifz-ul-Quran",
    modules: [
      { title: "Foundation & Tajweed Check", text: "Assess your current reading level and perfect your pronunciation rules (Makharij) before beginning memorization.", outcome: "error-free baseline recitation" },
      { title: "Sabak (New Daily Lesson)", text: "Memorize a new, specific portion of verses daily using rhythmic repetition, proper Tajweed, and expert one-on-one tutor guidance.", outcome: "steady, accurate daily memorization progress" },
      { title: "Sabki (Recent Revision)", text: "Review the newly memorized pages from your current Juz (Para) every day to firmly lock them into your short-term memory.", outcome: "solid retention of the active chapter" },
      { title: "Manzil (Long-Term Retention)", text: "Recite older, previously memorized Juz parts on a systematic rotating schedule to transfer them into permanent long-term memory.", outcome: "preservation of all past memorization without forgetting" },
      { title: "Mutashabihat & Understanding", text: "Identify closely matching verses (Mutashabihat) across different Surahs while grasping basic meanings to avoid confusion during recitation.", outcome: "mental clarity and deep spiritual connection" },
      { title: "Stamina & Final Certification", text: "Practice reciting long sections fluently from memory without the text (Mushaf) to pass the final comprehensive Hifz evaluation.", outcome: "confident, certified Hafiz of the Holy Quran" },
    ],
    plans: plans(
      ["30 mins session", "3 Hifz classes per week", "Memorization of shorter Surahs and initial Juz portions", "Light revision drills for previously memorized verses", "Slow–paced memorization suitable for beginners", "One monthly progress review", "Access to digital Surah-by-Surah memorization sheets"],
      ["30 mins session", "4-5 classes per week", "Structured memorization plan for steady daily progress", "Regular revision cycles (Sabaq, Sabaqi, Manzil)", "Weekly progress report shared with parents/students", "Mistake-correction and fluency improvement sessions", "Access to teacher-guided revision audio"],
      ["30 mins session", "6 days a week intensive Hifz sessions", "Full Hifz tracking system (daily Sabaq + Sabaqi + Manzil)", "Faster memorization pace with close supervision", "Detailed bi-weekly progress evaluation", "Personalized revision strategy for retention", "Priority scheduling + direct teacher support"],
    ),
  },
  {
    slug: "quran-with-translation",
    name: "Quran with Translation",
    image: "/images/courses/quran-with-translation.jpg",
    cardText: "Read and understand the meaning of every verse with personalized instruction.",
    students: "50+",
    rating: "4.7/5.0",
    badge: "Quran With Translation Course",
    headlineStart: "Learn Quran Translation with",
    intro: "Learn to read the Holy Quran with accurate translation, and understand its timeless message.",
    sectionLabel: "Quran Translation",
    modules: [
      { title: "Tajweed & Accurate Recitation", text: "Perfect your Arabic pronunciation (Makharij) and baseline reading mechanics to recite verses smoothly and accurately.", outcome: "flawless textual recitation" },
      { title: "Vocabulary & Literal Meaning (Lafzi Tarjuma)", text: "Learn the word-for-word translation of common Quranic root words to build a foundational reading vocabulary.", outcome: "instant recognition of core Arabic words" },
      { title: "Contextual Translation (Ba-Muhawarah Tarjuma)", text: "Understand how words combine into complete sentences to grasp the smooth, idiomatic translation of full verses.", outcome: "clear comprehension of verse meanings" },
      { title: "Context of Revelation (Asbab al-Nuzul)", text: "Explore the historical backgrounds and reasons behind when and why specific verses were revealed to the Prophet (PBUH).", outcome: "deeper appreciation of the message's history" },
      { title: "Core Themes & Daily Lessons", text: "Analyze major Quranic themes—such as faith, ethics, commands, and parables—to extract actionable life lessons.", outcome: "connecting divine wisdom to daily choices" },
      { title: "Independent Reflection (Tadabbur)", text: "Develop the skills to confidently read, translate, and contemplate passages independently during your daily recitation.", outcome: "a lifelong, self-sustaining connection to the Quran" },
    ],
    plans: plans(
      ["30 mins session", "3 classes per week", "Learn to read Quran with basic understanding of meanings", "Focus on short Surahs and beginner-level translation", "Monthly progress update", "Access to digital study notes"],
      ["30 mins session", "5 classes per week", "Recitation with clear translation of each verse", "Tajweed applied for accurate pronunciation", "Weekly progress report", "Worksheets and guided practice audio"],
      ["30 mins session", "6 classes per week", "Intensive reading + in-depth verse-by-verse translation", "Priority scheduling + personalized comprehension guidance", "Detailed weekly tracking of recitation and understanding", "Session recordings & extra practice material"],
    ),
  },
  {
    slug: "islamic-studies-for-kids",
    name: "Islamic Studies for Kids",
    image: "/images/courses/islamic-studies-for-kids.jpg",
    cardText: "Engaging lessons that teach children the values, stories, and practices of Islam.",
    students: "350+",
    rating: "4.9/5.0",
    badge: "Islamic Studies For Kids",
    headlineStart: "Islamic Studies For Kids with",
    intro: "Teach your child the basic of islam — Quran, Hadith, Seerah and good manners in an engaging way.",
    sectionLabel: "Islamic Studies For Kids",
    modules: [
      { title: "Pillars of Faith (Aqeedah)", text: "Explore the five pillars of Islam and six pillars of Iman through fun, engaging, and interactive activities.", outcome: "clear understanding of Islamic foundations" },
      { title: "Basic Fiqh & Cleanliness", text: "Learn the practical steps of making Wudu and performing Salah through step-by-step visual guidance.", outcome: "confidence in daily prayer habits" },
      { title: "Daily Duas & Azkar", text: "Memorize essential daily supplications for waking up, eating, sleeping, and seeking protection.", outcome: "connecting Islamic habits to daily life" },
      { title: "Quranic & Prophetic Stories", text: "Discover inspiring lessons from the lives of the Prophets and stories mentioned in the Holy Quran.", outcome: "building strong moral values and character" },
      { title: "Islamic Morals & Akhlaq", text: "Practice kindness, honesty, respecting parents, and good manners toward family, friends, and neighbors.", outcome: "developing a gentle and positive Muslim identity" },
      { title: "Sunnah & Identity", text: "Adopt beautiful habits from the lifestyle of Prophet Muhammad (PBUH) to live confidently as a young Muslim.", outcome: "applying Islamic teachings proudly in daily routines" },
    ],
    plans: plans(
      ["30 mins session", "3 classes per week", "Introduction to basic Islamic concepts", "Simple Prophet stories and moral lessons", "Short duas and basic manners", "Monthly parent feedback update"],
      ["30 mins session", "5 classes per week", "Structured Islamic studies curriculum", "Stories, duas, and beginner fiqh topics", "Interactive worksheets and quizzes", "Weekly parent progress summary"],
      ["30 mins session", "6 classes per week", "Comprehensive Islamic studies modules", "Tafsir-for-kids style explanations of short Surahs", "Extra activities: worksheets, assessments, and projects", "Priority scheduling + detailed progress tracking"],
    ),
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export const features = [
  { icon: "graduation", title: "Expert Tutors", text: "Learn from highly qualified instructors with years of experience in online Quran teaching for students of all ages and levels." },
  { icon: "userCheck", title: "Personalized Learning", text: "Every student receives a structured plan tailored to their pace, level, and goals, ensuring effective progress in Quran learning." },
  { icon: "family", title: "Family Support", text: "We keep parents involved with regular updates, progress reports and dedicated support for every learner." },
  { icon: "clock", title: "Flexible Timing", text: "Learn at your convenience, across different time zones. Choose a time that fits your family's shedule." },
  { icon: "users", title: "Male & Female Tutors", text: "Choose what feel comfortable for you or your child. Engaging and easy-to-follow methods for young learners." },
  { icon: "curriculum", title: "Structured Curriculum", text: "Our courses follow a clear, step-by-step structure, ensuring consistent progress in memorization, recitation, and understanding." },
] as const;

export const stats = [
  { icon: "users", value: "3,000+", label: "Happy Students", text: "Guided to learn Quran online with personalized attention since 2015." },
  { icon: "calendar", value: "10+", label: "Years of Experience", text: "Experience in providing structured and effective Quran learning programs." },
  { icon: "tutors", value: "50+", label: "Qualified Tutors", text: "Expereinced and certified instructors dedicated to student growth." },
  { icon: "shield", value: "98%", label: "Parent Satisfaction", text: "Students achieve their memorization, recitation, and comprehension goals." },
] as const;

export const testimonials = [
  {
    name: "Omar Siddiqui",
    country: "UK",
    video: "/videos/student-omar-siddiqui.mp4",
    before: "Siddiqui is currently learning the Noorani Qaida in our one-to-one live sessions under the supervision of",
    teacher: "Teacher Hafiz Irfan",
  },
  {
    name: "Muhammad Furqan",
    country: "Canada",
    video: "/videos/student-muhammad-furqan.mp4",
    before: "Furqan is currently learning the Holy Quran with proper Tajweed in our one-to-one live sessions under the supervision of",
    teacher: "Qaria Maria Qubtiya",
  },
  {
    name: "Muhammad Bilal",
    country: "Saudi Arabia",
    video: "/videos/student-muhammad-bilal.mp4",
    before: "Muhammad is currently learning the Holy Quran with proper Tajweed in our one-to-one live sessions under the supervision of",
    teacher: "Qari Saeed Ahmad",
  },
];

export const faqs = [
  [
    { q: "Who can enroll in your courses?", a: "Students of all ages, from young children to adults, can join our programs according to their level." },
    { q: "How long is each class?", a: "Each session is 1 hour long, with flexible scheduling to fit the student’s routine." },
    { q: "How do I choose the right course for my child or myself?", a: "Our team provides guidance based on age, reading level, and learning goals to help select the most suitable course." },
  ],
  [
    { q: "Can I change my schedule if needed?", a: "Yes, we offer flexible rescheduling options to accommodate your needs." },
    { q: "How is student progress tracked?", a: "Regular assessments, feedback, and reports are provided to monitor improvement and ensure goals are met." },
    { q: "What materials do I need for online classes?", a: "Students need a Quran (physical or digital) and a device with internet access. Additional worksheets or resources are provided by tutors." },
  ],
];

export const team = [
  {
    name: "Qari Saeed Ahmad",
    role: "Quran Recitation / Tajweed Instructor",
    image: "/images/team/qari-saeed-ahmad.webp",
    qualifications: ["Hifz-ul-Quran (Jamia Naeemia, Lahore)", "Qira'at & Tajweed (Jamia Naeemia, Lahore)", "Dars-e-Nizami (Jamia Naeemia, Lahore)"],
    experience: ["07 years of Quran teaching experience.", "Expertise in Quranic interpretation (Tafsir)", "Knowledge of Hadith studies and Prophetic traditions."],
  },
  {
    name: "Qaria Maria Qubtiya",
    role: "Quran Recitation / Tajweed Instructor",
    image: "/images/team/qaria-maria-qubtiya.jpeg",
    qualifications: ["Hifz-ul-Quran (Jamia Naeemia, Lahore)", "Qira'at & Tajweed (Jamia Naeemia, Lahore)", "Dars-e-Nizami (Jamia Naeemia, Lahore)"],
    experience: ["07 years of Quran teaching experience.", "Expertise in Quranic interpretation (Tafsir)", "Knowledge of Hadith studies and Prophetic traditions."],
  },
  {
    name: "Qari Haq Nawaz",
    role: "Quran Qira'at / Tajweed & Islamic Education Expert",
    image: "/images/team/qari-haq-nawaz.webp",
    qualifications: [
      "Hifz-ul-Quran (Ahsan ul Uloom, Bahawalpur)",
      "Tajweed Certification (Jamia Madaniyyah, Bahawalpur)",
      "Shahadat Ul Aalmiyya (Jamia Madaniyyah, Bahawalpur)",
      "M.A. in Arabic (Islamia University, Bahawalpur)",
    ],
    experience: ["08 years of Quran teaching experience", "Online Quran teaching for children and adults", "Expertise in pronunciation, Makharij, and Tajweed"],
  },
];
