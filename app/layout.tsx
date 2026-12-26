import Header from "@/components/header";
import "./globals.css";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import ParticlesBackground from "@/components/particles-background";
import MotionProvider from "@/components/motion-provider";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Using system fonts to avoid remote Google Fonts fetch during build

export const metadata = {
  metadataBase: new URL("https://arhamsaqeef.vercel.app"),
  title: "Arham Saqeef | Personal Portfolio",
  description: "Arham Saqeef is a young coder and AI learner at P.S. 121 in New York City.",
  openGraph: {
    title: "Arham Saqeef | Personal Portfolio",
    description: "Arham Saqeef is a young coder and AI learner at P.S. 121 in New York City.",
    url: "https://arhamsaqeef.vercel.app",
    siteName: "Arham Saqeef",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth">
      <body className={`app-shell text-[color:var(--text)] relative pt-28 sm:pt-36`}>

        <ParticlesBackground />

        <MotionProvider>
          <ThemeContextProvider>
            <ActiveSectionContextProvider>
              <Header />
              {children}
              <Footer />

              <Toaster position="bottom-center" />
              <ThemeSwitch />
            </ActiveSectionContextProvider>
          </ThemeContextProvider>
        </MotionProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}