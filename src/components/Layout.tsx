import PageBackground from "@/components/site-editor/PageBackground";
import { ReactNode, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  LogOut,
  User,
  LayoutDashboard,
  Users,
  FileText,
  ClipboardList,
  MessageCircle,
  BookOpen,
  Dumbbell,
  CalendarDays,
  Settings as SettingsIcon,
  Menu,
  Lock,
  Database as DatabaseIcon,
  Inbox,
  UserPlus,
} from "lucide-react";
import { usePlayerPageLocks } from "@/hooks/usePlayerPageLocks";
import { Link, useLocation } from "react-router-dom";
import SocialLinks from "@/components/SocialLinks";
import SiteLogo from "@/components/site-editor/SiteLogo";
import SessionReviewNotifications from "@/components/SessionReviewNotifications";

const Layout = ({ children }: { children: ReactNode }) => {
  const { profile, role, signOut } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const coachLinks = [
    { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/athletes", label: "Atletas", icon: Users },
    { path: "/database", label: "Base de Dados", icon: DatabaseIcon },
    { path: "/pedidos", label: "Pedidos", icon: Inbox },
    { path: "/auth?preview=signup", label: "Editar criação de conta", icon: UserPlus },
    { path: "/reports", label: "Relatórios", icon: FileText },
    { path: "/custom-questionnaires", label: "Questionários", icon: ClipboardList },
    { path: "/library", label: "Biblioteca", icon: BookOpen },
    { path: "/workouts", label: "Treinos", icon: Dumbbell },
    { path: "/bookings", label: "Marcações", icon: CalendarDays },
    { path: "/chat", label: "Mensagens", icon: MessageCircle },
  ];

  const playerLinks = [
    { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/reports", label: "Relatórios", icon: FileText },
    { path: "/questionnaire", label: "Questionário", icon: ClipboardList },
    { path: "/library", label: "Biblioteca", icon: BookOpen },
    { path: "/workouts", label: "Treinos", icon: Dumbbell },
    { path: "/bookings", label: "Marcações", icon: CalendarDays },
    { path: "/chat", label: "Mensagens", icon: MessageCircle },
  ];


  const { locks } = usePlayerPageLocks();
  const links = role === "coach" ? coachLinks : playerLinks.filter((l) => !locks[l.path]);
  const pageLocked = role !== "coach" && !!locks["/" + (location.pathname.split("/")[1] || "")];

  const NavList = ({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) => (
    <nav className="flex-1 space-y-1 p-3">
      {links.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          onClick={onNavigate}
          title={compact ? link.label : undefined}
          className={`flex items-center ${compact ? "justify-center" : "gap-3"} rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
            isActive(link.path)
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-secondary hover:text-foreground"
          }`}
        >
          <link.icon className="h-4 w-4 shrink-0" />
          {!compact && <span className="truncate">{link.label}</span>}
        </Link>
      ))}
    </nav>
  );

  const SidebarFooter = ({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) => (
    <div className="border-t border-border p-3">
      {!compact && (
        <Link
          to="/settings"
          onClick={onNavigate}
          className={`flex items-center gap-3 mb-2 rounded-md p-2 transition-colors ${
            isActive("/settings") ? "bg-secondary" : "hover:bg-secondary/60"
          }`}
        >
          <Avatar className="h-9 w-9">
            {profile?.avatar_url && <AvatarImage src={profile.avatar_url} alt={profile.full_name} />}
            <AvatarFallback className="bg-secondary">
              <User className="h-4 w-4 text-muted-foreground" />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {profile?.full_name || "Utilizador"}
            </p>
            <p className="text-xs text-muted-foreground capitalize">
              {role === "coach" ? "Treinador" : "Jogador"}
            </p>
          </div>
          <SettingsIcon className="h-4 w-4 text-muted-foreground shrink-0" />
        </Link>
      )}
      <Button
        variant="ghost"
        size={compact ? "icon" : "sm"}
        onClick={signOut}
        className={compact ? "w-full" : "w-full justify-start text-muted-foreground hover:text-foreground"}
        title={compact ? "Sair" : undefined}
      >
        <LogOut className={compact ? "h-4 w-4" : "mr-2 h-4 w-4"} />
        {!compact && "Sair"}
      </Button>
    </div>
  );

  const bgKey = location.pathname.split("/")[1] || "dashboard";
  return (
    <div className="flex min-h-screen bg-background">
      <PageBackground pageKey={bgKey} label={bgKey} />
      {/* Desktop sidebar (collapsed icon-only on md, full on lg) */}
      <aside className="fixed left-0 top-0 z-40 hidden md:flex h-screen w-16 lg:w-64 flex-col border-r border-border bg-card">
        <Link to="/" className="flex h-16 items-center justify-center lg:justify-start px-3 lg:px-6 border-b border-border hover:opacity-80 transition-opacity">
          <SiteLogo className="h-10 w-auto" />
        </Link>

        {/* Show compact nav on md, full on lg */}
        <div className="flex-1 overflow-y-auto lg:hidden">
          <NavList compact />
        </div>
        <div className="flex-1 overflow-y-auto hidden lg:block">
          <NavList />
        </div>

        <div className="lg:hidden">
          <SidebarFooter compact />
        </div>
        <div className="hidden lg:block">
          <SidebarFooter />
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="md:hidden fixed top-0 inset-x-0 z-40 h-14 flex items-center justify-between px-3 border-b border-border bg-card">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Abrir menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 flex flex-col">
            <Link to="/" onClick={() => setMobileOpen(false)} className="flex h-16 items-center px-6 border-b border-border hover:opacity-80 transition-opacity">
              <SiteLogo className="h-10 w-auto" />
            </Link>
            <NavList onNavigate={() => setMobileOpen(false)} />
            <SidebarFooter onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>

        <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
          <SiteLogo className="h-9 w-auto" />
        </Link>

        <div className="flex items-center gap-1">
          <SessionReviewNotifications />
          <Link to="/settings" aria-label="Conta" className="rounded-full">
            <Avatar className="h-9 w-9">
              {profile?.avatar_url && <AvatarImage src={profile.avatar_url} alt={profile.full_name} />}
              <AvatarFallback className="bg-secondary">
                <User className="h-4 w-4 text-muted-foreground" />
              </AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 min-w-0 w-full max-w-full overflow-x-hidden pt-14 md:pt-0 md:ml-16 lg:ml-64 flex flex-col">
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mb-4 hidden justify-end md:flex"><SessionReviewNotifications /></div>
          {pageLocked ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <Lock className="h-10 w-10 text-primary mb-4" />
              <h2 className="text-xl font-bold text-foreground">Página bloqueada</h2>
              <p className="text-muted-foreground mt-2">Esta página está temporariamente indisponível.</p>
              <Link to="/dashboard" className="mt-4 text-sm text-primary hover:underline">Voltar ao Dashboard</Link>
            </div>
          ) : (
            children
          )}
        </div>
        <footer className="border-t border-border/50 px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Prime11</p>
          <SocialLinks />
        </footer>
      </main>
    </div>
  );
};

export default Layout;
