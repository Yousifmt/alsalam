'use server';
/**
 * @fileOverview A flow for sending a contact form submission email.
 *
 * - sendContactEmail - A function that handles sending the email.
 * - ContactFormData - The input type for the sendContactEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import nodemailer from 'nodemailer';
import { MESSAGE_LIMITS } from '@/lib/messages';
import { SITE } from '@/lib/site';
import 'dotenv/config';

const ContactFormDataSchema = z.object({
  fullName: z.string().max(MESSAGE_LIMITS.name).describe('The full name of the person submitting the form.'),
  phone: z.string().max(MESSAGE_LIMITS.phone).describe('The phone number of the person.'),
  major: z.string().max(MESSAGE_LIMITS.major).describe('The major of the person.'),
  courseOfInterest: z.string().max(MESSAGE_LIMITS.course).describe('The course of interest of the person.'),
  message: z.string().max(MESSAGE_LIMITS.message).describe('The message content from the form.'),
});

export type ContactFormData = z.infer<typeof ContactFormDataSchema>;

const EmailResponseSchema = z.object({
  success: z.boolean().describe('Whether the email was sent successfully.'),
  message: z.string().describe('A message to return to the user.'),
});

const sendContactEmailFlow = ai.defineFlow(
  {
    name: 'sendContactEmailFlow',
    inputSchema: ContactFormDataSchema,
    outputSchema: EmailResponseSchema,
  },
  async (input) => {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      // Visitors type these: show them as text, never as HTML
      const safe = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

      const mailOptions = {
        from: process.env.SMTP_FROM,
        to: SITE.email,
        subject: `New Contact Form Submission from ${input.fullName.replace(/\s+/g, ' ')}`,
        html: `
          <h1>New Contact Form Submission</h1>
          <p><strong>Full Name:</strong> ${safe(input.fullName)}</p>
          <p><strong>Phone:</strong> ${safe(input.phone)}</p>
          <p><strong>Major:</strong> ${safe(input.major)}</p>
          <p><strong>Course of Interest:</strong> ${safe(input.courseOfInterest)}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space:pre-wrap">${safe(input.message)}</p>
        `,
      };

      await transporter.sendMail(mailOptions);

      return {
        success: true,
        message: 'شكرًا لرسالتك! سنقوم بالتواصل معك في أقرب فرصة.',
      };
    } catch (error) {
      console.error('Error sending email:', error);
      return {
        success: false,
        message: 'حدث خطأ أثناء إرسال رسالتك. يرجى المحاولة لاحقًا.',
      };
    }
  }
);

export async function sendContactEmail(
  input: ContactFormData
): Promise<z.infer<typeof EmailResponseSchema>> {
  return await sendContactEmailFlow(input);
}
