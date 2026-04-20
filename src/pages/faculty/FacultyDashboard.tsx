import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatCard } from "@/components/dashboard/StatCard";
import { BookOpen, FileText, ListChecks, ClipboardList, Eye, ArrowRight, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

type FacultySubject = {
  assignment_id: number;
  subject_id: number;
  subject_code: string;
  subject_name: string;
  branch_name: string;
  branch_code: string;
  semester: number;
};

const quickAccess = [
  { label: "Setup Template", path: "/faculty/template", desc: "Design CO-mapped question template", icon: FileText, accent: "bg-secondary text-primary" },
  { label: "Enter Mid Sem Marks", path: "/faculty/midsem", desc: "Mid-semester evaluation entries", icon: ListChecks, accent: "bg-accent text-primary" },
  { label: "Enter Other Marks", path: "/faculty/other-marks", desc: "Assignments, quizzes, internals", icon: ClipboardList, accent: "bg-secondary text-primary" },
  { label: "View Students", path: "/faculty/students", desc: "Roster and performance overview", icon: Eye, accent: "bg-accent text-primary" },
];

const FacultyDashboard = () => {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState<FacultySubject[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Unable to load subjects.");
      return;
    }

    const controller = new AbortController();

    const fetchSubjects = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("http://localhost:5000/api/faculty/my-subjects", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          const data = await response.json().catch(() => null);
          setError(data?.message || "Failed to load subjects.");
          return;
        }

        const data = (await response.json()) as FacultySubject[];
        setSubjects(data);
      } catch (fetchError) {
        if ((fetchError as { name?: string })?.name === "AbortError") {
          return;
        }
        setError("Failed to load subjects.");
      } finally {
        setLoading(false);
      }
    };

    fetchSubjects();

    return () => controller.abort();
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <Card className="relative overflow-hidden p-8 border-border/60 bg-gradient-primary text-primary-foreground">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary-foreground/5" />
        <div className="absolute -right-20 bottom-0 h-32 w-32 rounded-full bg-gold/10" />
        <div className="relative">
          <p className="text-xs uppercase tracking-wider text-primary-foreground/70">Tuesday · Spring Semester</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">Welcome, Faculty</h2>
          <p className="mt-2 text-primary-foreground/80 max-w-xl">
            You have <span className="font-semibold text-gold">3 pending mark entries</span> and{" "}
            <span className="font-semibold text-gold">1 template</span> awaiting review.
          </p>
          <div className="mt-6 flex gap-3">
            <Button variant="gold" size="sm">Continue Marks Entry</Button>
            <Button variant="outlineLight" size="sm">View Schedule</Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-primary/80 hover:text-primary">
              Logout
            </Button>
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
          {quickAccess.map(({ label, desc, icon: Icon, accent, path }) => (
            <Card
              key={label}
              onClick={() => navigate(path)}
              className="group p-5 border-border/60 hover:shadow-card hover:border-primary/30 transition-all cursor-pointer"
            >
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
          <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate("/faculty/subjects") }>
            View all <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        {loading ? (
          <div className="text-sm text-muted-foreground">Loading subjects...</div>
        ) : error ? (
          <div className="text-sm text-destructive">{error}</div>
        ) : subjects.length === 0 ? (
          <div className="text-sm text-muted-foreground">No subjects assigned</div>
        ) : (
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
              {subjects.map((subject) => (
                <TableRow
                  key={subject.subject_id}
                  onClick={() => navigate(`/faculty/subjects/${subject.subject_id}`)}
                  className="border-border/60 cursor-pointer hover:bg-secondary/10 transition-colors"
                >
                  <TableCell className="font-mono text-xs">{subject.subject_code}</TableCell>
                  <TableCell className="font-medium">{subject.subject_name}</TableCell>
                  <TableCell className="text-muted-foreground">{subject.branch_code}</TableCell>
                  <TableCell className="text-center">{subject.semester}</TableCell>
                  <TableCell className="text-right tabular-nums">-</TableCell>
                  <TableCell className="text-right">
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      Assigned
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
};

export default FacultyDashboard;
