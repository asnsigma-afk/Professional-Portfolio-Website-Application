import Header from "@/components/header";
import "./globals.css";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import MotionProvider from "@/components/motion-provider";
import LoaderController from "@/components/loader-controller";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/site";
import { getThemeInitScript } from "@/lib/theme";

const themeInitScript = getThemeInitScript();

// Inline fallback: hide the loading screen if hydration is slow or script fails.
const loaderFallbackScript = `(function(){function h(){var l=document.getElementById('app-loader');if(l){l.classList.add('is-hidden');}}if(document.readyState==='complete'){h();}else{window.addEventListener('load',function(){setTimeout(h,2500);});}})();`;

// Critical styles for the dark loading screen so it paints before the main CSS loads.
const loaderStyles = `#app-loader{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:radial-gradient(70rem 40rem at 50% 0%,#0d1a2e 0%,#05070c 62%);color:#e2f1ff;font-family:"Raleway",-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;opacity:1;transition:opacity .35s ease,visibility .35s ease;}#app-loader.is-hidden{opacity:0;visibility:hidden;pointer-events:none;}.app-loader-inner{display:flex;flex-direction:column;align-items:center;gap:1.1rem;padding:1.5rem;}.app-loader-mark{font-size:1.05rem;font-weight:600;letter-spacing:.14em;color:#e2f1ff;text-shadow:0 0 24px rgba(160,210,255,.35);}.app-loader-sub{font-size:.8rem;letter-spacing:.08em;color:rgba(226,241,255,.65);}.app-loader-ring{width:2.25rem;height:2.25rem;border-radius:9999px;border:2px solid rgba(160,210,255,.16);border-top-color:#e2f1ff;animation:app-loader-spin .8s linear infinite;}@keyframes app-loader-spin{to{transform:rotate(360deg);}}@media (prefers-reduced-motion: reduce){.app-loader-ring{animation:none;border-top-color:rgba(160,210,255,.55);}}`;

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
    // The dark class is rendered on the server so the first paint is dark.
    // The head script below removes it before paint only when the visitor saved light mode.
    <html
      lang="en"
      className="dark !scroll-smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <style dangerouslySetInnerHTML={{ __html: loaderStyles }} />
        <link
          rel="preload"
          href="/fonts/raleway-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: loaderFallbackScript }} />
        <noscript>
          <style>{"#app-loader{display:none;}"}</style>
        </noscript>
      </head>
      <body className={`app-shell text-[color:var(--text)] relative pt-28 sm:pt-36`}>
        <div id="app-loader" className="app-loader" role="status" aria-label="Loading">
          <div className="app-loader-inner">
            <div className="app-loader-ring" aria-hidden="true" />
            <div className="app-loader-mark">ARHAM SAQEEF</div>
            <div className="app-loader-sub">Loading portfolio</div>
          </div>
        </div>
        <LoaderController />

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
