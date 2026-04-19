import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  Search,
  GraduationCap,
  LayoutDashboard,
  GitBranch,
  BookOpen,
  Users,
  Briefcase,
  ClipboardList,
  FileBarChart2,
  Target,
  LogOut,
  FileText,
  ListChecks,
  Eye,
  BarChart3,
  GitCompare,
  PieChart,
} from "lucide-react";

type Role = "admin" | "faculty" | "student";

interface NavItem {
  title: string;
  url: string;
  icon: typeof LayoutDashboard;
}

const navMap: Record<Role, NavItem[]> = {
  admin: [
    { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
    { title: "Branches", url: "/admin/branches", icon: GitBranch },
    { title: "Subjects", url: "/admin/subjects", icon: BookOpen },
    { title: "Faculty", url: "/admin/faculty", icon: Briefcase },
    { title: "Students", url: "/admin/students", icon: Users },
    { title: "Assignments", url: "/admin/assignments", icon: ClipboardList },
    { title: "Reports", url: "/admin/reports", icon: FileBarChart2 },
    { title: "CO Analysis", url: "/admin/co-analysis", icon: Target },
  ],
  faculty: [
    { title: "Dashboard", url: "/faculty", icon: LayoutDashboard },
    { title: "My Subjects", url: "/faculty/subjects", icon: BookOpen },
    { title: "Question Template", url: "/faculty/question-template", icon: FileText },
    { title: "Mid Sem Marks", url: "/faculty/mid-sem-marks", icon: ListChecks },
    { title: "Other Marks", url: "/faculty/other-marks", icon: ClipboardList },
    { title: "View Marks", url: "/faculty/view-marks", icon: Eye },
  ],
  student: [
    { title: "Dashboard", url: "/student", icon: LayoutDashboard },
    { title: "My Results", url: "/student/results", icon: FileBarChart2 },
    { title: "Subject Comparison", url: "/student/subject-comparison", icon: BarChart3 },
    { title: "My Question-wise Marks", url: "/student/question-marks", icon: ListChecks },
    { title: "My CO Analysis", url: "/student/co-analysis", icon: PieChart },
    { title: "My CO Comparison", url: "/student/co-comparison", icon: GitCompare },
  ],
};

const roleMeta: Record<Role, { label: string; user: string; subtitle: string; initials: string }> = {
  admin: { label: "Admin Portal", user: "Dr. A. Sharma", subtitle: "Administrator", initials: "AS" },
  faculty: { label: "Faculty Portal", user: "Prof. R. Iyer", subtitle: "Faculty · CSE", initials: "RI" },
  student: { label: "Student Portal", user: "Aarav Mehta", subtitle: "B.Tech · CSE · Sem 5", initials: "AM" },
};

const AppSidebar = ({ role }: { role: Role }) => {
  const items = navMap[role];
  const meta = roleMeta[role];
  const navigate = useNavigate();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border/60 px-3 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="font-display text-base font-semibold text-sidebar-foreground leading-tight truncate">EduMarks</div>
              <div className="text-[11px] uppercase tracking-wider text-sidebar-foreground/60 truncate">{meta.label}</div>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          {!collapsed && <SidebarGroupLabel className="text-sidebar-foreground/50">Navigation</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="data-[active=true]:bg-sidebar-accent">
                    <NavLink
                      to={item.url}
                      end={item.url === `/${role}`}
                      className="text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground rounded-md"
                      activeClassName="bg-sidebar-accent text-sidebar-foreground font-medium border-l-2 border-sidebar-primary"
                    >
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border/60 p-3">
        <button
          onClick={() => navigate("/")}
          className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-colors"
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span>Logout</span>}
        </button>
      </SidebarFooter>
    </Sidebar>
  );
};

const Topbar = ({ role }: { role: Role }) => {
  const meta = roleMeta[role];
  const location = useLocation();
  const segs = location.pathname.split("/").filter(Boolean);
  const pageTitle =
    segs.length <= 1
      ? "Dashboard"
      : segs[segs.length - 1].split("-").map((w) => w[0]?.toUpperCase() + w.slice(1)).join(" ");

  return (
    <header className="h-16 border-b border-border bg-card/60 backdrop-blur-md sticky top-0 z-30">
      <div className="h-full flex items-center gap-4 px-4 md:px-6">
        <SidebarTrigger className="text-muted-foreground" />
        <div className="hidden md:block">
          <div className="text-xs text-muted-foreground">{meta.label}</div>
          <h1 className="font-display text-lg font-semibold leading-none mt-0.5">{pageTitle}</h1>
        </div>

        <div className="flex-1 flex justify-end md:justify-center">
          <div className="relative w-full max-w-md hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search subjects, students, reports..." className="pl-9 bg-background/60" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 text-[10px] bg-gold text-gold-foreground border-0">3</Badge>
          </Button>
          <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-border">
            <div className="text-right">
              <div className="text-sm font-medium leading-none">{meta.user}</div>
              <div className="text-xs text-muted-foreground mt-1">{meta.subtitle}</div>
            </div>
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
                {meta.initials}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
};

const DashboardLayout = ({ role }: { role: Role }) => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar role={role} />
        <div className="flex-1 flex flex-col min-w-0">
          <Topbar role={role} />
          <main className="flex-1 p-4 md:p-8 animate-fade-in">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;
