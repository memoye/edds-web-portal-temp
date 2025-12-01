'use client';
import React, {useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {useIsLoggedIn} from "@/api/isLoggedInHook";
import {AnimatePresence, motion} from "framer-motion";

export default function Home() {
    const router = useRouter();
    const isLoggedIn = useIsLoggedIn();

    useEffect(() => {
        if (isLoggedIn) {
            router.push('/');
        } else {
            // router.push('/login');
            router.push('/home');
        }
    }, [isLoggedIn, router]);

    return (
        <div className="min-h-dvh overflow-auto h-full">
            <AnimatePresence>
                <section
                    className="fixed inset-0 z-[9999999] flex flex-col items-center h-dvh w-dvw bg-black/70 lg:hidden">
                </section>
            </AnimatePresence>
        </div>
    );
}