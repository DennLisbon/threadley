import { Suspense } from "react";
import { LeftSidebar } from "@/components/layout/left-sidebar";
import { Navbar } from "@/components/layout/navbar";
import { getSessionUser } from "@/lib/auth";
import { tagPostCounts } from "@/lib/db/queries";

export default function CoreGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={<div className="h-14" />}>
        <Navbar />
      </Suspense>
      <div className="mx-auto flex max-w-[1200px] gap-8 px-4 pb-16 pt-2">
        <Suspense fallback={<div className="hidden w-60 shrink-0 md:block" />}>
          <Sidebar />
        </Suspense>
        <div className="min-w-0 flex-1">
          <Suspense fallback={<p>Carregando...</p>}>{children}</Suspense>
        </div>
      </div>
    </>
  );
}

async function Sidebar() {
  const [user, tags] = await Promise.all([getSessionUser(), tagPostCounts()]);

  return <LeftSidebar showCta={!user} tagsWithCounts={tags} />;
}