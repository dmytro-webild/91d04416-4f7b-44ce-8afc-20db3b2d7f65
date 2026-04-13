import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville, Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'Clifton Cosmetics | Medical Precision. Natural Beauty.',
  description: 'Dr-led non-surgical aesthetics clinic in Clifton, Bristol. Offering Botox, fillers, and advanced skin treatments by Dr James Hesford.',
  openGraph: {
    "title": "Clifton Cosmetics | Medical Precision. Natural Beauty.",
    "description": "Medical-led aesthetics in Clifton, Bristol.",
    "type": "website"
  },
};

const libreBaskerville = Libre_Baskerville({ variable: "--font-libre-baskerville", subsets: ["latin"], weight: ["400", "700"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
