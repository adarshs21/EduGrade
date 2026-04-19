import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  GraduationCap,
  ShieldCheck,
  PencilLine,
  FileBarChart2,
  LineChart,
  Target,
  ArrowRight,
  ArrowUpRight,
  UserCog,
  Users,
  BookOpen,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Role-Based Access", desc: "Granular, audit-ready permissions for Admin, Faculty and Students." },
  { icon: PencilLine, title: "Marks Entry", desc: "Streamlined workflows for mid-sem, internal and end-sem assessments." },
  { icon: FileBarChart2, title: "Result Publishing", desc: "Publish moderated results in one click and notify stakeholders instantly." },
  { icon: LineChart, title: "Performance Analytics", desc: "Track student progress across subjects and semesters with rich dashboards." },
  { icon: Target, title: "CO Analysis", desc: "Course Outcome attainment mapping aligned with NBA / OBE standards." },
  { icon: BookOpen, title: "Question Templates", desc: "Reusable blueprints mapped to COs and Bloom's taxonomy." },
];

const roles = [
  {
    label: "Admin",
    icon: UserCog,
    desc: "Manage branches, subjects, faculty and institutional reports.",
    to: "/login/admin",
    points: ["Institution-wide control", "Reports & analytics"],
  },
  {
    label: "Faculty",
    icon: GraduationCap,
    desc: "Enter marks, design templates and review CO attainment.",
    to: "/login/faculty",
    points: ["Marks entry workflow", "CO-mapped templates"],
  },
  {
    label: "Student",
    icon: Users,
    desc: "View results, analytics and personal CO performance.",
    to: "/login/student",
    points: ["Live result access", "Personal analytics"],
  },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="border-b border-border/60 bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
              <GraduationCap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight">EduMarks</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-muted-foreground">
            <a href="#features" className="px-4 py-2 rounded-md hover:text-foreground hover:bg-accent transition-colors">Features</a>
            <a href="#roles" className="px-4 py-2 rounded-md hover:text-foreground hover:bg-accent transition-colors">Portals</a>
            <a href="#about" className="px-4 py-2 rounded-md hover:text-foreground hover:bg-accent transition-colors">About</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link to="/login">Sign In</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/login">Get Started <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero text-primary-foreground">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-primary-glow/20 blur-3xl" />

        <div className="container relative py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/[0.04] px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span className="text-primary-foreground/90">Academic ERP · Edition 2025</span>
            </span>
            <h1 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight">
              The modern way to manage{" "}
              <span className="bg-gradient-amber bg-clip-text text-transparent">marks &amp; results</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-primary-foreground/70 max-w-2xl leading-relaxed">
              A unified platform for marks entry, result publishing, performance analytics
              and CO-based analysis — built for institutions that move fast.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" variant="gold" className="font-semibold">
                <Link to="/login">Launch Portal <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outlineLight">
                <a href="#features">Explore Features</a>
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-primary-foreground/60">
              {["NBA / OBE aligned", "Role-based access", "Real-time analytics"].map((t) => (
                <div key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold" /> {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Role cards */}
      <section id="roles" className="container -mt-20 md:-mt-24 relative z-10">
        <div className="grid gap-5 md:grid-cols-3">
          {roles.map(({ label, icon: Icon, desc, to, points }) => (
            <Card
              key={label}
              className="group relative p-6 bg-card hover:shadow-elegant hover:-translate-y-1 transition-all duration-300 border-border/60 overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-amber opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">{label.toLowerCase()}.portal</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">{label} Login</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              <ul className="mt-4 space-y-1.5">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="h-1 w-1 rounded-full bg-gold" /> {p}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant="outline"
                className="mt-6 w-full justify-between font-medium group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors"
              >
                <Link to={to}>
                  Continue <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container py-24 md:py-32">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <span className="h-px w-6 bg-primary" /> Capabilities
          </span>
          <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
            Everything your institution needs, in one platform
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            From granular access control to OBE-aligned CO attainment analytics, EduMarks
            unifies academic operations with clarity and precision.
          </p>
        </div>

        <div className="mt-14 grid gap-px bg-border/70 rounded-2xl overflow-hidden border border-border/60 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group bg-card p-7 hover:bg-accent/40 transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display font-bold text-base">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="about" className="container pb-24">
        <div className="rounded-2xl bg-gradient-primary p-10 md:p-14 text-primary-foreground shadow-elegant relative overflow-hidden">
          <div className="absolute inset-0 dot-pattern opacity-30" />
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-2xl" />
          <div className="absolute -left-10 -bottom-20 h-48 w-48 rounded-full bg-primary-glow/20 blur-2xl" />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold">Ready to modernize result management?</h2>
              <p className="mt-3 text-primary-foreground/70">
                Sign in to your role portal and experience a seamless academic workflow.
              </p>
            </div>
            <Button asChild size="lg" variant="gold" className="font-semibold shrink-0">
              <Link to="/login">Sign In Now <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-card">
        <div className="container py-14 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
                <GraduationCap className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-display text-lg font-bold">EduMarks</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
              An academic ERP for marks entry, result publishing and outcome-based analytics —
              designed for institutions that value clarity.
            </p>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Portals</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/login/admin" className="hover:text-foreground transition-colors">Admin</Link></li>
              <li><Link to="/login/faculty" className="hover:text-foreground transition-colors">Faculty</Link></li>
              <li><Link to="/login/student" className="hover:text-foreground transition-colors">Student</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Roadmap</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Changelog</a></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Resources</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Support center</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Contact us</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/60">
          <div className="container py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} EduMarks. All rights reserved.</p>
            <p>Crafted for academic excellence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
