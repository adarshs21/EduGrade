import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatCard } from "@/components/dashboard/StatCard";
import { BookOpen, FileText, ListChecks, ClipboardList, Eye, ArrowRight, Users } from "lucide-react";

const subjects = [
  { code: "CS501", name: "Operating Systems", branch: "CSE", sem: 5, students: 64, status: "Active" },
  { code: "CS503", name: "Database Systems", branch: "CSE", sem: 5, students: 64, status: "Active" },
  { code: "CS602", name: "Compiler Design", branch: "CSE", sem: 6, students: 58, status: "Marks Pending" },
  { code: "CS401", name: "Algorithms", branch: "CSE", sem: 4, students: 70, status: "Published" },
];

const quickAccess = [
  { label: "Setup Template", desc: "Design CO-mapped question template", icon: FileText, accent: "bg-secondary text-primary" },
  { label: "Enter Mid Sem Marks", desc: "Mid-semester evaluation entries", icon: ListChecks, accent: "bg-accent text-primary" },
  { label: "Enter Other Marks", desc: "Assignments, quizzes, internals", icon: ClipboardList, accent: "bg-secondary text-primary" },
  { label: "View Students", desc: "Roster and performance overview", icon: Eye, accent: "bg-accent text-primary" },
];

const FacultyDashboard = () => {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <Card className="relative overflow-hidden p-8 border-border/60 bg-gradient-primary text-primary-foreground">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary-foreground/5" />
        <div className="absolute -right-20 bottom-0 h-32 w-32 rounded-full bg-gold/10" />
        <div className="relative">
          <p className="text-xs uppercase tracking-wider text-primary-foreground/70">Tuesday · Spring Semester</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">Welcome, Prof. Iyer</h2>
          <p className="mt-2 text-primary-foreground/80 max-w-xl">
            You have <span className="font-semibold text-gold">3 pending mark entries</span> and{" "}
            <span className="font-semibold text-gold">1 template</span> awaiting review.
          </p>
          <div className="mt-6 flex gap-3">
            <Button variant="gold" size="sm">Continue Marks Entry</Button>
            <Button variant="outlineLight" size="sm">View Schedule</Button>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Assigned Subjects" value="4" icon={BookOpen} />
        <StatCard label="Students Taught" value="256" icon={Users} />
        <StatCard label="Templates Created" value="6" icon={FileText} />
        <StatCard label="Pending Entries" value="3" icon={ListChecks} tone="warning" />
      </div>

      {/* Quick access */}
      <div>
        <div className="flex items-end justify-between mb-4">
          <div>
            <h3 className="font-display text-xl font-semibold">Quick Access</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Jump straight into your most-used workflows</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickAccess.map(({ label, desc, icon: Icon, accent }) => (
            <Card key={label} className="group p-5 border-border/60 hover:shadow-card hover:border-primary/30 transition-all cursor-pointer">
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h4 className="mt-4 font-semibold">{label}</h4>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{desc}</p>
              <div className="mt-3 flex items-center text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Open <ArrowRight className="h-3 w-3 ml-1" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent subjects */}
      <Card className="p-6 border-border/60">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-display text-lg font-semibold">Recent Subjects</h3>
            <p className="text-xs text-muted-foreground">Subjects you're currently teaching</p>
          </div>
          <Button variant="ghost" size="sm" className="text-primary">
            View all <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="border-border/60">
              <TableHead>Code</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Branch</TableHead>
              <TableHead className="text-center">Sem</TableHead>
              <TableHead className="text-right">Students</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subjects.map((s) => (
              <TableRow key={s.code} className="border-border/60">
                <TableCell className="font-mono text-xs">{s.code}</TableCell>
                <TableCell className="font-medium">{s.name}</TableCell>
                <TableCell className="text-muted-foreground">{s.branch}</TableCell>
                <TableCell className="text-center">{s.sem}</TableCell>
                <TableCell className="text-right tabular-nums">{s.students}</TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant="secondary"
                    className={
                      s.status === "Published"
                        ? "bg-success/15 text-success hover:bg-success/15"
                        : s.status === "Marks Pending"
                        ? "bg-warning/15 text-warning hover:bg-warning/15"
                        : "bg-secondary text-secondary-foreground"
                    }
                  >
                    {s.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default FacultyDashboard;
