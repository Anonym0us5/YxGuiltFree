import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import "./theme.css";

// Fraunces with the SOFT axis turned up gives the chunky, rounded serif of the brand's
// own poster lettering; DM Sans carries everything functional.
const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap", style: ["normal", "italic"], axes: ["SOFT", "WONK", "opsz"] });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Y × GuiltFree — Y NOT? | Website concept",
  description: "An independent website concept for Y × GuiltFree, the café at Creek Walk, DHA Phase 8, Karachi.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  themeColor: "#FF5A0A",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Shows the opening moment only on the first visit of a session, only with motion
// allowed, and removes itself after 3s no matter what.
const introScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem('y-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('intro');setTimeout(function(){d.classList.remove('intro','intro-out')},3000)}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
