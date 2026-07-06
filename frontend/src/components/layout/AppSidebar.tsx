"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import AppLogo from "../branding/app-logo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Bookmark, Bot, Code2, LayoutDashboard, NotebookPen, Settings, Tag, Trash2, User } from "lucide-react";


export const sidebarNavigation = [
  {
    group: "Workspace",
    items: [
      {
        title: "Dashboard",
        href: "/",
        icon: LayoutDashboard,
      },
      {
        title: "Notes",
        href: "/notes",
        icon: NotebookPen,
      },
      {
        title: "Snippets",
        href: "/snippets",
        icon: Code2,
      },
      {
        title: "AI Assistant",
        href: "/ai",
        icon: Bot,
      },
    ],
  },
  {
    group: "Utility",
    items: [
      {
        title: "Bookmarks",
        href: "/bookmarks",
        icon: Bookmark
      },
      {
        title: "Tags",
        href: "/tags",
        icon: Tag
      },
      {
        title: "Trash",
        href: "/trash",
        icon: Trash2
      }
    ]
  },
  {
    group: "Account",
    items: [
      {
        title: "Profile",
        href: "/profile",
        icon: User,
      },
      {
        title: "Settings",
        href: "/settings",
        icon: Settings,
      },
    ],
  },

];


export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r border-border">
      <SidebarHeader className="px-4 py-5">
        <AppLogo />
      </SidebarHeader>

      <SidebarContent className="px-2">
        {sidebarNavigation.map((group) => (
          <SidebarGroup key={group.group}>
            <SidebarGroupLabel className="px-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {group.group}
            </SidebarGroupLabel>

            <SidebarMenu>
              {group.items.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={isActive}
                      className="h-10 rounded-lg"
                    >
                      <Link
                        href={item.href}
                        className="flex w-full items-center gap-3"
                      >
                        <item.icon className="h-4 w-4 shrink-0" />

                        <span className="text-sm font-medium">
                          {item.title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter className="p-3">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            K
          </div>

          <div className="flex flex-col overflow-hidden">
            <span className="truncate text-sm font-medium">
              Kaushiki
            </span>

            <span className="truncate text-xs text-muted-foreground">
              Frontend Developer
            </span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}


