import { useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  Users,
  BarChart3,
  Target,
  Clock,
  FileText,
  Settings,
  Menu,
  LogOut,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/leads", label: "Leads", icon: Target },
  { href: "/activities", label: "Activities", icon: Clock },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [location] = useLocation();
  const { logout } = useAuth();

  return (
    <aside
      className={cn(
        "bg-white shadow-lg transition-all duration-300 flex flex-col",
        collapsed ? "w-20" : "w-72"
      )}
    >
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <Users className="text-primary text-2xl flex-shrink-0" />
          {!collapsed && (
            <span className="font-bold text-xl text-gray-800">CRM Pro</span>
          )}
        </div>
      </div>

      <nav className="mt-8 flex-1">
        <ul className="space-y-2 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href === "/dashboard" && location === "/");
            
            return (
              <li key={item.href}>
                <Link href={item.href}>
                  <a
                    className={cn(
                      "flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors",
                      isActive
                        ? "bg-blue-50 text-primary"
                        : "hover:bg-gray-100 text-gray-700"
                    )}
                  >
                    <Icon className="text-lg flex-shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </a>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <Button
          variant="ghost"
          onClick={logout}
          className={cn(
            "flex items-center space-x-3 w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </Button>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-6 -right-3 bg-white border border-gray-200 rounded-full p-1 shadow-sm"
      >
        <Menu className="h-4 w-4" />
      </Button>
    </aside>
  );
}
