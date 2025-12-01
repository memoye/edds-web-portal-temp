"use client";
import { FullBrandLogo } from "@/app/components/ui/Icons/BrandLogo";
import { ReactNode } from "react";

const StaticLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="relative flex min-h-screen flex-1 flex-col bg-white">
      <header className="sticky top-0 z-40 flex items-center justify-center border-b border-neutral-200 py-4 pt-4 lg:px-8 lg:pt-4">
        <div className="mx-auto flex w-full items-center justify-between lg:max-w-6xl">
          <div className="flex items-center gap-12">
            <div className="">
              <FullBrandLogo size={"130"} />
            </div>
          </div>
        </div>
      </header>
      <div className="lex mx-auto mb-6 w-full flex-1 items-center justify-between overflow-auto pt-4 pb-8 lg:max-w-6xl">
        {children}
      </div>
    </main>
  );
};

export default StaticLayout;
