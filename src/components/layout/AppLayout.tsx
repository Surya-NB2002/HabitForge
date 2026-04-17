import {
  CalendarCheck2,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  ListTodo,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/store";
import { setTheme } from "../../features/settings/themeSlice";
import type { Theme } from "../../types";

type AppLayoutProps = {
  children: ReactNode;
};

const themeOrder: Theme[] = ["light", "dark"];

const themeIcon: Record<Theme, ReactNode> = {
  light: <Sun size={16} />,
  dark: <Moon size={16} />,
};

export function AppLayout({ children }: AppLayoutProps) {
  const dispatch = useAppDispatch();
  const activeTheme = useAppSelector((state) => state.theme.activeTheme);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const cycleTheme = () => {
    const index = themeOrder.indexOf(activeTheme);
    dispatch(setTheme(themeOrder[(index + 1) % themeOrder.length]));
  };

  return (
    <div className="min-h-screen bg-background text-text">
      <header className="sticky top-0 z-30 border-b border-border bg-surface/90 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <CalendarCheck2 size={18} />
            </span>
            <h1 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
              HabitForge <Sparkles size={15} className="text-primary" />
            </h1>
          </div>
          <button
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-sm font-medium shadow-sm transition hover:opacity-90"
            onClick={cycleTheme}
            aria-label="Toggle theme"
          >
            {themeIcon[activeTheme]} {activeTheme === "dark" ? "Dark" : "Light"}
          </button>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl">
        <nav
          className={`hidden border-r border-border bg-surface/60 p-3 transition-all md:block ${
            isSidebarCollapsed ? "w-20" : "w-60"
          }`}
          aria-label="Sidebar"
        >
          <div className="mb-3 flex justify-end">
            <button
              className="rounded-lg border border-border bg-background p-2 transition hover:opacity-90"
              onClick={() => setIsSidebarCollapsed((current) => !current)}
              aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isSidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          </div>
          <ul className="space-y-2">
            <li>
              <NavItem to="/" icon={<CalendarCheck2 size={16} />} collapsed={isSidebarCollapsed}>
                Today
              </NavItem>
            </li>
            <li>
              <NavItem to="/habits" icon={<ListTodo size={16} />} collapsed={isSidebarCollapsed}>
                All Habits
              </NavItem>
            </li>
            <li>
              <NavItem
                to="/dashboard"
                icon={<LayoutDashboard size={16} />}
                collapsed={isSidebarCollapsed}
              >
                Dashboard
              </NavItem>
            </li>
          </ul>
        </nav>

        <main className="flex-1 px-4 py-4 pb-24 md:px-6 md:pb-6">{children}</main>
      </div>

      <nav
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-surface p-2 md:hidden"
        aria-label="Bottom navigation"
      >
        <ul className="grid grid-cols-3 gap-2">
          <li>
            <NavItem to="/" icon={<CalendarCheck2 size={16} />} compact>
              Today
            </NavItem>
          </li>
          <li>
            <NavItem to="/habits" icon={<ListTodo size={16} />} compact>
              Habits
            </NavItem>
          </li>
          <li>
            <NavItem to="/dashboard" icon={<LayoutDashboard size={16} />} compact>
              Dashboard
            </NavItem>
          </li>
        </ul>
      </nav>
    </div>
  );
}

type NavItemProps = {
  to: string;
  children: ReactNode;
  icon: ReactNode;
  compact?: boolean;
  collapsed?: boolean;
};

function NavItem({ to, children, icon, compact = false, collapsed = false }: NavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center rounded-xl px-3 py-2 text-sm font-medium transition ${
          compact || collapsed ? "justify-center" : "justify-start gap-2"
        } ${
          isActive
            ? "bg-primary text-white shadow-sm"
            : "text-text hover:bg-background hover:text-primary"
        }`
      }
      title={collapsed ? String(children) : undefined}
    >
      <span className="inline-flex">{icon}</span>
      {compact || collapsed ? null : <span>{children}</span>}
    </NavLink>
  );
}
