import {cva} from "class-variance-authority";

export const sidebarStyles = cva(
     "px-4 w-[240px] border-r border-r-bg-soft-200 bg-text-primary sticky top-0 flex flex-col min-h-dvh pb-[env(safe-area-inset-bottom)]"
);

export const getUsersInitials = (name: string) => {
    const initials = name
        .split(" ")
        .map((word) => word[0])
        .join("");
    return initials.slice(0, 1).toUpperCase();
};
