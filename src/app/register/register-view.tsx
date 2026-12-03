"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { motion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { Check, GraduationCap, Loader2, MessageSquareText, Phone, Send, UserRound, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { Aurora } from "@/components/fx/aurora";
import { Eyebrow } from "@/components/fx/section-heading";
import { WhatsAppIcon } from "@/components/fx/icons";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { db } from "@/lib/firebase";
import { latinDigits, LIMITS, REGISTRATIONS } from "@/lib/registrations";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const COPY = {
  en: {
    eyebrow: "Registration open",
    title: "Reserve your seat",
    subtitle: "Fill in your details and our team will contact you.",
    fullName: "Full name",
    phone: "Phone number",
    major: "Major",
    message: "Notes (optional)",
    send: "Register",
    progress: "Your details",
    help: "Need help? Message us on WhatsApp",
    examples: { name: "Ahmed Ali", major: "e.g. Computer Science" },
    errors: {
      name: "Please enter your name.",
      phone: "Please enter your 8-digit number.",
      major: "Please enter your major.",
    },
    failed: "We couldn't send your registration. Check your connection and try again, or message us on WhatsApp.",
    doneTitle: "Registration received",
    doneBody: "Thank you! Our team will contact you soon.",
    whatsapp: "Message us on WhatsApp",
    again: "Register another person",
    waMessage: (name: string) => `Hello, I'm ${name}. I just registered on your website.`,
  },
  ar: {
    eyebrow: "التسجيل مفتوح",
    title: "احجز مقعدك",
    subtitle: "عبّئ بياناتك وسيتواصل معك فريقنا.",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    major: "التخصص",
    message: "ملاحظات (اختياري)",
    send: "سجّل",
    progress: "بياناتك",
    help: "تحتاج مساعدة؟ راسلنا على واتساب",
    examples: { name: "أحمد علي", major: "مثال: علوم الحاسوب" },
    errors: {
      name: "يرجى كتابة الاسم.",
      phone: "يرجى إدخال رقمك المكوّن من 8 أرقام.",
      major: "يرجى كتابة التخصص.",
    },
    failed: "تعذّر إرسال التسجيل. تأكد من الاتصال وحاول مرة أخرى، أو راسلنا على واتساب.",
    doneTitle: "تم استلام تسجيلك",
    doneBody: "شكرًا لك! سيتواصل معك فريقنا قريبًا.",
    whatsapp: "راسلنا على واتساب",
    again: "تسجيل شخص آخر",
    waMessage: (name: string) => `مرحبًا، أنا ${name}. سجّلت للتو في موقعكم.`,
  },
};

type Errors = (typeof COPY)["en"]["errors"];

const schema = (e: Errors) =>
  z.object({
    fullName: z.string().trim().min(2, e.name).max(LIMITS.name, e.name),
    phone: z.string().regex(/^[0-9]{8}$/, e.phone), // the part after +973
    major: z.string().trim().min(2, e.major).max(LIMITS.major, e.major),
    message: z.string().trim().max(LIMITS.message),
    website: z.string(), // honeypot: hidden from people, filled in by spam bots
  });

type Values = z.infer<ReturnType<typeof schema>>;

const COUNTRY_CODE = "+973";

/** Keeps only the digits of the local number: letters and symbols can't be typed or pasted in. */
function localDigits(value: string) {
  let digits = latinDigits(value).replace(/\D/g, "");
  // A pasted or auto-filled full number: drop the country code, it is already shown
  if (digits.length > 8) digits = digits.replace(/^(00)?973/, "");
  return digits.slice(0, 8);
}

// 16px text at every width: anything smaller makes iPhones zoom in when a field is tapped
const FIELD =
  "rounded-xl border-white/10 bg-white/[0.04] px-4 text-base text-white transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-white/30 hover:border-white/20 focus-visible:border-primary/70 focus-visible:bg-white/[0.06] focus-visible:shadow-[0_0_24px_-8px_rgba(245,130,31,0.7)] focus-visible:ring-1 focus-visible:ring-primary/40 focus-visible:ring-offset-0 md:text-base";
const INPUT = `h-14 ${FIELD}`;

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

