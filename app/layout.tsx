import Header from "@/components/header";
import "./globals.css";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import MotionProvider from "@/components/motion-provider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/site";

// Using system fonts to avoid remote Google Fonts fetch during build

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Arham Saqeef",
    type: "website",
    images: [
      {
        url: "/arham-portrait.webp",
        width: 480,
        height: 600,
        alt: "Arham Saqeef Portrait",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/arham-portrait.webp"],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arham Saqeef",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  knowsAbout: ["Python", "Swift", "Artificial Intelligence", "Coding"],
  alumniOf: "P.S. 121",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`}
        </Script>
      </head>
      <body className={`app-shell text-[color:var(--text)] relative pt-28 sm:pt-36`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />

        <MotionProvider>
          <ThemeContextProvider>
            <ActiveSectionContextProvider>
              <Header />
              {children}
              <Footer />

              <Toaster position="bottom-center" />
              <ThemeSwitch />
              <Analytics />
              <SpeedInsights />
            </ActiveSectionContextProvider>
          </ThemeContextProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
