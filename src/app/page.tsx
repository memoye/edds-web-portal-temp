'use client'
import ThemeSwitcher from "@/app/components/ThemeSwitcher";
import Sidebar from "@/app/components/Sidebar/Sidebar";

export default function Home() {

    return (
        <div
            className="flex bg-bg-white-0 dark:bg-bg-gray-950 min-h-dvh w-full  pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] ">

            <div className="hidden lg:block">
                <Sidebar />
            </div>

            <ThemeSwitcher/>
        </div>
    );
}
