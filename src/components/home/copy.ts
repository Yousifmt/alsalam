// All home-page text, in English and Arabic. Edit wording here.
// Kept deliberately short: one idea per line, no paragraphs.

import type { Lang } from "@/lib/site";

// U+200E keeps the trailing "+" next to the Latin name inside Arabic sentences.
const A_PLUS = "CompTIA A+‎";
const SEC_PLUS = "CompTIA Security+‎";

type Stat = { value?: number; suffix?: string; text?: string; label: string };
type Item = { title: string; body: string };

export type HomeCopy = {
  hero: {
    badgeTag: string;
    badge: string;
    lead: string;
    rotating: string[];
    tail: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
    cards: {
      secMeta: string;
      aMeta: string;
      open: string;
      openSub: string;
      recognized: string;
      recognizedSub: string;
    };
  };
  stats: Stat[];
  about: { eyebrow: string; statement: string };
  why: {
    eyebrow: string;
    title: string;
    certs: Item;
    trainers: Item & { tags: string[] };
    inPerson: Item & { pin: string };
    monthly: Item & { months: string[]; now: string };
    career: Item;
  };
  courses: { eyebrow: string; title: string; subtitle: string; viewAll: string };
  journey: { eyebrow: string; title: string; steps: Item[] };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
    side: { title: string; body: string; cta: string; call: string };
  };
};

