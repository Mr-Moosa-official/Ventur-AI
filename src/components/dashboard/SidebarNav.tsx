
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  FileText, 
  Settings, 
  PieChart, 
  CheckSquare, 
  Download,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Plan Sections", icon: FileText, href: "/dashboard/sections" },
  { name: "Market Analysis", icon: PieChart, href: "/dashboard/market" },
  { name: "Progress", icon: CheckSquare, href: "/dashboard/progress" },
  { name: "Export", icon: Download, href: "/dashboard/export" },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-sidebar border-r border-sidebar-border w-64 fixed left-0 top-0">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="p-1.5 bg-primary rounded-lg">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-headline font-bold tracking-tight">VenturAI</span>
        </div>
        
        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-colors",
                pathname === item.href
                  ? "bg-sidebar-accent text-accent"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-accent"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
      
      <div className="mt-auto p-6">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-sidebar-foreground rounded-md hover:bg-sidebar-accent transition-colors"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>
      </div>
    </div>
  );
}
