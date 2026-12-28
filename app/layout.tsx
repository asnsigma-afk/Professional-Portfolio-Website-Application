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
import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

// Runs before paint so the saved theme applies without a flash.
const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY
)});if(t==='light'){document.documentElement.classList.remove('dark');}else if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.toggle('dark',${DEFAULT_THEME === "dark"});}}catch(e){document.documentElement.classList.toggle('dark',${DEFAULT_THEME === "dark"});}})();`;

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
          {themeInitScript}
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
