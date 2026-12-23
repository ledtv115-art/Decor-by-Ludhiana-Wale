import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Decor by Ludhiana Wale | Luxury Wedding & Event Decoration in Ludhiana, Punjab",
  description:
    "We turn your dreams into beautiful celebrations. Bespoke wedding mandaps, luxury floral stages, engagement, Haldi & Mehndi, birthday, anniversary, baby shower & corporate event decor in Ludhiana, Punjab. Call 097808 01607.",
  keywords: [
    "Decor by Ludhiana Wale",
    "wedding decorator Ludhiana",
    "luxury event decoration Punjab",
    "royal mandap decor Ludhiana",
    "stage decoration Ludhiana",
    "haldi mehndi decor Ludhiana",
    "engagement decoration Ludhiana",
    "birthday decorator Haibowal Kalan",
    "corporate event decor Ludhiana",
  ],
  openGraph: {
    title: "Decor by Ludhiana Wale | Modern Luxury Wedding & Event Decor",
    description:
      "Where Every Detail Becomes a Memory. Bespoke wedding, mandap, stage, Haldi & Mehndi, and luxury celebration design in Ludhiana, Punjab.",
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#17243A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="font-sans bg-ivory text-midnight antialiased overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