/** A field's label: small icon, and a green tick once the value is good. */
function Label({ icon: Icon, children, ok }: { icon: LucideIcon; children: ReactNode; ok?: boolean }) {
  return (
    <FormLabel className="flex items-center gap-2 text-[15px] text-white/85">
      <Icon className="h-4 w-4 text-primary" />
      {children}
      <span
        aria-hidden
        className={cn(
          "ms-auto grid h-5 w-5 place-items-center rounded-full bg-emerald-400/15 text-emerald-300 transition-all duration-300",
          ok ? "scale-100 opacity-100" : "scale-50 opacity-0"
        )}
      >
        <Check className="h-3.5 w-3.5" />
      </span>
    </FormLabel>
  );
}

/** The logo inside slowly turning rings. */
function Emblem() {
  return (
    <div aria-hidden className="rise-in relative mx-auto mb-4 h-20 w-20 sm:mb-5 sm:h-24 sm:w-24">
      <div className="absolute -inset-7 rounded-full bg-[radial-gradient(closest-side,rgba(245,130,31,0.4),rgba(99,102,241,0.15)_60%,transparent)] animate-pulse-glow" />
      <div className="absolute inset-0 rounded-full border border-white/10 animate-spin-slower">
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_12px_3px_rgba(245,130,31,0.75)]" />
      </div>
      <div className="absolute inset-[11%] rounded-full border border-dashed border-primary/35 animate-spin-reverse" />
      <div className="glass absolute inset-[21%] grid place-items-center rounded-full">
        <Image src="/images/logo-mark.png" alt="" width={72} height={72} priority draggable={false} className="h-[82%] w-[82%]" />
      </div>
    </div>
  );
}

/** Success mark: the circle and the tick draw themselves. */
function DrawnTick() {
  return (
    <motion.svg
      viewBox="0 0 80 80"
      className="h-24 w-24 text-emerald-400 drop-shadow-[0_0_20px_rgba(52,211,153,0.5)]"
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 16 }}
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.circle cx="40" cy="40" r="34" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
      <motion.path d="M26 41 L36 51 L55 31" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.55 }} />
    </motion.svg>
  );
}

