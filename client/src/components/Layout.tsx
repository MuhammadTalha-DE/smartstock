import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Package, Users, ShoppingCart, Warehouse, LayoutDashboard,
  Truck, Search, Bell, ChevronLeft, Menu, X, LogOut, Settings, User,
} from "lucide-react";

const nav = [
  { to: "/",          label: "Dashboard", Icon: LayoutDashboard },
  { to: "/products",  label: "Products",  Icon: Package },
  { to: "/suppliers", label: "Suppliers", Icon: Truck },
  { to: "/customers", label: "Customers", Icon: Users },
  { to: "/inventory", label: "Inventory", Icon: Warehouse },
  { to: "/orders",    label: "Orders",    Icon: ShoppingCart },
];

const titles: Record<string, string> = {
  "/": "Dashboard",
  "/products": "Products",
  "/suppliers": "Suppliers",
  "/customers": "Customers",
  "/inventory": "Inventory",
  "/orders": "Orders",
};

type SidebarProps = {
  collapsed: boolean;
  mobileOpen: boolean;
  onClose: () => void;
};

function Sidebar({ collapsed, mobileOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-40 flex flex-col bg-slate-900 text-slate-100
          transition-all duration-300
          ${collapsed ? "w-20" : "w-64"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Brand */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800">
          <span
            className={`font-bold text-lg text-brand-500 truncate transition-opacity
              ${collapsed ? "opacity-0 w-0" : "opacity-100"}`}
          >
            SmartStock
          </span>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-800"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {nav.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              title={label}
              onClick={onClose}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                 transition-colors ${
                   isActive
                     ? "bg-brand-600 text-white shadow-sm"
                     : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                 } ${collapsed ? "justify-center px-0" : ""}`
              }
            >
              {({ isActive }) => (
                <>
                  {!collapsed && isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r bg-brand-400" />
                  )}
                  <Icon size={18} className="shrink-0" />
                  {!collapsed && <span>{label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom user block */}
        <div className="p-3 border-t border-slate-800">
          <button
            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm
              text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors
              ${collapsed ? "justify-center px-0" : ""}`}
          >
            <span className="h-8 w-8 shrink-0 rounded-full bg-brand-600 flex items-center justify-center text-xs font-bold text-white">
              JD
            </span>
            {!collapsed && (
              <span className="flex-1 text-left truncate">John Doe</span>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}

type HeaderProps = {
  onMenuClick: () => void;
  onCollapseClick: () => void;
  collapsed: boolean;
  title: string;
};

function Header({ onMenuClick, onCollapseClick, collapsed, title }: HeaderProps) {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="sticky top-0 z-20 h-16 flex items-center gap-3 px-4 lg:px-6
                       bg-white/80 backdrop-blur border-b border-slate-200">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <button
        onClick={onCollapseClick}
        className="hidden lg:flex p-2 rounded-lg hover:bg-slate-100 text-slate-500"
        aria-label="Toggle sidebar"
      >
        <ChevronLeft
          size={20}
          className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`}
        />
      </button>

      <h1 className="text-lg font-semibold text-slate-800">{title}</h1>

      {/* Search */}
      <div className="relative ml-auto hidden sm:block">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          placeholder="Search…"
          className="pl-9 pr-3 py-2 w-56 lg:w-72 text-sm rounded-lg border border-slate-200
                     bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500
                     focus:border-transparent transition"
        />
      </div>

      {/* Notifications */}
      <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500">
        <Bell size={20} />
        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
      </button>

      {/* Profile dropdown */}
      <div className="relative">
        <button
          onClick={() => setShowProfile((v) => !v)}
          className="h-9 w-9 rounded-full bg-brand-600 flex items-center justify-center
                     text-xs font-bold text-white hover:ring-2 hover:ring-brand-300 transition"
        >
          JD
        </button>
        {showProfile && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border
                          border-slate-200 py-1 text-sm">
            {[
              { Icon: User, label: "Profile" },
              { Icon: Settings, label: "Settings" },
            ].map(({ Icon, label }) => (
              <button
                key={label}
                className="flex items-center gap-2 w-full px-4 py-2 text-slate-600
                           hover:bg-slate-50 hover:text-slate-900"
              >
                <Icon size={16} /> {label}
              </button>
            ))}
            <hr className="my-1 border-slate-100" />
            <button className="flex items-center gap-2 w-full px-4 py-2 text-red-600 hover:bg-red-50">
              <LogOut size={16} /> Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const title = titles[pathname] ?? "Page";

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          title={title}
          collapsed={collapsed}
          onCollapseClick={() => setCollapsed((v) => !v)}
          onMenuClick={() => setMobileOpen(true)}
        />

        <main className="flex-1 overflow-auto p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}