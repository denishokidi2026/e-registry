import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { getServerSession } from "@/lib/get-session";
import SessionProvider from "@/lib/session-provider";
import { cookies } from "next/headers";
import { unauthorized } from "next/navigation";
import React from "react";
import { AppSidebar } from "./app-sidebar";
import { Navbar } from "./navbar";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();
  const cookieStore = await cookies();
  const sidebarState = cookieStore.get("sidebar_state")?.value;

  const defaultOpen = sidebarState === "true";

  if (!session) unauthorized();

  return (
    <SessionProvider value={session}>
      <div className="[--header-height:cal(--spacing(14))]">
        <SidebarProvider defaultOpen={defaultOpen} className="">
          <AppSidebar />
          <SidebarInset className="">
            <div>
              <header>
                <Navbar />
              </header>
              <main className="p-4 max-w-9xl mx-auto w-full space-y-6">
                {children}
              </main>
              <footer></footer>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </SessionProvider>
  );
}
