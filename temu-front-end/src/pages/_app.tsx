import "@/styles/globals.css";
import { cn } from "@/utils/cn";
import type { AppProps } from "next/app";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"], // guideline: 400–800
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      {/* Daftarkan font di :root supaya --font-sans (globals.css) kebaca di seluruh halaman,
          termasuk Modal/Popover/Toast HeroUI yang dirender di luar <main>. */}
      <style jsx global>{`
        :root {
          --font-jakarta: ${jakartaSans.style.fontFamily};
        }
      `}</style>
      <main
        className={cn(
          "bg-background text-foreground flex min-h-screen min-w-full flex-col items-center justify-center gap-10 py-10",
        )}
      >
        <Component {...pageProps} />
      </main>
    </>
  );
}
