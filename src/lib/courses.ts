// The course catalogue, in English and Arabic. Cards, the courses page and the
// course detail pages all read from here — add or edit a course in this file only.

import type { Lang } from "@/lib/site";

export type CourseIcon = "Laptop2" | "ShieldCheck";
export type CourseSlug = "comptia-a-plus" | "comptia-security-plus";

export type CourseCopy = {
  /** Short text for cards */
  description: string;
  /** Longer text for the top of the detail page */
  summary: string;
  duration: string;
  mode: string;
  startDate: string;
  level: string;
  careers: string[];
  outcomes: string[];
  prerequisites: string[];
  audience: string[];
  syllabus: { title: string; points: string[] }[];
  /** Prefilled WhatsApp message for "Register now" */
  registrationMessage: string;
};

export type Course = {
  slug: CourseSlug;
  title: string;
  icon: CourseIcon;
  image: { src: string; aiHint?: string };
} & Record<Lang, CourseCopy>;

// U+200E keeps the trailing "+" next to the Latin name inside Arabic sentences.
const A_PLUS = "CompTIA A+‎";
const SEC_PLUS = "CompTIA Security+‎";

export const COURSES: Course[] = [
  {
    slug: "comptia-a-plus",
    title: "CompTIA A+",
    icon: "Laptop2",
    image: { src: "/images/Information-Technology.jpg", aiHint: "computer technician and hardware" },
    en: {
      description:
        "Your foundation in hardware, operating systems and IT support.",
      summary:
        "Start your IT career with CompTIA A+. Foundational knowledge in hardware, operating systems, troubleshooting, and support skills for entry-level IT roles.",
      duration: "1 Month",
      mode: "In-person",
      startDate: "New batches every month",
      level: "Beginner-friendly",
      careers: ["IT Support Specialist", "Helpdesk Technician", "Desktop Support"],
      outcomes: [
        "Build and configure PCs, laptops, and peripherals",
        "Install, configure, and support Windows/macOS/Linux basics",
        "Troubleshoot common hardware, OS, and network issues",
      ],
      prerequisites: ["Basic computer usage"],
      audience: ["IT beginners", "Helpdesk trainees", "Students shifting to IT"],
      syllabus: [
        { title: "Hardware Fundamentals", points: ["CPU, RAM, storage", "Motherboards, PSU, I/O"] },
        { title: "Operating Systems", points: ["Windows, macOS, Linux basics", "Installations & imaging"] },
        { title: "Troubleshooting", points: ["Boot issues", "Peripherals", "Documentation & tickets"] },
      ],
      registrationMessage: "I'm interested in the CompTIA A+ course.",
    },
    ar: {
      description: "أساسك في العتاد وأنظمة التشغيل والدعم التقني.",
      summary: `ابدأ مسيرتك في تقنية المعلومات مع ${A_PLUS}. تغطي هذه الدورة أساسيات العتاد وأنظمة التشغيل واستكشاف الأخطاء وإصلاحها ومهارات الدعم للأدوار المبتدئة في مجال تقنية المعلومات.`,
      duration: "شهر واحد",
      mode: "حضوري",
      startDate: "دفعات جديدة كل شهر",
      level: "مناسبة للمبتدئين",
      careers: ["أخصائي دعم تقني", "فني مكتب المساعدة (Helpdesk)", "دعم أجهزة المستخدمين"],
      outcomes: [
        "بناء وتهيئة أجهزة الحاسوب والمحمول والملحقات",
        "تثبيت وتهيئة ودعم أساسيات Windows / macOS / Linux",
        "استكشاف مشاكل العتاد وأنظمة التشغيل والشبكات الشائعة وإصلاحها",
      ],
      prerequisites: ["إلمام أساسي باستخدام الحاسوب"],
      audience: [
        "المبتدئون في تقنية المعلومات",
        "متدربو مكاتب الدعم الفني (Helpdesk)",
        "الطلاب الراغبون بالانتقال إلى مجال تقنية المعلومات",
      ],
      syllabus: [
        {
          title: "أساسيات العتاد",
          points: [
            "المعالج (CPU)، الذاكرة (RAM)، التخزين",
            "اللوحات الأم، مزوّدات الطاقة (PSU)، منافذ الإدخال/الإخراج (I/O)",
          ],
        },
        { title: "أنظمة التشغيل", points: ["أساسيات Windows وmacOS وLinux", "التثبيتات وتصوير الأنظمة (Imaging)"] },
        {
          title: "استكشاف الأخطاء وإصلاحها",
          points: ["مشاكل التشغيل", "مشاكل الأجهزة الملحقة بالكمبيوتر", "التوثيق وتذاكر الدعم"],
        },
      ],
      registrationMessage: "أنا مهتم بدورة CompTIA A+",
    },
  },
  {
    slug: "comptia-security-plus",
    title: "CompTIA Security+",
    icon: "ShieldCheck",
    image: { src: "/images/cybersecurity.jpg", aiHint: "cybersecurity network" },
    en: {
      description:
        "Threats, secure architecture and incident response.",
      summary:
        "Core cybersecurity knowledge: risk assessment, incident response, forensics, and more—globally recognized Security+.",
      duration: "2 Weeks",
      mode: "In-person",
      startDate: "New batches every month",
      level: "Intermediate",
      careers: ["SOC Analyst", "Security Specialist", "Network Administrator"],
      outcomes: [
        "Identify and mitigate threats, attacks, vulnerabilities",
        "Implement secure network architecture and controls",
        "Respond to incidents and perform basic forensics",
      ],
      prerequisites: ["Basic networking", "Familiarity with OS concepts"],
      audience: ["IT support upgrading to security", "Network admins", "Students targeting SOC roles"],
      syllabus: [
        { title: "Threats & Vulnerabilities", points: ["Malware, phishing, ransomware", "OWASP basics"] },
        { title: "Secure Architecture", points: ["Zero Trust, segmentation", "Cloud & hybrid controls"] },
        { title: "IR & Forensics", points: ["Playbooks & triage", "Evidence handling basics"] },
      ],
      registrationMessage: "I'm interested in the CompTIA Security+ course.",
    },
    ar: {
      description: "التهديدات، والبنية الآمنة، والاستجابة للحوادث.",
      summary: `معرفة أساسية في الأمن السيبراني: تقييم المخاطر، الاستجابة للحوادث، التحقيقات الجنائية والمزيد في دورة ${SEC_PLUS} المعترف بها عالميًا.`,
      duration: "أسبوعان",
      mode: "حضوري",
      startDate: "دفعات جديدة كل شهر",
      level: "مستوى متوسط",
      careers: ["محلل مركز عمليات أمنية (SOC)", "أخصائي أمن معلومات", "مسؤول شبكات"],
      outcomes: [
        "تحديد التهديدات والهجمات والثغرات والتخفيف منها",
        "تطبيق بنية شبكية آمنة وضوابط الحماية",
        "الاستجابة للحوادث وإجراء التحقيقات الجنائية الأساسية",
      ],
      prerequisites: ["معرفة في أساسيات مجال الشبكات", "إلمام بمفاهيم أنظمة التشغيل"],
      audience: [
        "دعم تقني ينتقل للأمن",
        "مسؤولو الشبكات",
        "طلاب يستهدفون أدوار مراكز العمليات الأمنية (SOC)",
      ],
      syllabus: [
        { title: "التهديدات والثغرات", points: ["برمجيات خبيثة، تصيّد، فدية", "أساسيات OWASP"] },
        { title: "الهندسة الآمنة", points: ["الثقة الصفرية، التقسيم الشبكي", "ضوابط السحابة والهجين"] },
        {
          title: "الاستجابة للحوادث والتحقيقات الجنائية",
          points: ["كتيبات الاستجابة والفرز الأولي", "أساسيات التعامل مع الأدلة"],
        },
      ],
      registrationMessage: "أنا مهتم بدورة CompTIA Security+",
    },
  },
];

export function getCourse(slug: CourseSlug): Course {
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) throw new Error(`Unknown course: ${slug}`);
  return course;
}
