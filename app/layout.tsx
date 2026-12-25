import Header from "@/components/header";
import "./globals.css";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import ParticlesBackground from "@/components/particles-background";

// Using system fonts to avoid remote Google Fonts fetch during build

export const metadata = {
  metadataBase: new URL("https://arhamsaqeef.vercel.app"),
  title: "Arham Saqeef | Personal Portfolio",
  description: "Arham Saqeef is a Computer Engineering student with 4 years of experience.",
  openGraph: {
    title: "Arham Saqeef | Personal Portfolio",
    description: "Arham Saqeef is a Computer Engineering student with 4 years of experience.",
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

        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <Header />
            {children}
            <Footer />

            <Toaster position="top-right" />
            <ThemeSwitch />
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
