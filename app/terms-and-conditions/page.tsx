import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms and conditions for using Alhuda Tutors' website and online Quran classes.",
  alternates: { canonical: "/terms-and-conditions/" },
};

export default function TermsPage() {
  return <LegalPage page="terms-and-conditions" />;
}
