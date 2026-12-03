"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchemaEn, contactFormSchemaAr, type ContactFormData } from "./schema";
import { handleFormSubmission } from "./actions";
import { useLanguage } from "@/components/lang-context";

import { Button } from "@/components/ui/button";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Glass-style fields that match the site's dark theme
const FIELD =
  "rounded-xl border-white/10 bg-white/[0.04] px-4 transition-colors placeholder:text-white/30 hover:border-white/20 focus-visible:border-primary/60 focus-visible:ring-1 focus-visible:ring-primary/40 focus-visible:ring-offset-0";
const INPUT = `h-12 ${FIELD}`;
const SELECT =
  "h-12 rounded-xl border-white/10 bg-white/[0.04] px-4 transition-colors hover:border-white/20 focus:border-primary/60 focus:ring-1 focus:ring-primary/40 focus:ring-offset-0";

export function ContactForm() {
  const { isArabic } = useLanguage();
  const { toast } = useToast();
  const [isPending, startTransition] = React.useTransition();

  const t = isArabic
    ? {
        title: "أرسل رسالة",
        desc: "سنعاود التواصل معك في أقرب وقت ممكن.",
        fullName: "الاسم الكامل",
        phone: "رقم الهاتف",
        nationality: "الجنسية",
        major: "التخصص",
        course: "الدورة المهتم بها",
        coursePlaceholder: "اختر دورة",
        message: "الرسالة",
        messagePlaceholder: "اكتب رسالتك...",
        send: "إرسال",
        success: "تم الإرسال!",
        successDesc: "تم استلام رسالتك بنجاح.",
        error: "خطأ",
        errorDesc: "حدث خطأ غير متوقع.",
        examples: { name: "أحمد", nat: "مثال: بحريني", maj: "مثال: علوم الحاسوب" },
        courses: [
          { value: "CompTIA Security+", label: "CompTIA Security+" },
          { value: "CompTIA A+", label: "CompTIA A+" },
          { value: "Other", label: "أخرى" },
        ],
      }
    : {
        title: "Send a Message",
        desc: "We'll get back to you as soon as possible.",
        fullName: "Full Name",
        phone: "Phone Number",
        nationality: "Nationality",
        major: "Major",
        course: "Course of Interest",
        coursePlaceholder: "Select a course",
        message: "Message",
        messagePlaceholder: "Your message...",
        send: "Send Message",
        success: "Message Sent!",
        successDesc: "Your message has been received.",
        error: "Error",
        errorDesc: "An unexpected error occurred.",
        examples: { name: "Ahmed", nat: "e.g. Bahraini", maj: "e.g. Computer Science" },
        courses: [
          { value: "CompTIA Security+", label: "CompTIA Security+" },
          { value: "CompTIA A+", label: "CompTIA A+" },
          { value: "Other", label: "Other" },
        ],
      };

  const form = useForm<ContactFormData>({
    resolver: zodResolver(isArabic ? contactFormSchemaAr : contactFormSchemaEn),
    defaultValues: {
      fullName: "",
      phone: "+973",
      nationality: "",
      major: "",
      courseOfInterest: "CompTIA Security+",
      message: "",
    },
  });

  async function onSubmit(data: ContactFormData) {
    startTransition(async () => {
      const result = await handleFormSubmission(data);
      if (result.success) {
        toast({ title: t.success, description: result.message || t.successDesc });
        form.reset();
      } else {
        toast({ title: t.error, description: result.message || t.errorDesc, variant: "destructive" });
      }
    });
  }

  return (
    <Card className="glass-card h-full rounded-3xl border-0 text-start" dir={isArabic ? "rtl" : "ltr"}>
      <CardHeader className="flex-row items-center gap-4 space-y-0 p-6 md:p-8">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-amber to-primary text-[#170b02] shadow-[0_10px_30px_-8px_rgba(245,130,31,0.7)]">
          <Send className="h-5 w-5 rtl:-scale-x-100" />
        </span>
        <div className="space-y-1.5">
          <CardTitle className="font-display text-2xl font-semibold text-white md:text-3xl">{t.title}</CardTitle>
          <CardDescription>{t.desc}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="p-6 pt-0 md:p-8 md:pt-0">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.fullName}</FormLabel>
                    <FormControl>
                      <Input className={INPUT} autoComplete="name" placeholder={t.examples.name} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.phone}</FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        dir="ltr"
                        className={cn(INPUT, isArabic && "text-right")}
                        placeholder="+973"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="nationality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.nationality}</FormLabel>
                    <FormControl>
                      <Input className={INPUT} placeholder={t.examples.nat} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="major"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.major}</FormLabel>
                    <FormControl>
                      <Input className={INPUT} placeholder={t.examples.maj} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="courseOfInterest"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.course}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className={SELECT}>
                        <SelectValue placeholder={t.coursePlaceholder} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {t.courses.map((c) => (
                        <SelectItem key={c.value} value={c.value}>
                          <bdi>{c.label}</bdi>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.message}</FormLabel>
                  <FormControl>
                    <Textarea placeholder={t.messagePlaceholder} className={`h-36 resize-none py-3 ${FIELD}`} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="btn-glow h-14 w-full rounded-full text-base font-semibold hover:bg-primary"
              disabled={isPending}
            >
              {isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5 rtl:-scale-x-100" />}
              {t.send}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
