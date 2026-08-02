"use client";

import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { MessageSquare, MoreHorizontal, Share } from "lucide-react";
import Link from "next/link";

export function TopNav() {
  const pathname = usePathname();
  const paths = pathname.split('/').filter(p => p);
  
  return (
    <div className="h-12 border-b border-neutral-200 flex items-center justify-between px-3 sticky top-0 bg-white z-10">
      <div className="flex items-center gap-1 overflow-hidden">
        <SidebarTrigger className="mr-1 text-neutral-500 hover:bg-neutral-100 p-1 rounded-md" />
        <div className="flex items-center text-[14px] text-neutral-700 font-medium whitespace-nowrap overflow-hidden text-ellipsis">
          <span className="truncate">PipLearn</span>
          {paths.map((path, index) => {
            const isLast = index === paths.length - 1;
            const title = path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' ');
            const href = "/" + paths.slice(0, index + 1).join("/");
            
            return (
              <div key={path} className="flex items-center">
                <span className="mx-1 text-neutral-400">/</span>
                {isLast ? (
                  <span className="truncate text-neutral-900">{title}</span>
                ) : (
                  <Link href={href} className="hover:bg-neutral-100 px-1 rounded truncate transition-colors">
                    {title}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0 text-neutral-500">
        <button className="px-2 py-1 hover:bg-neutral-100 rounded-md transition-colors text-sm font-medium">Share</button>
        <button className="p-1.5 hover:bg-neutral-100 rounded-md transition-colors"><MessageSquare className="size-4" /></button>
        <button className="p-1.5 hover:bg-neutral-100 rounded-md transition-colors"><MoreHorizontal className="size-4" /></button>
      </div>
    </div>
  );
}