const en: HomeCopy = {
  hero: {
    badgeTag: "Now enrolling",
    badge: "A new batch starts every month",
    lead: "Your career in",
    rotating: ["Cybersecurity", "IT Support", "Networking", "Technology"],
    tail: "starts here.",
    subtitle: "Globally recognized CompTIA certifications, taught in person by expert trainers in Bahrain.",
    ctaPrimary: "Reserve your seat",
    ctaSecondary: "Explore courses",
    scroll: "Scroll",
    cards: {
      secMeta: "2 Weeks · In-person",
      aMeta: "1 Month · In-person",
      open: "Registration open",
      openSub: "Next batch",
      recognized: "Globally recognized",
      recognizedSub: "CompTIA certifications",
    },
  },
  stats: [
    { value: 2, label: "CompTIA tracks" },
    { value: 12, label: "Intakes a year" },
    { value: 100, suffix: "%", label: "In-person" },
    { text: "Global", label: "Recognition" },
  ],
  about: {
    eyebrow: "Who we are",
    statement:
      "We turn ambition into certified skills, with professional training that prepares you for today’s job market.",
  },
  why: {
    eyebrow: "Why Al-Salam",
    title: "Everything you need to get certified",
    certs: { title: "Recognized certifications", body: "CompTIA credentials employers trust worldwide." },
    trainers: {
      title: "Expert trainers",
      body: "Certified, with real-world experience.",
      tags: ["Certified", "Hands-on", "Supportive"],
    },
    inPerson: { title: "Face-to-face", body: "Real classrooms in Al Seef.", pin: "Al Seef · Bahrain" },
    monthly: {
      title: "A batch every month",
      body: "Pick your month, start right away.",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      now: "Now",
    },
    career: { title: "Career support", body: "Guidance toward your next role." },
  },
  courses: {
    eyebrow: "Programs",
    title: "Choose your track",
    subtitle: "From your first IT role to a career in cybersecurity.",
    viewAll: "View all courses",
  },
  journey: {
    eyebrow: "How it works",
    title: "Four steps to certified",
    steps: [
      { title: "Choose your track", body: "A+ if you’re new to IT, Security+ if you know networking." },
      { title: "Register in minutes", body: "Message us on WhatsApp or send the form." },
      { title: "Join the next batch", body: "New batches start every month." },
      { title: "Get certified", body: "Walk out exam-ready and career-ready." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions? Answered.",
    items: [
      {
        q: "Do I need prior IT experience?",
        a: "Not for CompTIA A+. For CompTIA Security+, basic networking knowledge helps.",
      },
      { q: "Are the courses in person?", a: "Yes, all courses run in person at our centre in Al Seef, Bahrain." },
      { q: "When does the next batch start?", a: "Every month. Message us on WhatsApp to reserve your seat." },
      { q: "How long are the courses?", a: "CompTIA A+ takes one month; CompTIA Security+ takes two weeks." },
    ],
    side: {
      title: "Still have a question?",
      body: "We’ll help you pick the right course.",
      cta: "Chat on WhatsApp",
      call: "Call 17686200",
    },
  },
};

const ar: HomeCopy = {
  hero: {
    badgeTag: "التسجيل مفتوح",
    badge: "دفعة جديدة تنطلق كل شهر",
    lead: "مستقبلك المهني في",
    rotating: ["الأمن السيبراني", "الدعم التقني", "عالم الشبكات", "تقنية المعلومات"],
    tail: "يبدأ من هنا.",
    subtitle: "شهادات CompTIA المعترف بها عالميًا، بتدريب حضوري مع مدرّبين خبراء في البحرين.",
    ctaPrimary: "احجز مقعدك الآن",
    ctaSecondary: "استكشف الدورات",
    scroll: "اكتشف المزيد",
    cards: {
      secMeta: "أسبوعان · حضوري",
      aMeta: "شهر واحد · حضوري",
      open: "التسجيل مفتوح",
      openSub: "للدفعة القادمة",
      recognized: "معترف بها عالميًا",
      recognizedSub: "شهادات CompTIA",
    },
  },
  stats: [
    { value: 2, label: "مسارات CompTIA" },
    { value: 12, label: "دفعة سنويًا" },
    { value: 100, suffix: "%", label: "حضوري" },
    { text: "عالمي", label: "اعتراف" },
  ],
  about: {
    eyebrow: "من نحن",
    statement: "نحوّل طموحك إلى مهارات معتمدة، بتدريب احترافي يجهّزك لسوق العمل اليوم.",
  },
  why: {
    eyebrow: "لماذا مركز السلام",
    title: "كل ما تحتاجه لتنال شهادتك",
    certs: { title: "شهادات معتمدة", body: "شهادات CompTIA يثق بها أصحاب العمل حول العالم." },
    trainers: {
      title: "مدرّبون خبراء",
      body: "معتمدون وبخبرة عملية حقيقية.",
      tags: ["معتمدون", "تطبيق عملي", "متابعة مستمرة"],
    },
    inPerson: { title: "تدريب حضوري", body: "قاعات حقيقية في السيف.", pin: "السيف · البحرين" },
    monthly: {
      title: "دفعة كل شهر",
      body: "اختر شهرك وابدأ فورًا.",
      months: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
      now: "الآن",
    },
    career: { title: "دعم مهني", body: "إرشاد نحو وظيفتك التالية." },
  },
  courses: {
    eyebrow: "البرامج التدريبية",
    title: "اختر مسارك",
    subtitle: "من أول وظيفة في التقنية إلى مهنة في الأمن السيبراني.",
    viewAll: "عرض كل الدورات",
  },
  journey: {
    eyebrow: "كيف تبدأ",
    title: "أربع خطوات نحو شهادتك",
    steps: [
      { title: "اختر مسارك", body: `${A_PLUS} للمبتدئين، و${SEC_PLUS} لمن يعرف الشبكات.` },
      { title: "سجّل في دقائق", body: "راسلنا على واتساب أو عبّئ النموذج." },
      { title: "انضم إلى الدفعة القادمة", body: "دفعات جديدة تنطلق كل شهر." },
      { title: "احصل على شهادتك", body: "اخرج جاهزًا للاختبار ولسوق العمل." },
    ],
  },
  faq: {
    eyebrow: "الأسئلة الشائعة",
    title: "لديك سؤال؟ إليك الإجابة.",
    items: [
      {
        q: "هل أحتاج إلى خبرة سابقة؟",
        a: `لا لدورة ${A_PLUS}. أما ${SEC_PLUS} فتساعدك فيها معرفة أساسيات الشبكات.`,
      },
      { q: "هل الدورات حضورية؟", a: "نعم، جميع الدورات حضورية في مركزنا بمنطقة السيف في البحرين." },
      { q: "متى تبدأ الدفعة القادمة؟", a: "كل شهر. راسلنا على واتساب لحجز مقعدك." },
      { q: "ما مدة الدورات؟", a: `${A_PLUS} شهر واحد، و${SEC_PLUS} أسبوعان.` },
    ],
    side: {
      title: "ما زال لديك سؤال؟",
      body: "سنساعدك على اختيار الدورة المناسبة.",
      cta: "تحدّث معنا على واتساب",
      call: "اتصل على 17686200",
    },
  },
};

export const HOME_COPY: Record<Lang, HomeCopy> = { en, ar };
