import React from 'react';
import Sidebar from "@/app/components/Sidebar/Sidebar";

export default function DashboardLayout({children}: { children: React.ReactNode }) {
    return (
        <div
            className="flex bg-bg-white-0 dark:bg-bg-gray-950 min-h-dvh w-full  pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] ">

            <div className="hidden lg:block">
                <Sidebar />
            </div>

        </div>
    );
};

