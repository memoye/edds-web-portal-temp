"use client";

import { BusinessSwitcher } from "@/components/BusinessSwitcher";
import { NavItems } from "@/components/NavItems";
import * as React from "react";
// import { TeamSwitcher } from "@/components/TeamSwitcher";
import { LogoFull } from "@/components/Logo";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/Sidebar";
import Link from "next/link";

// export interface SidebarItem {
//   label: string;
//   icon: RemixiconComponentType;
//   url: string;
//   external?: boolean;
// }

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="px-3 py-2">
        <Link className="px-6 pt-4" href={"/home"}>
          <LogoFull className="h-auto w-full" />
        </Link>
      </SidebarHeader>

      <Separator
        orientation="horizontal"
        className="mx-auto mb-3 max-w-10/12"
      />

      <SidebarContent>
        <NavItems />
      </SidebarContent>

      <Separator />

      <SidebarFooter className="px-3">
        <BusinessSwitcher />
      </SidebarFooter>
      {/*<SidebarRail />*/}
    </Sidebar>
  );
}
