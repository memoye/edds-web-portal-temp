"use client";
import { useIsLoggedIn } from "@/api/isLoggedInHook";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();
  const isLoggedIn = useIsLoggedIn();

  useEffect(() => {
    if (isLoggedIn) {
      router.push("/");
    } else {
      // router.push('/login');
      router.push("/home");
    }
  }, [isLoggedIn, router]);

  return (
    <div className="h-full min-h-dvh overflow-auto">
      <section className="fixed inset-0 z-[9999999] flex h-dvh w-dvw flex-col items-center bg-black/70 lg:hidden"></section>
    </div>
  );
}
