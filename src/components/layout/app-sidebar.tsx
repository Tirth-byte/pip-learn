"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  BookOpen,
  Code2,
  Trophy,
  Users,
  Briefcase,
  User,
  Settings,
  Bot,
  LayoutDashboard,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/logo";

const mainNav = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Course Library", url: "/courses", icon: BookOpen },
  { title: "Practice", url: "/practice", icon: Code2 },
  { title: "Projects", url: "/projects", icon: Briefcase },
  { title: "Community", url: "/community", icon: Users },
  { title: "Leaderboard", url: "/leaderboard", icon: Trophy },
  { title: "AI Mentor", url: "/ai-mentor", icon: Bot },
];

const userNav = [
  { title: "Portfolio", url: "/portfolio", icon: Briefcase },
  { title: "Profile", url: "/profile", icon: User },
  { title: "Settings", url: "/settings", icon: Settings },
  { title: "Admin", url: "/admin", icon: ShieldAlert },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r border-neutral-200/50 bg-[#F7F7F5] text-neutral-900">
      <div className="px-4 py-3 flex items-center gap-2 hover:bg-[#EFEFEF] m-2 mt-3 rounded-md cursor-pointer transition-colors">
        <Logo textClassName="font-medium text-[14px]" />
      </div>
      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-neutral-500/80 px-2">
            Learning
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => {
                const isActive = pathname.startsWith(item.url);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      isActive={isActive}
                      className={`h-8 rounded-md px-2 hover:bg-[#EFEFEF] transition-colors ${isActive ? 'bg-[#EFEFEF] font-medium' : ''}`}
                      render={<Link href={item.url} className="flex items-center gap-2.5 text-[14px]" />}
                    >
                      <item.icon className="size-4 text-neutral-500" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="text-xs font-semibold text-neutral-500/80 px-2">
            Account
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {userNav.map((item) => {
                const isActive = pathname.startsWith(item.url);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      isActive={isActive}
                      className={`h-8 rounded-md px-2 hover:bg-[#EFEFEF] transition-colors ${isActive ? 'bg-[#EFEFEF] font-medium' : ''}`}
                      render={<Link href={item.url} className="flex items-center gap-2.5 text-[14px]" />}
                    >
                      <item.icon className="size-4 text-neutral-500" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
