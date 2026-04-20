import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/dashboard/StatCard";
import {
  FileBarChart2,
  BarChart3,
  PieChart,
  ArrowRight,
  TrendingUp,
  Award,
  BookOpen,
  Target,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const recentResults = [
  { code: "CS501", name: "Operating Systems", marks: 84, max: 100, grade: "A" },
  { code: "CS503", name: "Database Systems", marks: 91, max: 100, grade: "A+" },
  { code: "CS505", name: "Computer Networks", marks: 76, max: 100, grade: "B+" },
  { code: "CS507", name: "Software Engineering", marks: 88, max: 100, grade: "A" },
];

const StudentDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <Card className="relative overflow-hidden p-8 border-border/60 bg-gradient-cream">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/5" />
        <div className="relative">
          <p className="text-xs uppercase tracking-wider text-primary/70">Sem 5 · B.Tech CSE</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">Hello, Student 👋</h2>
          <p className="mt-2 text-muted-foreground max-w-xl">
            Your latest semester results are available. You're ranked{" "}
            <span className="font-semibold text-foreground">7th in your class</span> with a CGPA of{" "}
            <span className="font-semibold text-foreground">8.6</span>.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button size="sm">View Results</Button>
            <Button variant="outline" size="sm">Download Marksheet</Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-foreground/80 hover:text-foreground">
              Logout
            </Button>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Current CGPA" value="8.6" icon={Award} delta="↑ 0.3 from last sem" tone="success" />
        <StatCard label="Class Rank" value="7" icon={TrendingUp} />
        <StatCard label="Subjects" value="6" icon={BookOpen} />
        <StatCard label="CO Attainment" value="82%" icon={Target} tone="success" />
      </div>

      {/* Quick links */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
  { label: "My Results", path: "/student/results", desc: "View semester-wise results & grades", icon: FileBarChart2 },
  { label: "Subject Comparison", path: "/student/comparison", desc: "Benchmark against peers", icon: BarChart3 },
  { label: "My CO Analysis", path: "/student/co-analysis", desc: "Outcome-based performance breakdown", icon: PieChart },
].map(({ label, desc, icon: Icon, path }) => (
          <Card
            key={label}
            onClick={() => navigate(path)}
            className="group p-6 border-border/60 hover:shadow-card hover:border-primary/30 transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Icon className="h-5 w-5" />
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <h4 className="mt-5 font-semibold">{label}</h4>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{desc}</p>
          </Card>
        ))}
      </div>

      {/* Recent results + Analytics */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent results */}
        <Card className="lg:col-span-2 p-6 border-border/60">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display text-lg font-semibold">Recent Results</h3>
              <p className="text-xs text-muted-foreground">Mid-semester performance · Sem 5</p>
            </div>
            <Button variant="ghost" size="sm" className="text-primary">
              View all <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-3">
            {recentResults.map((r) => {
              const pct = (r.marks / r.max) * 100;
              return (
                <div key={r.code} className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/40 transition-colors">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary font-mono text-xs font-semibold shrink-0">
                    {r.grade}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-sm truncate">{r.name}</p>
                      <span className="text-sm font-semibold tabular-nums">{r.marks}<span className="text-muted-foreground">/{r.max}</span></span>
                    </div>
                    <div className="mt-2 flex items-center gap-3">
                      <span className="font-mono text-[11px] text-muted-foreground">{r.code}</span>
                      <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div className="h-full bg-gradient-primary" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* CO mini chart */}
        <Card className="p-6 border-border/60">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold">My CO Attainment</h3>
            <PieChart className="h-5 w-5 text-primary" />
          </div>
          <p className="text-xs text-muted-foreground mt-1">Course outcome breakdown</p>
          <div className="mt-6 space-y-4">
            {[
              { co: "CO1", val: 92 },
              { co: "CO2", val: 81 },
              { co: "CO3", val: 78 },
              { co: "CO4", val: 85 },
              { co: "CO5", val: 74 },
            ].map((c) => (
              <div key={c.co}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium">{c.co}</span>
                  <Badge variant="secondary" className="font-mono text-[10px] py-0 px-1.5">{c.val}%</Badge>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-gradient-primary rounded-full" style={{ width: `${c.val}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Analytics placeholder */}
      <Card className="p-6 border-border/60">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-display text-lg font-semibold">Performance Trend</h3>
            <p className="text-xs text-muted-foreground">CGPA progression across semesters</p>
          </div>
          <Badge variant="secondary" className="bg-success/15 text-success">Trending up</Badge>
        </div>
        <div className="h-48 rounded-lg bg-gradient-to-b from-secondary/40 to-transparent border border-dashed border-border/60 flex items-end justify-around p-4 gap-3">
          {[6.8, 7.2, 7.5, 8.1, 8.3, 8.6].map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full rounded-t-md bg-gradient-primary transition-all hover:opacity-80" style={{ height: `${(v / 10) * 100}%` }} />
              <span className="text-[10px] text-muted-foreground">Sem {i + 1}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default StudentDashboard;
