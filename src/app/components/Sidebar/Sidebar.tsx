"use client"
import React, {useEffect, useState} from "react";
import {getUsersInitials, sidebarStyles} from "./SidebarUtils";
import Image from "next/image";
import {cn} from "@/utils/cn";
import {
    RiArchiveStackFill,
    RiArrowRightSLine, RiBankCardFill, RiFileTextLine, RiGroupFill, RiHeadphoneFill,
    RiHome9Fill,
    RiLogoutBoxLine, RiSettings2Fill, RiWalletFill
} from "@remixicon/react";
import * as TabMenuVertical from '@/app/components/ui/TabMenu/TabMenuVertical';
// import * as Accordion from '@/app/components/Accordion';

import {usePathname, useRouter} from "next/navigation";

const Sidebar = () => {
    const {push} = useRouter()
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
                }
            ]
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
        onClick: () => {
        },
        avatarUrl: undefined
    };

    useEffect(() => {
        const openMenus = sideBarItems.reduce((acc, item) => {
            if (item.subItems) {
                const isActive = item.subItems.some((subItem) =>
                    pathname.startsWith(subItem.pathName)
                );
                if (isActive) {
                    acc[item.label] = true;
                }
            }
            return acc;
        }, {} as { [key: string]: boolean });

        setOpenSubmenus((prev) => ({...prev, ...openMenus}));
    }, [pathname, sideBarItems]);

    const handleItemClick = (item: { subItems: any; label: string; onClick: () => void; }) => {
        if (item.subItems) {
            toggleSubmenu(item.label);
        } else if (item.onClick) {
            item.onClick();
        }
    };

    const toggleSubmenu = (label: string) => {
        setOpenSubmenus((prev) => ({...prev, [label]: !prev[label]}));
    };

    const handleAvatarError = () => {
        setIsAvatarError(true);
    };

    return (
        <div className={cn(sidebarStyles())}>
            <div className="py-6 border-b flex justify-center items-center w-full border-b-bg-soft-200">
                <Image alt='EDDS Logo' src='/EDDsFullLogo.svg' width='160' height='50'/>
            </div>

            <div className="flex-1 w-full mt-6">
                <TabMenuVertical.Root defaultValue={sideBarItems[0].pathName}>

                    <TabMenuVertical.List>
                        {sideBarItems.map(({label, icon: Icon, pathName, subItems, onClick}) => (
                            <TabMenuVertical.Trigger key={pathName} value={pathName}
                                                     onClick={() => handleItemClick({
                                                         label: pathName,
                                                         subItems,
                                                         onClick
                                                     })}>
                                <div className='flex-1 flex gap-2'>
                                    <TabMenuVertical.Icon as={Icon}/>
                                    <div className='flex-1 text-left'>
                                        {label}
                                    </div>
                                    {subItems &&
                                        <div
                                            className='flex justify-center items-center size-5 p-px text-text-sub-600 rounded-full bg-bg-white-0 shadow-regular-xs scale-75 transition ease-out'>
                                            <RiArrowRightSLine/>
                                        </div>
                                    }
                                </div>

                            </TabMenuVertical.Trigger>
                        ))}
                    </TabMenuVertical.List>

                    <div className='mt-10'>
                        <h4 className='text-subheading-xs text-text-soft-400 mb-2 px-2 py-1 uppercase'>
                            OTHERS
                        </h4>
                        <TabMenuVertical.List>
                            {otherMenuItems.map(({label, icon: Icon, pathName, onClick, subItems}) => (
                                <TabMenuVertical.Trigger key={pathName} value={pathName}
                                                         onClick={() => handleItemClick({
                                                             label: pathName,
                                                             subItems,
                                                             onClick
                                                         })}>
                                    <div className='flex-1 flex gap-2'>
                                        <TabMenuVertical.Icon as={Icon}/>
                                        <div className='flex-1 text-left'>
                                            {label}
                                        </div>
                                    </div>

                                </TabMenuVertical.Trigger>
                            ))}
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
                className="p-4 border-white/25 border-t text-center flex items-center justify-between cursor-pointer"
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
                                className="w-10 h-10 rounded-full"
                                width={40}
                                height={40}
                                onError={handleAvatarError}
                            />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center">
                                {user?.avatarUrl}
                            </div>
                        )
                    ) : (
                        <div
                            className="w-10 h-10 text-gray-400 rounded-full flex items-center justify-center border-2 border-gray-400">
                            {getUsersInitials(user.name)}
                        </div>
                    )}
                    <span
                        className="font-semibold text-sm overflow-hidden w-[70%] text-ellipsis whitespace-nowrap text-gray-400">
                        {user.name}
                      </span>
                </div>

                <div>
                    <RiLogoutBoxLine/>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
