import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowLeft, FileBarChart2 } from "lucide-react";

type ResultRow = {
  id: number;
  reg_no: string;
  name: string;
  subject_name: string;
  subject_code: string;
  total_marks: string;
  grade: string | null;
  pass_fail: string | null;
  percentage: string;
};

const StudentResults = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState<ResultRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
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
          throw new Error(data.message || "Failed to load results");
        }

        setResults(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load results");
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [navigate]);

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-primary/70">
            Student Portal
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            My Results
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            View your published subject-wise results.
          </p>
        </div>

        <Button variant="outline" onClick={() => navigate("/student/dashboard")}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </div>

      <Card className="p-6 border-border/60">
        <div className="flex items-center gap-2 mb-5">
          <FileBarChart2 className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Published Results</h3>
        </div>

        {loading ? (
          <p className="text-sm text-muted-foreground">Loading results...</p>
        ) : error ? (
          <p className="text-sm text-destructive">{error}</p>
        ) : results.length === 0 ? (
          <p className="text-sm text-muted-foreground">No results found.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-border/60">
                <TableHead>Code</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead className="text-right">Marks</TableHead>
                <TableHead className="text-right">Percentage</TableHead>
                <TableHead className="text-right">Grade</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((row, index) => (
                <TableRow
                  key={`${row.subject_code}-${index}`}
                  className="border-border/60"
                >
                  <TableCell className="font-mono text-xs">
                    {row.subject_code}
                  </TableCell>
                  <TableCell className="font-medium">
                    {row.subject_name}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {Number(row.total_marks).toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {Number(row.percentage).toFixed(2)}%
                  </TableCell>
                  <TableCell className="text-right">
                    {row.grade ?? "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant="secondary"
                      className={
                        row.pass_fail === "PASS"
                          ? "bg-success/15 text-success hover:bg-success/15"
                          : row.pass_fail === "FAIL"
                          ? "bg-destructive/15 text-destructive hover:bg-destructive/15"
                          : "bg-secondary text-secondary-foreground"
                      }
                    >
                      {row.pass_fail ?? "INCOMPLETE"}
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

export default StudentResults;