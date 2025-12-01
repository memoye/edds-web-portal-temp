"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/Sidebar";
import { useIsMobile } from "@/hooks/useMobile";
import { cn } from "@/utils/cn";
import { RiAddLine, RiExpandUpDownLine } from "@remixicon/react";

export function BusinessSwitcher() {
  const isMobile = useIsMobile();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground h-16 rounded-none px-4"
            >
              {/*<Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>*/}
              <div className="grid flex-1 gap-1 text-left text-sm leading-tight">
                <span className="truncate text-label-sm">Obikobe Farms</span>
                <span className="truncate text-paragraph-xs">ID: 11008875</span>
              </div>
              <RiExpandUpDownLine className="ml-auto size-5!" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="max-h-[400px] w-[--radix-dropdown-menu-trigger-width] min-w-56 divide-y rounded-sm px-0 py-0 shadow-none!"
            align="start"
            side={"top"}
          >
            <DropdownMenuLabel className="sticky top-0 z-40 bg-surface px-2 text-label-xs text-xs text-muted-foreground uppercase">
              Businesses
            </DropdownMenuLabel>
            {Array.from({ length: 5 }).map((_team, index, arr) => (
              <DropdownMenuItem
                key={index}
                // onClick={() => setActiveTeam(team)}
                className={cn(
                  "gap-2 rounded-none px-2",
                  arr.length - 1 === index && "border-none"
                )}
              >
                <div className="grid flex-1 gap-1 text-left text-sm leading-tight">
                  <span className="truncate text-label-sm">
                    Obikobe Farms ({index + 1})
                  </span>
                  <span className="truncate text-paragraph-xs">
                    ID: 1100887{5 + index}
                  </span>
                </div>
                {/*{}*/}
                {/*<DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>*/}
              </DropdownMenuItem>
            ))}

            <DropdownMenuItem
              className="sticky bottom-0 flex flex-row items-center justify-between rounded-none border-t bg-surface p-2 py-4 text-primary-base!"
              asChild
            >
              <button className="w-full">
                New Business
                <RiAddLine className="size-4 text-primary-base" />
              </button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

// <DropdownMenuContent
//   className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-sm shadow-none!"
//   side="top"
//   sideOffset={4}
// >
//   <DropdownMenuLabel className="p-0 font-normal">
//     <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
//       {/*<Avatar className="h-8 w-8 rounded-lg">
//         <AvatarImage src={} alt={user.name} />
//         <AvatarFallback className="rounded-lg">CN</AvatarFallback>
//       </Avatar>
//       <div className="grid flex-1 text-left text-sm leading-tight">
//         <span className="truncate font-semibold">{user.name}</span>
//         <span className="truncate text-xs">{user.email}</span>
//       </div>*/}
//     </div>
//   </DropdownMenuLabel>
//   <DropdownMenuSeparator />
//   <DropdownMenuGroup>
//     {/*
//     <DropdownMenuItem>
//       <Sparkles />
//       Upgrade to Pro
//     </DropdownMenuItem>
//     */}
//   </DropdownMenuGroup>
//   <DropdownMenuSeparator />
//   <DropdownMenuGroup>
//     <DropdownMenuItem>
//       <RiVerifiedBadgeLine />
//       Account
//     </DropdownMenuItem>
//     <DropdownMenuItem>
//       <RiBankCardLine />
//       Billing
//     </DropdownMenuItem>
//     <DropdownMenuItem>
//       <RiBellLine />
//       Notifications
//     </DropdownMenuItem>
//   </DropdownMenuGroup>
//   <DropdownMenuSeparator />
//   <DropdownMenuItem>
//     <RiLogoutBoxLine />
//     Log out
//   </DropdownMenuItem>
// </DropdownMenuContent>
