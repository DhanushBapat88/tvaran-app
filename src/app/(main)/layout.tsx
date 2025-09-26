


"use client"

import React, { useState } from 'react';
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { UserNav } from "@/components/user-nav";
import { AppLogo } from "@/components/app-logo";
import { MainNav } from "@/components/main-nav";
import { BottomNav } from '@/components/bottom-nav';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  // Special layout for chat page
  if (pathname === '/chat' || pathname === '/language-select') {
    return (
      <div className="h-screen w-screen flex flex-col bg-background">
        {children}
      </div>
    );
  }

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[auto_1fr]">
      <div className={cn(
        "hidden border-r bg-card md:block transition-all",
        isCollapsed ? "w-20" : "w-64"
      )}>
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-primary">
              <AppLogo className="h-6 w-6" />
              {!isCollapsed && <span className="">Tvaran</span>}
            </Link>
          </div>
          <div className="flex-1">
            <MainNav isCollapsed={isCollapsed} />
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
               <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-primary">
                  <AppLogo className="h-6 w-6" />
                  <span className="">Tvaran</span>
                </Link>
              </div>
              <MainNav isCollapsed={false} />
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
            {/* Can add breadcrumbs or search here */}
          </div>
          <UserNav />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background pb-24 md:pb-6">
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
