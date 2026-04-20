import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft } from "lucide-react";

type Student = {
  student_id: number;
  reg_no: string;
  name: string;
  section: string;
  branch_id: number;
  semester: number;
};

type SubjectStudentsResponse = {
  subject_id: number;
  branch_id: number;
  semester: number;
  students: Student[];
};

const FacultySubjectStudents = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<SubjectStudentsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!subjectId) {
      setError("Invalid subject ID.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Unable to load students.");
      return;
    }

    const controller = new AbortController();

    const fetchStudents = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`http://localhost:5000/api/faculty/subject-students/${subjectId}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          const data = await response.json().catch(() => null);
          setError(data?.message || "Failed to load students.");
          return;
        }

        const result = (await response.json()) as SubjectStudentsResponse;
        setData(result);
      } catch (fetchError) {
        if ((fetchError as { name?: string })?.name === "AbortError") {
          return;
        }
        setError("Failed to load students.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();

    return () => controller.abort();
  }, [subjectId]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Subject Students</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {data ? `Semester ${data.semester} · ${data.students.length} students` : "Loading..."}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate(`/faculty/subjects/${subjectId}/midsem`)}>
            Enter Mid-Sem Marks
          </Button>
          <Button variant="outline" onClick={() => navigate(`/faculty/subjects/${subjectId}/other-marks`)}>
            Enter Other Marks
          </Button>
          <Button variant="outline" onClick={() => navigate(`/faculty/subjects/${subjectId}/template`)}>
            Setup Question Template
          </Button>
          <Button variant="outline" onClick={() => navigate("/faculty/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>

      {/* Content */}
      <Card className="p-6 border-border/60">
        {loading ? (
          <div className="text-sm text-muted-foreground">Loading students...</div>
        ) : error ? (
          <div className="text-sm text-destructive">{error}</div>
        ) : !data || data.students.length === 0 ? (
          <div className="text-sm text-muted-foreground">No students found</div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-border/60">
                <TableHead>Reg No</TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="text-right">Section</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.students.map((student) => (
                <TableRow key={student.student_id} className="border-border/60">
                  <TableCell className="font-mono text-xs">{student.reg_no}</TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell className="text-right">{student.section}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
};

export default FacultySubjectStudents;