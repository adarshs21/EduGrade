import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, GraduationCap, Lock, Mail, UserCog, Users } from "lucide-react";

type Role = "admin" | "faculty" | "student";

const roleConfig: Record<Role, { label: string; icon: typeof UserCog; tagline: string }> = {
  admin: { label: "Admin", icon: UserCog, tagline: "Manage branches, subjects, faculty and reports." },
  faculty: { label: "Faculty", icon: GraduationCap, tagline: "Enter marks, design templates, analyze CO attainment." },
  student: { label: "Student", icon: Users, tagline: "View results, analytics and CO performance." },
};

const getRoleFromQuery = (queryRole?: string): Role =>
  queryRole === "admin" || queryRole === "faculty" || queryRole === "student" ? queryRole : "student";

const Login = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initial = getRoleFromQuery(searchParams.get("role") ?? undefined);
  const [role, setRole] = useState<Role>(initial);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const cfg = roleConfig[role];
  const Icon = cfg.icon;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || data.error || "Login failed. Please try again.");
        return;
      }

      if (!data.token || !data.user) {
        setError("Invalid response from server.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      const destination =
        data.user.role === "admin"
          ? "/admin/dashboard"
          : data.user.role === "faculty"
          ? "/faculty/dashboard"
          : "/student/dashboard";

      navigate(destination);
    } catch (error) {
      setError("Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Left — brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between bg-gradient-hero text-primary-foreground p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_20%_20%,white,transparent_55%)]" />
        <Link to="/" className="relative flex items-center gap-2 w-fit">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/10">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="font-display text-xl font-semibold">EduMarks</span>
        </Link>

        <div className="relative">
          <h1 className="font-display text-4xl xl:text-5xl font-semibold leading-tight">
            Welcome back to your<br />academic command center.
          </h1>
          <p className="mt-5 text-primary-foreground/75 max-w-md leading-relaxed">
            Centralized marks entry, result publishing, performance analytics and CO-based
            analysis — refined for modern institutions.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            {[
              { v: "12k+", l: "Students" },
              { v: "350+", l: "Faculty" },
              { v: "98%", l: "Uptime" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-4">
                <div className="font-display text-2xl font-semibold">{s.v}</div>
                <div className="text-xs text-primary-foreground/70 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-xs text-primary-foreground/60">© {new Date().getFullYear()} EduMarks · Academic ERP</p>
      </div>

      {/* Right — form */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>

          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight">{cfg.label} Sign In</h2>
              <p className="text-xs text-muted-foreground">{cfg.tagline}</p>
            </div>
          </div>

          <Tabs value={role} onValueChange={(v) => setRole(v as Role)} className="mt-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="admin">Admin</TabsTrigger>
              <TabsTrigger value="faculty">Faculty</TabsTrigger>
              <TabsTrigger value="student">Student</TabsTrigger>
            </TabsList>
          </Tabs>

          <Card className="mt-6 p-6 border-border/60 shadow-card">
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@institution.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div
                role="alert"
                aria-live="polite"
                className={`min-h-[20px] text-sm ${error ? "text-destructive" : "text-transparent"}`}
              >
                {error || "placeholder"}
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? "Signing In..." : `Sign In as ${cfg.label}`}
              </Button>
            </form>
          </Card>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Protected by role-based access control. Contact your administrator for credentials.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
