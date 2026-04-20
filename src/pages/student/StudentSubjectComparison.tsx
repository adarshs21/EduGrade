import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, BarChart3 } from "lucide-react";

type ResultRow = {
  id: number;
  reg_no: string;
  name: string;
  subject_id: number;
  subject_name: string;
  subject_code: string;
  total_marks: string;
  grade: string | null;
  pass_fail: string | null;
  percentage: string;
};

type SubjectComparison = {
  subject_id: number;
  subject_name: string;
  subject_code: string;
  reg_no: string;
  your_marks: number;
  grade: string | null;
  pass_fail: string | null;
  rank: number;
  total_students: number;
  average_marks: number;
  highest_marks: number;
  lowest_marks: number;
  better_than_percentage: number;
};

const StudentSubjectComparison = () => {
  const navigate = useNavigate();

  const [results, setResults] = useState<ResultRow[]>([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState("");
  const [comparison, setComparison] = useState<SubjectComparison | null>(null);

  const [resultsLoading, setResultsLoading] = useState(true);
  const [comparisonLoading, setComparisonLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setResultsLoading(true);
        setError("");

        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const res = await fetch("http://localhost:5000/api/results/my", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load subjects");
        }

        const arr: ResultRow[] = Array.isArray(data) ? data : [];
        setResults(arr);

        if (arr.length > 0) {
          const first = arr[0];
          setSelectedSubjectId(String(first.subject_id));
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load subjects");
      } finally {
        setResultsLoading(false);
      }
    };

    fetchResults();
  }, [navigate]);

  useEffect(() => {
    const fetchComparison = async () => {
      if (!selectedSubjectId) return;

      try {
        setComparisonLoading(true);
        setError("");

        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const res = await fetch(
          `http://localhost:5000/api/student-analytics/subject-comparison/${selectedSubjectId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load comparison");
        }

        setComparison(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load comparison");
        setComparison(null);
      } finally {
        setComparisonLoading(false);
      }
    };

    fetchComparison();
  }, [selectedSubjectId, navigate]);

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-primary/70">
            Student Portal
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Subject Comparison
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Compare your performance with classmates subject-wise.
          </p>
        </div>

        <Button variant="outline" onClick={() => navigate("/student/dashboard")}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </div>

      <Card className="p-6 border-border/60">
        <div className="flex items-center gap-2 mb-5">
          <BarChart3 className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Select Subject</h3>
        </div>

        {resultsLoading ? (
          <p className="text-sm text-muted-foreground">Loading subjects...</p>
        ) : results.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No published subjects available.
          </p>
        ) : (
          <select
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          >
            {results.map((row, index) => (
              <option key={`${row.subject_code}-${index}`} value={row.subject_id}>
                {row.subject_code} — {row.subject_name}
              </option>
            ))}
          </select>
        )}
      </Card>

      <Card className="p-6 border-border/60">
        <h3 className="text-lg font-semibold mb-5">Comparison Summary</h3>

        {comparisonLoading ? (
          <p className="text-sm text-muted-foreground">Loading comparison...</p>
        ) : error ? (
          <p className="text-sm text-destructive">{error}</p>
        ) : !comparison ? (
          <p className="text-sm text-muted-foreground">
            Select a subject to view comparison.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-4 border-border/60">
              <p className="text-xs text-muted-foreground">Your Marks</p>
              <p className="mt-2 text-2xl font-semibold">
                {comparison.your_marks}
              </p>
            </Card>

            <Card className="p-4 border-border/60">
              <p className="text-xs text-muted-foreground">Class Average</p>
              <p className="mt-2 text-2xl font-semibold">
                {comparison.average_marks}
              </p>
            </Card>

            <Card className="p-4 border-border/60">
              <p className="text-xs text-muted-foreground">Highest Marks</p>
              <p className="mt-2 text-2xl font-semibold">
                {comparison.highest_marks}
              </p>
            </Card>

            <Card className="p-4 border-border/60">
              <p className="text-xs text-muted-foreground">Lowest Marks</p>
              <p className="mt-2 text-2xl font-semibold">
                {comparison.lowest_marks}
              </p>
            </Card>

            <Card className="p-4 border-border/60">
              <p className="text-xs text-muted-foreground">Rank</p>
              <p className="mt-2 text-2xl font-semibold">
                {comparison.rank} / {comparison.total_students}
              </p>
            </Card>

            <Card className="p-4 border-border/60">
              <p className="text-xs text-muted-foreground">Better Than</p>
              <p className="mt-2 text-2xl font-semibold">
                {comparison.better_than_percentage}%
              </p>
            </Card>

            <Card className="p-4 border-border/60">
              <p className="text-xs text-muted-foreground">Grade</p>
              <p className="mt-2 text-2xl font-semibold">
                {comparison.grade ?? "-"}
              </p>
            </Card>

            <Card className="p-4 border-border/60">
              <p className="text-xs text-muted-foreground">Status</p>
              <div className="mt-3">
                <Badge
                  variant="secondary"
                  className={
                    comparison.pass_fail === "PASS"
                      ? "bg-success/15 text-success hover:bg-success/15"
                      : comparison.pass_fail === "FAIL"
                      ? "bg-destructive/15 text-destructive hover:bg-destructive/15"
                      : "bg-secondary text-secondary-foreground"
                  }
                >
                  {comparison.pass_fail ?? "INCOMPLETE"}
                </Badge>
              </div>
            </Card>
          </div>
        )}
      </Card>
    </div>
  );
};

export default StudentSubjectComparison;