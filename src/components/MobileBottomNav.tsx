import { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Home,
  Calendar,
  BookOpen,
  MessageCircle,
  LayoutDashboard,
  User,
  Shield,
  LogIn,
  GraduationCap,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useAdminRole } from "@/hooks/useAdminRole";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

/**
 * Fixed native-app-style bottom navigation bar on mobile & tablet screens (< 1024px).
 * Shown for BOTH guests and signed-in users across all public routes (hidden inside /admin/*).
 */
const MobileBottomNav = () => {
  const { user } = useAuth();
  const { isAdmin } = useAdminRole();
  const { pathname } = useLocation();
  const { t } = useTranslation();

  const active = !pathname.startsWith("/admin") && !pathname.startsWith("/certificate/");

  useEffect(() => {
    document.body.classList.toggle("has-bottom-nav", active);
    return () => {
      document.body.classList.remove("has-bottom-nav");
    };
  }, [active]);

  if (!active) return null;

  const items = user
    ? isAdmin
      ? [
          { to: "/", icon: Home, label: t("nav.home") },
          { to: "/events", icon: Calendar, label: t("nav.events") },
          { to: "/dashboard", icon: LayoutDashboard, label: t("nav.dashboard") },
          { to: "/admin", icon: Shield, label: t("nav.admin") },
          { to: "/profile", icon: User, label: t("nav.profile") },
        ]
      : [
          { to: "/", icon: Home, label: t("nav.home") },
          { to: "/events", icon: Calendar, label: t("nav.events") },
          { to: "/dashboard", icon: LayoutDashboard, label: t("nav.dashboard") },
          { to: "/messages", icon: MessageCircle, label: t("nav.messages") },
          { to: "/profile", icon: User, label: t("nav.profile") },
        ]
    : [
        { to: "/", icon: Home, label: t("nav.home") },
        { to: "/events", icon: Calendar, label: t("nav.events") },
        { to: "/programs", icon: GraduationCap, label: t("nav.programs") },
        { to: "/blog", icon: BookOpen, label: t("nav.blog") },
        { to: "/auth", icon: LogIn, label: t("nav.signIn") },
      ];

  return (
    <nav
      aria-label="Primary mobile"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 backdrop-blur-xl border-t border-border/70 shadow-[0_-4px_24px_hsl(222_47%_11%/0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-5 px-1">
        {items.map(({ to, icon: Icon, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                cn(
                  "relative flex flex-col items-center justify-center gap-1 py-2 min-h-[60px] text-[11px] font-medium transition-all active:scale-95 rounded-lg",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-8 rounded-full bg-primary"
                    />
                  )}
                  <span
                    className={cn(
                      "flex items-center justify-center h-7 w-11 rounded-full transition-colors",
                      isActive ? "bg-primary/12" : "bg-transparent",
                    )}
                  >
                    <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
                  </span>
                  <span className="truncate max-w-full px-1 leading-none">{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MobileBottomNav;
