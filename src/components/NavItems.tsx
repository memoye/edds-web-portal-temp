"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/Sidebar";
import {
  RemixiconComponentType,
  RiArchiveStackFill,
  RiArrowRightSLine,
  RiExternalLinkFill,
  RiFileTextLine,
  RiGroupFill,
  RiHeadphoneFill,
  RiHome9Fill,
  // RiLogoutBoxLine,
  RiSettings2Fill,
  RiWalletFill,
} from "@remixicon/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items: Record<
  string,
  {
    label: string;
    icon: RemixiconComponentType;
    url?: string;
    external?: boolean;
    subItems?: {
      label: string;
      icon: RemixiconComponentType;
      url: string;
      external?: boolean;
    }[];
  }[]
> = {
  main: [
    {
      label: "Home",
      icon: RiHome9Fill,
      url: "/home",
    },
    {
      label: "Mandates",
      icon: RiArchiveStackFill,
      url: "/mandates",
    },
    {
      label: "Customers",
      icon: RiGroupFill,
      url: "/customers",
    },
    {
      label: "Payments",
      icon: RiWalletFill,
      url: "/payments",
      subItems: [
        {
          label: "Transactions",
          icon: RiHome9Fill,
          url: "/payments/transactions",
        },
        {
          label: "Settlements",
          icon: RiHome9Fill,
          url: "/payments/settlements",
        },
      ],
    },
    // {
    //   label: "Direct Debit",
    //   icon: RiBankCardFill,
    //   url: "/direct-debit",
    // },
  ],

  others: [
    {
      label: "Settings",
      icon: RiSettings2Fill,
      url: "/settings",
    },
    {
      label: "API Docs",
      icon: RiFileTextLine,
      url: "https://docs.edds.com",
      external: true,
    },
    {
      label: "Support",
      icon: RiHeadphoneFill,
      url: "/support",
    },
  ],
};

export function NavItems() {
  return (
    <>
      <NavGroup items={items.main} />
      <NavGroup title="OTHERS" items={items.others} />
    </>
  );
}

function NavGroup({
  title,
  items,
}: {
  title?: string;
  items: {
    label: string;
    icon: RemixiconComponentType;
    url?: string;
    external?: boolean;
    subItems?: {
      label: string;
      icon: RemixiconComponentType;
      url: string;
      external?: boolean;
    }[];
  }[];
}) {
  const pathname = usePathname();

  // Check if item or any of its sub-items are active
  const isItemActive = (item: (typeof items)[0]) => {
    if (item.url && pathname === item.url) return true;
    if (item.subItems) {
      return item.subItems.some((subItem) => pathname === subItem.url);
    }
    return false;
  };

  // Check if sub-item is active
  const isSubItemActive = (url: string) => pathname === url;

  // Determine if collapsible should be open by default
  const shouldOpenCollapsible = (item: (typeof items)[0]) => {
    if (!item.subItems) return false;
    return item.subItems.some((subItem) => pathname === subItem.url);
  };

  return (
    <SidebarGroup>
      {title && (
        <SidebarGroupLabel className="select-none">{title}</SidebarGroupLabel>
      )}
      <SidebarMenu>
        {items.map((item) =>
          (item.subItems?.length ?? 0) > 0 ? (
            <Collapsible
              key={item.label}
              asChild
              defaultOpen={shouldOpenCollapsible(item)}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    tooltip={item.label}
                    isActive={isItemActive(item)}
                    asChild
                  >
                    {item.url ? (
                      <span className="flex gap-2">
                        <Link
                          href={item.url}
                          className="flex items-center gap-2"
                        >
                          {item.icon && <item.icon />}
                          <span>{item.label}</span>
                        </Link>
                        <span className="ml-auto">
                          <RiArrowRightSLine className="size-4 shrink-0 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                        </span>
                      </span>
                    ) : (
                      <>
                        {item.icon && <item.icon />}
                        <span>{item.label}</span>
                        <span className="ml-auto">
                          <RiArrowRightSLine className="size-4 shrink-0 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                        </span>
                      </>
                    )}
                  </SidebarMenuButton>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.subItems?.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.label}>
                        <SidebarMenuSubButton
                          asChild
                          isActive={isSubItemActive(subItem.url)}
                        >
                          <a href={subItem.url}>
                            <span>{subItem.label}</span>
                          </a>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          ) : (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton asChild isActive={isItemActive(item)}>
                {item.external ? (
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.icon && <item.icon />}
                    <span>{item.label}</span>
                    {item.external && (
                      <span className="ml-auto">
                        <RiExternalLinkFill className="size-4 shrink-0 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      </span>
                    )}
                  </a>
                ) : (
                  <Link href={item.url!}>
                    {item.icon && <item.icon />}
                    <span>{item.label}</span>
                  </Link>
                )}
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        )}
      </SidebarMenu>
    </SidebarGroup>
  );
}
