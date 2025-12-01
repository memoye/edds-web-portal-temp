"use client";

import { useIsLoggedIn } from "@/api/isLoggedInHook";
import { AppSidebar } from "@/app/components/AppSidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  RiArrowLeftLine,
  RiErrorWarningLine,
  RiHome5Line,
} from "@remixicon/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppPage } from "./components/AppPage";
import { Button } from "./components/ui/Buttons/Button";

export default function NotFound() {
  const router = useRouter();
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
          Sorry, we couldn&apos;t find the page you&apos;re looking for. The
          page may have been moved or deleted.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/">
              <RiHome5Line />
              Back to Home
            </Link>
          </Button>
          <Button onClick={router.back} variant="neutral">
            <RiArrowLeftLine />
            Go Back
          </Button>
        </div>

        {/* Optional: Help text */}
        <p className="mt-8 text-paragraph-sm text-foreground-soft">
          Need help?&nbsp;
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

  if (!isLoggedIn) return comp;

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="mx-5">
        <AppPage title="">{comp}</AppPage>
      </SidebarInset>
    </SidebarProvider>
  );
}
