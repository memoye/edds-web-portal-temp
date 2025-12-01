"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  RiLogoutBoxLine,
  RiMoonLine,
  RiSunFill,
  RiUserFill,
} from "@remixicon/react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { Switch } from "./ui/Switch";

export function AppUser() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton className="size-10! w-fit! rounded-full data-[state=open]:bg-accent data-[state=open]:text-accent-foreground md:h-7 md:p-0">
              <Avatar className="size-10">
                <AvatarImage src={""} alt={""} />
                <AvatarFallback className="size-10 rounded-full text-label-xs">
                  AO
                </AvatarFallback>
              </Avatar>
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="z-120 w-(--radix-dropdown-menu-trigger-width) min-w-56 -translate-x-4 rounded-lg"
            side="bottom"
            align="start"
            sideOffset={14}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-label-xs">
                MENU
              </DropdownMenuLabel>
              <DropdownMenuItem asChild className="cursor-pointer">
                <Link href={"/profile"}>
                  <RiUserFill />
                  Profile
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuGroup>
              <DropdownMenuItem
                asChild
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setTheme(resolvedTheme === "light" ? "dark" : "light");
                }}
              >
                <label htmlFor="theme-switch">
                  {resolvedTheme === "light" ? (
                    <>
                      <RiMoonLine />
                      Dark Mode
                    </>
                  ) : (
                    <>
                      <RiSunFill />
                      Light Mode
                    </>
                  )}
                  <Switch
                    id="theme-switch"
                    className="ml-auto"
                    checked={resolvedTheme === "dark"}
                  />
                </label>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <RiLogoutBoxLine />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
