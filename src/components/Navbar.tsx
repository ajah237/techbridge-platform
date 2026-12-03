import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  User,
  LogOut,
  Shield,
  LayoutDashboard,
  Search,
  MessageCircle,
  ShieldCheck,
  ChevronDown,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import { useAdminRole } from "@/hooks/useAdminRole";
import NotificationBell from "@/components/NotificationBell";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import CommandPalette, { useCommandPalette } from "@/components/CommandPalette";
import { useTranslation } from "react-i18next";
import logo from "@/assets/logo.png";

const navItems = [
  { key: "home", path: "/" },
  { key: "events", path: "/events" },
  { key: "programs", path: "/programs" },
  { key: "projects", path: "/projects" },
  { key: "mentors", path: "/mentors" },
  { key: "forum", path: "/forum" },
  { key: "leaderboard", path: "/leaderboard" },
  { key: "blog", path: "/blog" },
  { key: "contact", path: "/contact" },
];

const COMMUNITY = new Set(["projects", "mentors", "forum", "leaderboard"]);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { isAdmin } = useAdminRole();
  const { t } = useTranslation();
  const palette = useCommandPalette();

  // Close mobile drawer automatically on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock background scroll while mobile menu drawer is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const handleSignOut = async () => {
    await signOut();
    setOpen(false);
    navigate("/");
  };

  return (
    <>
      <CommandPalette open={palette.open} onOpenChange={palette.setOpen} />
      <nav
        className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/60 pt-[env(safe-area-inset-top)]"
        aria-label="Main navigation"
      >
        <div className="container mx-auto flex items-center justify-between h-14 sm:h-16 px-4">
          <Link to="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <img src={logo} alt="TechBridge logo" className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg object-cover shrink-0" />
            <span className="font-heading font-bold text-base sm:text-xl text-foreground tracking-tight truncate">
              TECH<span className="text-gradient">BRIDGE</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.filter((l) => !COMMUNITY.has(l.key)).slice(0, 3).map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === l.path
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {t(`nav.${l.key}`)}
              </Link>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  navItems.some((l) => COMMUNITY.has(l.key) && location.pathname.startsWith(l.path))
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                Community <ChevronDown size={14} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {navItems.filter((l) => COMMUNITY.has(l.key)).map((l) => (
                  <DropdownMenuItem key={l.path} asChild>
                    <Link to={l.path}>{t(`nav.${l.key}`)}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {navItems.filter((l) => !COMMUNITY.has(l.key)).slice(3).map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === l.path
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {t(`nav.${l.key}`)}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => palette.setOpen(true)}
              className="gap-2 text-muted-foreground"
              aria-label="Search (Ctrl+K)"
            >
              <Search size={14} /> <span className="text-xs">⌘K</span>
            </Button>
            <LanguageSwitcher />
            <ThemeToggle />
            {user ? (
              <>
                {isAdmin && (
                  <Button asChild variant="ghost" size="sm" className="gap-2">
                    <Link to="/admin">
                      <Shield size={16} /> {t("nav.admin")}
                    </Link>
                  </Button>
                )}
                <Button asChild variant="ghost" size="icon">
                  <Link to="/messages" aria-label="Messages">
                    <MessageCircle size={16} />
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/team-portal">My Team</Link>
                </Button>
                <Button asChild variant="ghost" size="sm" className="gap-2">
                  <Link to="/dashboard">
                    <LayoutDashboard size={16} /> {t("nav.dashboard")}
                  </Link>
                </Button>
                <NotificationBell />
                <Button asChild variant="ghost" size="sm" className="gap-2">
                  <Link to="/profile">
                    <User size={16} /> {t("nav.profile")}
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="icon">
                  <Link to="/account/security" title="Account security" aria-label="Account security">
                    <ShieldCheck size={16} />
                  </Link>
                </Button>
                <Button size="sm" variant="outline" onClick={handleSignOut} className="gap-2">
                  <LogOut size={16} /> {t("nav.signOut")}
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/auth">{t("nav.signIn")}</Link>
                </Button>
                <Button asChild size="sm" className="bg-gradient-primary text-primary-foreground hover:opacity-90">
                  <Link to="/auth">{t("nav.getStarted")}</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile & Tablet Top Bar Actions — clean, spacious 40px+ touch targets */}
          <div className="lg:hidden flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10"
              onClick={() => palette.setOpen(true)}
              aria-label="Search"
            >
              <Search size={19} />
            </Button>
            {user && <NotificationBell />}
            <ThemeToggle />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-10 w-10 text-foreground"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </Button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer with Backdrop */}
        {open && (
          <>
            <div
              className="lg:hidden fixed inset-0 top-14 sm:top-16 bg-background/70 backdrop-blur-sm z-40"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <div className="lg:hidden relative z-50 bg-card border-t border-border shadow-elevated animate-fade-in">
              <div className="container mx-auto px-4 py-4 flex flex-col gap-4 max-h-[calc(100dvh-4.5rem)] overflow-y-auto pb-24">
                {/* Drawer Utility Row */}
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-border/60">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Navigation
                  </span>
                  <div className="flex items-center gap-2">
                    <LanguageSwitcher />
                  </div>
                </div>

                {/* Primary Explore Links */}
                <div className="grid grid-cols-2 gap-2">
                  {navItems
                    .filter((l) => !COMMUNITY.has(l.key))
                    .map((l) => (
                      <Link
                        key={l.path}
                        to={l.path}
                        onClick={() => setOpen(false)}
                        className={`px-3.5 py-3 rounded-xl text-sm font-medium transition-colors border ${
                          location.pathname === l.path
                            ? "text-primary bg-primary/10 border-primary/30"
                            : "text-foreground bg-muted/40 border-transparent hover:bg-muted"
                        }`}
                      >
                        {t(`nav.${l.key}`)}
                      </Link>
                    ))}
                </div>

                {/* Community Section */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-1">
                    Community
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {navItems
                      .filter((l) => COMMUNITY.has(l.key))
                      .map((l) => (
                        <Link
                          key={l.path}
                          to={l.path}
                          onClick={() => setOpen(false)}
                          className={`px-3.5 py-3 rounded-xl text-sm font-medium transition-colors border ${
                            location.pathname === l.path
                              ? "text-primary bg-primary/10 border-primary/30"
                              : "text-foreground bg-muted/40 border-transparent hover:bg-muted"
                          }`}
                        >
                          {t(`nav.${l.key}`)}
                        </Link>
                      ))}
                  </div>
                </div>

                {/* Account & Admin Actions */}
                <div className="flex flex-col gap-2 pt-3 border-t border-border/60">
                  {user ? (
                    <>
                      {isAdmin && (
                        <Button asChild size="lg" className="w-full justify-start gap-2.5 bg-primary/10 text-primary hover:bg-primary/20 border border-primary/30" variant="ghost">
                          <Link to="/admin" onClick={() => setOpen(false)}>
                            <Shield size={18} /> System Admin Dashboard
                          </Link>
                        </Button>
                      )}
                      <div className="grid grid-cols-2 gap-2">
                        <Button asChild variant="outline" size="default" className="justify-start gap-2 h-11">
                          <Link to="/dashboard" onClick={() => setOpen(false)}>
                            <LayoutDashboard size={16} /> {t("nav.dashboard")}
                          </Link>
                        </Button>
                        <Button asChild variant="outline" size="default" className="justify-start gap-2 h-11">
                          <Link to="/team-portal" onClick={() => setOpen(false)}>
                            <Users size={16} /> My Team
                          </Link>
                        </Button>
                        <Button asChild variant="outline" size="default" className="justify-start gap-2 h-11">
                          <Link to="/messages" onClick={() => setOpen(false)}>
                            <MessageCircle size={16} /> {t("nav.messages")}
                          </Link>
                        </Button>
                        <Button asChild variant="outline" size="default" className="justify-start gap-2 h-11">
                          <Link to="/account/security" onClick={() => setOpen(false)}>
                            <ShieldCheck size={16} /> Security
                          </Link>
                        </Button>
                      </div>
                      <Button
                        size="lg"
                        variant="outline"
                        onClick={handleSignOut}
                        className="w-full justify-center gap-2 mt-1 text-destructive border-destructive/30 hover:bg-destructive/10"
                      >
                        <LogOut size={16} /> {t("nav.signOut")}
                      </Button>
                    </>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      <Button asChild variant="outline" size="lg" className="w-full">
                        <Link to="/auth" onClick={() => setOpen(false)}>
                          {t("nav.signIn")}
                        </Link>
                      </Button>
                      <Button asChild size="lg" className="w-full bg-gradient-primary text-primary-foreground">
                        <Link to="/auth" onClick={() => setOpen(false)}>
                          {t("nav.getStarted")}
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </nav>
    </>
  );
};

export default Navbar;
