import type { Metadata } from "next";
import { AdminClient } from "@/components/AdminClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Clinic Moderation",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="min-h-[70vh] border-b border-border-hairline bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <AdminClient />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
