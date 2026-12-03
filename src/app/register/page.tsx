import type { Metadata } from "next";
import { RegisterView } from "./register-view";

export const metadata: Metadata = {
  title: "التسجيل | Register — Al-Salam Training Centre",
  description: "Register for CompTIA A+ or Security+ training at Al-Salam Training Centre, Bahrain.",
};

export default function RegisterPage() {
  return <RegisterView />;
}
