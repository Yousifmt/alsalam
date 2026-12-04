import { z } from "zod";
import { LOCAL_PHONE } from "@/lib/registrations";
import { MESSAGE_LIMITS as MAX } from "@/lib/messages";

const baseShape = {
  fullName: z.string().trim().max(MAX.name),
  phone: z.string(), // the 8 digits after +973 (see components/phone-input)
  major: z.string().trim().max(MAX.major),
  courseOfInterest: z.string().max(MAX.course),
  message: z.string().trim().max(MAX.message),
};

export const contactFormSchemaEn = z.object({
  fullName: baseShape.fullName.min(2, { message: "Name must be at least 2 characters." }),
  phone: baseShape.phone.regex(LOCAL_PHONE, { message: "Please enter your 8-digit number." }),
  major: baseShape.major.min(2, { message: "Major must be at least 2 characters." }),
  courseOfInterest: baseShape.courseOfInterest,
  message: baseShape.message.min(10, { message: "Message must be at least 10 characters." }),
});

export const contactFormSchemaAr = z.object({
  fullName: baseShape.fullName.min(2, { message: "يجب ألا يقل الاسم عن حرفين." }),
  phone: baseShape.phone.regex(LOCAL_PHONE, { message: "يرجى إدخال رقمك المكوّن من 8 أرقام." }),
  major: baseShape.major.min(2, { message: "يجب ألا يقل التخصص عن حرفين." }),
  courseOfInterest: baseShape.courseOfInterest,
  message: baseShape.message.min(10, { message: "يجب ألا تقل الرسالة عن 10 أحرف." }),
});

export type ContactFormData = z.infer<typeof contactFormSchemaEn>;
