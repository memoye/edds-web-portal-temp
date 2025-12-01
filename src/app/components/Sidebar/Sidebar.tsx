"use client";
import * as TabMenuVertical from "@/app/components/ui/TabMenu/TabMenuVertical";
import { cn } from "@/utils/cn";
import {
  RiArchiveStackFill,
  RiArrowRightSLine,
  RiBankCardFill,
  RiFileTextLine,
  RiGroupFill,
  RiHeadphoneFill,
  RiHome9Fill,
  RiLogoutBoxLine,
  RiSettings2Fill,
  RiWalletFill,
} from "@remixicon/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getUsersInitials, sidebarStyles } from "./SidebarUtils";
// import * as Accordion from '@/app/components/Accordion';

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const Sidebar = () => {
  const { push } = useRouter();
  const pathname = usePathname();

  const [openSubmenus, setOpenSubmenus] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [isAvatarError, setIsAvatarError] = useState(false);

  const sideBarItems = [
    {
      label: "Home",
      icon: RiHome9Fill,
      onClick: () => {
        push("/home");
      },
      pathName: "/home",
    },
    {
      label: "Mandates",
      icon: RiArchiveStackFill,
      onClick: () => {
        push("/mandates");
      },
      pathName: "/mandates",
    },
    {
      label: "Customers",
      icon: RiGroupFill,
      onClick: () => {
        push("/customers");
      },
      pathName: "/customers",
    },
    {
      label: "Payments",
      icon: RiWalletFill,
      onClick: () => {
        push("/payments");
      },
      pathName: "/payments",
      subItems: [
        {
          label: "Transactions",
          icon: RiHome9Fill,
          onClick: () => {
            push("/payments/transactions");
          },
          pathName: "/payments/transactions",
        },
        {
          label: "Settlements",
          icon: RiHome9Fill,
          onClick: () => {
            push("/payments/settlements");
          },
          pathName: "/payments/settlements",
        },
      ],
    },
    {
      label: "Direct Debit",
      icon: RiBankCardFill,
      onClick: () => {
        push("/direct-debit");
      },
      pathName: "/direct-debit",
    },
  ];

  const otherMenuItems = [
    {
      label: "Settings",
      icon: RiSettings2Fill,
      onClick: () => {
        push("/settings");
      },
      subItems: undefined,
      pathName: "/settings",
    },
    {
      label: "API Docs",
      icon: RiFileTextLine,
      onClick: () => {
        push("/docs");
      },
      subItems: undefined,
      pathName: "/docs",
    },
    {
      label: "Support",
      icon: RiHeadphoneFill,
      onClick: () => {
        push("/support");
      },
      subItems: undefined,
      pathName: "/support",
    },
  ];

  const user = {
    name: `Adetoun Olayemi`,
    onClick: () => {},
    avatarUrl: undefined,
  };

  useEffect(() => {
    const openMenus = sideBarItems.reduce(
      (acc, item) => {
        if (item.subItems) {
          const isActive = item.subItems.some((subItem) =>
            pathname.startsWith(subItem.pathName)
          );
          if (isActive) {
            acc[item.label] = true;
          }
        }
        return acc;
      },
      {} as { [key: string]: boolean }
    );

    setOpenSubmenus((prev) => ({ ...prev, ...openMenus }));
  }, [pathname, sideBarItems]);

  const handleItemClick = (item: {
    subItems: any;
    label: string;
    onClick: () => void;
  }) => {
    if (item.subItems) {
      toggleSubmenu(item.label);
    } else if (item.onClick) {
      item.onClick();
    }
  };

  const toggleSubmenu = (label: string) => {
    setOpenSubmenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const handleAvatarError = () => {
    setIsAvatarError(true);
  };

  return (
    <div className={cn(sidebarStyles())}>
      <div className="flex w-full items-center justify-center border-b border-stroke-soft-200 py-6">
        <Image
          alt="EDDS Logo"
          src="/EDDsFullLogo.svg"
          width="160"
          height="50"
        />
      </div>

      <div className="mt-6 w-full flex-1">
        <TabMenuVertical.Root defaultValue={sideBarItems[0].pathName}>
          <TabMenuVertical.List>
            {sideBarItems.map(
              ({ label, icon: Icon, pathName, subItems, onClick }) => (
                <TabMenuVertical.Trigger
                  key={pathName}
                  value={pathName}
                  onClick={() =>
                    handleItemClick({
                      label: pathName,
                      subItems,
                      onClick,
                    })
                  }
                >
                  <div className="flex flex-1 gap-2">
                    <TabMenuVertical.Icon as={Icon} />
                    <div className="flex-1 text-left">{label}</div>
                    {subItems && (
                      <div className="flex size-5 scale-75 items-center justify-center rounded-full bg-bg-white-0 p-px text-text-sub-600 shadow-regular-xs transition ease-out">
                        <RiArrowRightSLine />
                      </div>
                    )}
                  </div>
                </TabMenuVertical.Trigger>
              )
            )}
          </TabMenuVertical.List>

          <div className="mt-10">
            <h4 className="mb-2 px-2 py-1 text-subheading-xs text-text-soft-400 uppercase">
              OTHERS
            </h4>
            <TabMenuVertical.List>
              {otherMenuItems.map(
                ({ label, icon: Icon, pathName, onClick, subItems }) => (
                  <TabMenuVertical.Trigger
                    asChild
                    className="flex flex-1 gap-2"
                    key={pathName}
                    value={pathName}
                    onClick={() =>
                      handleItemClick({
                        label: pathName,
                        subItems,
                        onClick,
                      })
                    }
                  >
                    <Link href={"#"}>
                      <TabMenuVertical.Icon as={Icon} />
                      <span className="flex-1 text-left">{label}</span>
                    </Link>
                  </TabMenuVertical.Trigger>
                )
              )}
            </TabMenuVertical.List>
          </div>
        </TabMenuVertical.Root>
      </div>
      {/*<div className="flex-1 overflow-y-auto pl-8 py-6">*/}
      {/*    <ul className="space-y-2">*/}
      {/*        {sideBarItems.map((item) => (*/}
      {/*            <li key={item.label} className="cursor-pointer">*/}
      {/*                <div*/}
      {/*                    onClick={() => handleItemClick(item)}*/}
      {/*                    className={cn(*/}
      {/*                        "flex text-sm gap-3 items-center py-3.5 hover:text-brand-primary text-gray-400",*/}
      {/*                        {*/}
      {/*                            " text-brand-primary font-medium":*/}
      {/*                                pathname.startsWith(item.pathName) ||*/}
      {/*                                (item.submenu &&*/}
      {/*                                    item.submenu.some((subItem) =>*/}
      {/*                                        pathname.startsWith(subItem.pathName)*/}
      {/*                                    )),*/}
      {/*                        }*/}
      {/*                    )}*/}
      {/*                >*/}
      {/*                    {item.icon}*/}
      {/*                    <span className="ml-4">{item.label}</span>*/}
      {/*                    {item.submenu && (*/}
      {/*                        <span className="ml-auto">*/}
      {/*                            {openSubmenus[item.label] ? (*/}
      {/*                                <RiArrowDownSLine/>*/}
      {/*                            ) : (*/}
      {/*                                <RiArrowRightSLine/>*/}
      {/*                            )}*/}
      {/*                          </span>*/}
      {/*                    )}*/}
      {/*                </div>*/}
      {/*                {item.submenu && openSubmenus[item.label] && (*/}
      {/*                    <ul className=" mt-2 mb-3">*/}
      {/*                        {item.submenu.map((subItem) => (*/}
      {/*                            <li*/}
      {/*                                key={subItem.label}*/}
      {/*                                className={cn(*/}
      {/*                                    "pl-12 py-2 mb-1 cursor-pointer hover:bg-gray-200 rounded-sm",*/}
      {/*                                    {*/}
      {/*                                        "bg-gray-200 font-semibold": pathname.startsWith(*/}
      {/*                                            subItem.pathName*/}
      {/*                                        ),*/}
      {/*                                    }*/}
      {/*                                )}*/}
      {/*                                onClick={(e) => {*/}
      {/*                                    e.stopPropagation();*/}
      {/*                                    if (subItem.onClick) subItem.onClick();*/}
      {/*                                }}*/}
      {/*                            >*/}
      {/*                                <span>{subItem.label}</span>*/}
      {/*                            </li>*/}
      {/*                        ))}*/}
      {/*                    </ul>*/}
      {/*                )}*/}
      {/*            </li>*/}
      {/*        ))}*/}
      {/*    </ul>*/}
      {/*</div>*/}
      <div
        className="flex cursor-pointer items-center justify-between border-t border-stroke-soft-200 p-4 text-center transition-colors hover:bg-bg-weak-50"
        onClick={(e) => {
          e.stopPropagation();
          if (user.onClick) user.onClick();
        }}
      >
        <div className="flex items-center gap-3">
          {!isAvatarError && user?.avatarUrl ? (
            typeof user?.avatarUrl === "string" ? (
              <Image
                src={user?.avatarUrl}
                alt="User Avatar"
                className="size-10 rounded-full"
                width={40}
                height={40}
                onError={handleAvatarError}
              />
            ) : (
              <div className="flex size-10 items-center justify-center rounded-full bg-bg-sub-300 text-text-white-0">
                {user?.avatarUrl}
              </div>
            )
          ) : (
            <div className="flex size-10 items-center justify-center rounded-full border-2 border-stroke-sub-300 bg-bg-weak-50 text-text-sub-600">
              {getUsersInitials(user.name)}
            </div>
          )}
          <span className="w-[70%] overflow-hidden text-label-sm font-medium text-ellipsis whitespace-nowrap text-text-sub-600">
            {user.name}
          </span>
        </div>

        <div className="text-text-soft-400 transition-colors hover:text-text-sub-600">
          <RiLogoutBoxLine className="size-5" />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
