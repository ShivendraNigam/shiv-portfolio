"use client";

import { AppProvider } from "./providers/AppProvider";
import { Preloader } from "./Preloader";
import { Cursor } from "./Cursor";
import { Navbar } from "./Navbar";
import { ContactModal } from "./ContactModal";
import { Footer } from "./Footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <Preloader />
      <Cursor />
      <Navbar />
      <main className="relative z-[1] bg-bg">{children}</main>
      <Footer />
      <ContactModal />
      <div className="grain" aria-hidden />
    </AppProvider>
  );
}
