"use client";

import { useIsLoggedIn } from "@/api/isLoggedInHook";
import { AppSidebar } from "@/app/components/AppSidebar";
import { Button } from "@/components/ui/button";
import { SidebarInset, SidebarProvider } from "@/components/ui/Sidebar";
import {
  RiArrowLeftLine,
  RiErrorWarningLine,
  RiHome5Line,
} from "@remixicon/react";
import Link from "next/link";
import { AppPage } from "./components/AppPage";

export default function NotFound() {
  const isLoggedIn = useIsLoggedIn();

  const comp = (
    <div className="flex min-h-[calc(100vdh-20rem)] w-full items-center justify-center bg-background px-4">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        {/* 404 Icon */}
        <div className="mb-8 flex size-24 items-center justify-center rounded-full bg-error-lighter">
          <RiErrorWarningLine className="size-12 text-error-base" />
        </div>

        {/* 404 Text */}
        <div className="mb-4 text-label-lg font-medium text-error-base">
          404 Error
        </div>

        {/* Heading */}
        <h1 className="mb-4 text-title-h3 font-semibold text-foreground">
          Page not found
        </h1>

        {/* Description */}
        <p className="mb-8 max-w-md text-paragraph-lg text-foreground-sub">
          Sorry, we couldn't find the page you're looking for. The page may have
          been moved or deleted.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/">
              <RiHome5Line />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="javascript:history.back()">
              <RiArrowLeftLine />
              Go Back
            </Link>
          </Button>
        </div>

        {/* Optional: Help text */}
        <p className="mt-8 text-paragraph-sm text-foreground-soft">
          Need help?{" "}
          <Link
            href="/support"
            className="text-primary underline-offset-4 hover:underline"
          >
            Contact support
          </Link>
        </p>
      </div>
    </div>
  );

  if (isLoggedIn) return comp;

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="mx-5">
        <AppPage title="">{comp}</AppPage>
      </SidebarInset>
    </SidebarProvider>
  );
}
