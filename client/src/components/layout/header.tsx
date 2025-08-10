import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const pageNames: Record<string, string> = {
  "/": "Dashboard",
  "/dashboard": "Dashboard",
  "/customers": "Customers",
  "/leads": "Leads",
  "/activities": "Activities",
  "/reports": "Reports",
  "/settings": "Settings",
};

export default function Header() {
  const [location] = useLocation();
  const { user } = useAuth();

  const pageTitle = pageNames[location] || "Dashboard";
  const userInitials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "U";

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-semibold text-gray-800">{pageTitle}</h1>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search..."
              className="w-64 pl-10"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-medium">
              <span>{userInitials}</span>
            </div>
            <span className="text-sm font-medium text-gray-700">
              {user?.name || "User"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
