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
  UserCog,
  Users,
  BookOpen,
} from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Secure Role-Based Access", desc: "Granular permissions for Admin, Faculty and Students with audit-ready access control." },
  { icon: PencilLine, title: "Marks Entry", desc: "Streamlined entry workflows for mid-sem, internal and end-sem assessments." },
  { icon: FileBarChart2, title: "Result Publishing", desc: "Publish moderated results with one click and notify stakeholders instantly." },
  { icon: LineChart, title: "Performance Analytics", desc: "Track student progress across subjects and semesters with rich dashboards." },
  { icon: Target, title: "CO Analysis", desc: "Course Outcome attainment mapping aligned with NBA / OBE standards." },
  { icon: BookOpen, title: "Question Templates", desc: "Reusable question blueprints mapped to COs and Bloom's taxonomy." },
];

const roles = [
  {
    label: "Admin",
    icon: UserCog,
    desc: "Manage branches, subjects, faculty and institutional reports.",
    to: "/login/admin",
  },
  {
    label: "Faculty",
    icon: GraduationCap,
    desc: "Enter marks, design templates and review CO attainment.",
    to: "/login/faculty",
  },
  {
    label: "Student",
    icon: Users,
    desc: "View results, analytics and personal CO performance.",
    to: "/login/student",
  },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="border-b border-border/60 bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary shadow-sm">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-semibold tracking-tight">EduMarks</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#roles" className="hover:text-foreground transition-colors">Portals</a>
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
          </nav>
          <Button asChild variant="default" size="sm">
            <Link to="/login">Sign In</Link>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero text-primary-foreground">
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_30%_30%,white,transparent_60%)]" />
        <div className="container relative py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-1 text-xs font-medium tracking-wide uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Academic ERP · Edition 2025
            </span>
            <h1 className="mt-6 font-display text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
              Online Marks Entry & Result Management Portal
            </h1>
            <p className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-2xl leading-relaxed">
              A centralized platform for marks entry, result publishing, performance analytics
              and CO-based analysis — built for modern academic institutions.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" variant="gold">
                <Link to="/login">Get Started <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outlineLight">
                <a href="#features">Explore Features</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Role cards */}
      <section id="roles" className="container -mt-16 md:-mt-20 relative z-10">
        <div className="grid gap-6 md:grid-cols-3">
          {roles.map(({ label, icon: Icon, desc, to }) => (
            <Card key={label} className="group p-7 bg-card hover:shadow-elegant transition-all duration-300 border-border/60">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold">{label} Login</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              <Button asChild variant="ghost" className="mt-5 -ml-3 text-primary hover:text-primary">
                <Link to={to}>Continue <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container py-24 md:py-32">
        <div className="max-w-2xl">
          <span className="text-sm font-medium uppercase tracking-wider text-primary/70">Capabilities</span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold tracking-tight">
            Everything your institution needs in one elegant platform
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            From granular access control to OBE-aligned CO attainment analytics, EduMarks
            unifies academic operations with clarity and precision.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="p-6 border-border/60 hover:border-primary/30 hover:shadow-card transition-all">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-semibold text-lg">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="about" className="container pb-24">
        <div className="rounded-2xl bg-gradient-primary p-10 md:p-14 text-primary-foreground shadow-elegant relative overflow-hidden">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-foreground/5" />
          <div className="absolute -left-10 -bottom-20 h-48 w-48 rounded-full bg-gold/10" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl md:text-4xl font-semibold">Ready to modernize your result management?</h2>
            <p className="mt-3 text-primary-foreground/80">
              Sign in to your role portal and experience a seamless academic workflow.
            </p>
            <Button asChild size="lg" variant="gold" className="mt-7">
              <Link to="/login">Sign In Now <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-secondary/40">
        <div className="container py-12 grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-semibold">EduMarks</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
              An academic ERP for marks entry, result publishing and outcome-based analytics —
              designed for institutions that value clarity.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Portals</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/login/admin" className="hover:text-foreground">Admin</Link></li>
              <li><Link to="/login/faculty" className="hover:text-foreground">Faculty</Link></li>
              <li><Link to="/login/student" className="hover:text-foreground">Student</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#features" className="hover:text-foreground">Features</a></li>
              <li><a href="#" className="hover:text-foreground">Documentation</a></li>
              <li><a href="#" className="hover:text-foreground">Support</a></li>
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
