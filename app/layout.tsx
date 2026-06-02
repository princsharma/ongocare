import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Ongo Care | Feel Better. Live Longer. Start Today.",
  description:
    "Licensed online telehealth for weight loss, longevity, sexual health, lab testing, and wellness — personalized care delivered to your door. No insurance required.",
  keywords: [
    "telehealth",
    "GLP-1 weight loss",
    "semaglutide online",
    "TRT",
    "NAD+ therapy",
    "ESA letter",
    "online doctor",
  ],
  openGraph: {
    title: "Ongo Care | Online Telehealth & Wellness",
    description:
      "Connect with licensed U.S. providers for personalized treatments — delivered to your door.",
    type: "website",
    locale: "en_US",
    siteName: "Ongo Care",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} scroll-smooth`}>
      <body>
        {children}
      </body>
    </html>
  );
}