export function RegisterView() {
  const { lang, isArabic } = useLanguage();
  const t = COPY[lang];
  const [done, setDone] = useState<{ name: string } | null>(null);
  const [failed, setFailed] = useState(false);

  const form = useForm<Values>({
    resolver: zodResolver(schema(t.errors)),
    defaultValues: {
      fullName: "",
      phone: "",
      major: "",
      message: "",
      website: "",
    },
  });
  const sending = form.formState.isSubmitting;

  // How far along the student is: fills the bar and shows a tick on each finished field
  const [fullName, phone, major] = useWatch({ control: form.control, name: ["fullName", "phone", "major"] });
  const ok = { fullName: fullName.trim().length >= 2, phone: phone.length === 8, major: major.trim().length >= 2 };
  const filled = Object.values(ok).filter(Boolean).length;

  async function onSubmit({ website, ...data }: Values) {
    setFailed(false);
    try {
      if (!website) {
        const write = addDoc(collection(db(), REGISTRATIONS), {
          ...data,
          phone: COUNTRY_CODE + data.phone,
          lang,
          status: "new",
          createdAt: serverTimestamp(),
        });
        // Offline, Firestore waits forever: give up after 15s and say so
        await Promise.race([
          write,
          new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 15000)),
        ]);
      }
      setDone({ name: data.fullName });
      form.reset();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Registration failed", error);
      setFailed(true);
    }
  }

  const text = (name: "fullName" | "major", icon: LucideIcon, label: string, placeholder: string, max: number) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <Label icon={icon} ok={ok[name]}>
            {label}
          </Label>
          <FormControl>
            <Input
              className={INPUT}
              maxLength={max}
              autoComplete={name === "fullName" ? "name" : "off"}
              enterKeyHint="next"
              placeholder={placeholder}
              {...field}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="relative isolate touch-manipulation overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[720px]">
        <Aurora soft />
        <div className="absolute inset-0 bg-grid mask-radial" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <section className="pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="container max-w-xl">
          <header className="mb-6 text-center sm:mb-7">
            <Emblem />
            <div className="rise-in" style={delay(80)}>
              <Eyebrow live>{t.eyebrow}</Eyebrow>
            </div>
            <h1 className="rise-in mt-4 font-display text-[2rem] font-semibold tracking-tight text-gradient-silver sm:text-5xl" style={delay(160)}>
              {t.title}
            </h1>
            <p className="rise-in mt-3 text-balance leading-relaxed text-muted-foreground" style={delay(240)}>
              {t.subtitle}
            </p>
          </header>

          <div className="rise-in" style={delay(320)}>
            <div className="border-beam glass-card rounded-3xl p-5 text-start sm:p-8">
            {done ? (
              <div role="status" className="flex flex-col items-center py-8 text-center">
                <DrawnTick />
                <h2 className="mt-5 font-display text-2xl font-semibold text-white md:text-3xl">{t.doneTitle}</h2>
                <p className="mt-3 text-muted-foreground">{t.doneBody}</p>
                <a
                  href={whatsappLink(t.waMessage(done.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow mt-8 inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full px-8 font-semibold sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {t.whatsapp}
                </a>
                <button
                  type="button"
                  onClick={() => setDone(null)}
                  className="mt-5 text-sm text-muted-foreground underline-offset-4 hover:text-white hover:underline"
                >
                  {t.again}
                </button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-muted-foreground">
                      <span>{t.progress}</span>
                      <bdi dir="ltr" className="tabular-nums">
                        {filled} / 3
                      </bdi>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                      <div
                        className="h-full origin-left rounded-full bg-gradient-to-r from-brand-amber to-primary transition-transform duration-500 ease-out rtl:origin-right"
                        style={{ transform: `scaleX(${filled / 3})` }}
                      />
                    </div>
                  </div>

                  <div className="rise-in" style={delay(420)}>
                    {text("fullName", UserRound, t.fullName, t.examples.name, LIMITS.name)}
                  </div>

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem className="rise-in" style={delay(500)}>
                        <Label icon={Phone} ok={ok.phone}>
                          {t.phone}
                        </Label>
                        {/* Always left to right: the fixed code first, then the number */}
                        <div
                          dir="ltr"
                          className="flex h-14 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-[border-color,box-shadow] duration-300 hover:border-white/20 focus-within:border-primary/70 focus-within:shadow-[0_0_24px_-8px_rgba(245,130,31,0.7)] focus-within:ring-1 focus-within:ring-primary/40"
                        >
                          <span className="grid select-none place-items-center border-r border-white/10 bg-white/[0.05] px-4 font-medium tabular-nums text-white/70">
                            {COUNTRY_CODE}
                          </span>
                          <FormControl>
                            <input
                              {...field}
                              type="tel"
                              inputMode="numeric"
                              pattern="[0-9]*"
                              autoComplete="tel-national"
                              enterKeyHint="next"
                              onChange={(e) => field.onChange(localDigits(e.target.value))}
                              className="min-w-0 flex-1 bg-transparent px-4 text-base tabular-nums tracking-wider text-white outline-none"
                            />
                          </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="rise-in" style={delay(580)}>
                    {text("major", GraduationCap, t.major, t.examples.major, LIMITS.major)}
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem className="rise-in" style={delay(660)}>
                        <Label icon={MessageSquareText}>{t.message}</Label>
                        <FormControl>
                          <Textarea
                            rows={3}
                            maxLength={LIMITS.message}
                            className={`py-3 ${FIELD}`}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    className="absolute -z-10 h-0 w-0 opacity-0"
                    {...form.register("website")}
                  />

                  {failed && (
                    <p role="alert" className="rounded-xl bg-red-500/10 p-4 text-sm text-red-300 ring-1 ring-red-500/30">
                      {t.failed}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-glow inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full text-base font-semibold disabled:opacity-70"
                  >
                    {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5 rtl:-scale-x-100" />}
                    {t.send}
                  </button>
                </form>
              </Form>
            )}
            </div>
          </div>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rise-in mt-6 flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground transition-colors hover:text-white"
            style={delay(760)}
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25d366]" />
            {t.help}
          </a>
        </div>
      </section>
    </div>
  );
}
