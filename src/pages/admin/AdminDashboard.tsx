import { StatCard } from "@/components/dashboard/StatCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, Briefcase, BookOpen, GitBranch, ArrowRight, Plus, FileBarChart2, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";

const recentActivity = [
  { who: "Prof. R. Iyer", action: "Published mid-sem marks", subject: "CS501 — Operating Systems", time: "2h ago" },
  { who: "Dr. M. Kapoor", action: "Updated CO mapping", subject: "CS503 — DBMS", time: "5h ago" },
  { who: "Admin Office", action: "Added 24 students", subject: "B.Tech CSE · Sem 3", time: "Yesterday" },
  { who: "Prof. S. Nair", action: "Created question template", subject: "EC401 — Signals", time: "2d ago" },
];

const subjectReports = [
  { code: "CS501", name: "Operating Systems", avg: 76, pass: 94 },
  { code: "CS503", name: "Database Systems", avg: 81, pass: 97 },
  { code: "CS505", name: "Computer Networks", avg: 72, pass: 89 },
  { code: "CS507", name: "Software Engineering", avg: 79, pass: 95 },
];

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight">Welcome back, Admin</h2>
          <p className="text-sm text-muted-foreground mt-1">Here's an overview of institutional performance and activity.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate("/admin/reports") }>
            <FileBarChart2 className="h-4 w-4" /> Export Report
          </Button>
          <Button onClick={() => navigate("/admin/assignments") }>
            <Plus className="h-4 w-4" /> New Assignment
          </Button>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Students" value="3,248" icon={Users} delta="+128 this term" />
        <StatCard label="Total Faculty" value="186" icon={Briefcase} delta="+4 new hires" />
        <StatCard label="Total Subjects" value="142" icon={BookOpen} />
        <StatCard label="Total Branches" value="9" icon={GitBranch} />
      </div>

      {/* Two-column */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent activity */}
        <Card className="lg:col-span-2 p-6 border-border/60">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display text-lg font-semibold">Recent Activity</h3>
              <p className="text-xs text-muted-foreground">Latest actions across the institution</p>
            </div>
            <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate("/admin/activity") }>
              View all <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <ul className="divide-y divide-border/60">
            {recentActivity.map((a, i) => (
              <li key={i} className="py-3.5 flex items-start gap-4">
                <div className="h-2 w-2 mt-2 rounded-full bg-primary/70 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">{a.who}</span>{" "}
                    <span className="text-muted-foreground">{a.action}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{a.subject}</p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">{a.time}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Quick actions */}
        <Card className="p-6 border-border/60 bg-gradient-cream">
          <h3 className="font-display text-lg font-semibold">Quick Actions</h3>
          <p className="text-xs text-muted-foreground mt-1">Frequently used administrative tasks</p>
          <div className="mt-5 space-y-2.5">
            {[
              { label: "Add new branch", path: "/admin/branches", icon: GitBranch },
              { label: "Onboard faculty", path: "/admin/faculty", icon: Briefcase },
              { label: "Create subject", path: "/admin/subjects", icon: BookOpen },
              { label: "Publish results", path: "/admin/results", icon: FileBarChart2 },
              { label: "Run CO analysis", path: "/admin/co-analysis", icon: Target },
            ].map(({ label, path, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => navigate(path)}
                className="w-full flex items-center justify-between rounded-lg border border-border/60 bg-card px-4 py-3 text-sm hover:border-primary/30 hover:shadow-sm transition-all"
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-primary" />
                  {label}
                </span>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Subject report + CO preview */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 p-6 border-border/60">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display text-lg font-semibold">Subject Report Preview</h3>
              <p className="text-xs text-muted-foreground">Average performance & pass rate · Sem 5 CSE</p>
            </div>
            <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate("/admin/reports") }>
              Full report <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow className="border-border/60">
                <TableHead>Code</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead className="text-right">Avg %</TableHead>
                <TableHead className="text-right">Pass %</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subjectReports.map((s) => (
                <TableRow
                  key={s.code}
                  onClick={() => navigate(`/admin/reports?subject=${encodeURIComponent(s.code)}`)}
                  className="border-border/60 cursor-pointer"
                >
                  <TableCell className="font-mono text-xs">{s.code}</TableCell>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell className="text-right tabular-nums">{s.avg}</TableCell>
                  <TableCell className="text-right tabular-nums">{s.pass}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant="secondary" className={s.pass >= 95 ? "bg-success/15 text-success hover:bg-success/15" : "bg-warning/15 text-warning hover:bg-warning/15"}>
                      {s.pass >= 95 ? "Excellent" : "On Track"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        {/* CO Analysis preview */}
        <Card className="p-6 border-border/60">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold">CO Attainment</h3>
            <Target className="h-5 w-5 text-primary" />
          </div>
          <p className="text-xs text-muted-foreground mt-1">Course outcome attainment · Sem 5</p>
          <div className="mt-6 space-y-4">
            {[
              { co: "CO1 — Apply", val: 88 },
              { co: "CO2 — Analyze", val: 76 },
              { co: "CO3 — Design", val: 82 },
              { co: "CO4 — Evaluate", val: 71 },
              { co: "CO5 — Create", val: 65 },
            ].map((c) => (
              <div key={c.co}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium">{c.co}</span>
                  <span className="tabular-nums text-muted-foreground">{c.val}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-gradient-primary rounded-full" style={{ width: `${c.val}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
