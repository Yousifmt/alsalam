import type { Metadata } from "next";
import { Dashboard } from "./dashboard";

export const metadata: Metadata = {
  title: "Registrations — Al-Salam Staff",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <Dashboard />;
}
