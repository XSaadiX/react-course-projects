import Logo from "@/app/_components/Logo";
import Navigation from "@/app/_components/Navigation";

// Self-hosted font (bundled from npm) so builds never depend on fetching Google Fonts
import "@fontsource-variable/josefin-sans";

import "@/app/_styles/globals.css";
import Header from "./_components/Header";
import { ReservationProvider } from "./_components/ReservationContext";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://the-wild-oasis-saadi.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "The Wild Oasis · Saadi's edition",
    description:
      "Next.js 14 cabin-hotel site from The Ultimate React Course, rebuilt by Saadi to run with no database: demo sign-in, Server Actions and per-visitor reservations.",
    url: SITE_URL,
    siteName: "The Wild Oasis",
    type: "website",
  },
  twitter: { card: "summary_large_image"},
  title: {
    template: "%s / The Wild Oasis",
    default: "Welcome / The Wild Oasis",
  },
  description:
    "Luxurious cabin hotel, located in the heart of the Italian Dolomites, surrounded by beautiful mountains and dark forests",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`font-josefin antialiased bg-primary-950 text-primary-100 min-h-screen flex flex-col relative`}
      >
        <Header />

        <div className="flex-1 px-8 py-12 grid">
          <main className="max-w-7xl mx-auto w-full">
            <ReservationProvider>{children}</ReservationProvider>
          </main>
        </div>

        <a
          href="https://xsaadix.github.io/react-course-projects/"
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-primary-900/90 border border-primary-700 px-4 py-2 text-xs text-primary-300 hover:text-accent-400 transition-colors"
        >
          Built by Saadi · see all course projects →
        </a>
      </body>
    </html>
  );
}
