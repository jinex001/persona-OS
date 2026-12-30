import type { Metadata } from "next";
import { Anton, Archivo, Poppins } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-archivo",
});

// Poppins stays for the Lee Heemoon design-system specimen, which shows that site's own type.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  applicationName: "Portfolio OS",
  title: "Woohyung Jin — Independent Product & Identity Designer, Berlin",
  description: "Berlin-based freelance product and identity designer. B2B SaaS, design systems, admin interfaces, brand identity and AI-assisted builds. Available 2-4 days/week from January 2027.",
  metadataBase: new URL("https://os.jinwh.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Woohyung Jin — Independent Product & Identity Designer, Berlin",
    description: "Berlin-based freelance product and identity designer. B2B SaaS, design systems, admin interfaces, brand identity and AI-assisted builds. Available 2-4 days/week from January 2027.",
    url: "https://os.jinwh.com/",
    siteName: "Portfolio OS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Woohyung Jin — Independent Product & Identity Designer, Berlin",
    description: "Berlin-based freelance product and identity designer. B2B SaaS, design systems, admin interfaces, brand identity and AI-assisted builds. Available 2-4 days/week from January 2027.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${archivo.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
