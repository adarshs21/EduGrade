import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Save, AlertCircle } from "lucide-react";

type Student = {
  student_id: number;
  reg_no: string;
  name: string;
  section: string;
  branch_id: number;
  semester: number;
};

type OtherMarksRow = {
  quiz: number;
  assignment_marks: number;
  attendance: number;
  end_sem: number;
};

type ExistingMarks = {
  mid_sem?: number | string | null;
  quiz?: number | string | null;
  assignment_marks?: number | string | null;
  attendance?: number | string | null;
  end_sem?: number | string | null;
};

type SubjectStudentsResponse = {
  subject_id: number;
  branch_id: number;
  semester: number;
  students: Student[];
};

const FacultyOtherMarks = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [marksByStudent, setMarksByStudent] = useState<Record<number, OtherMarksRow>>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!subjectId) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Unable to load data.");
      return;
    }

    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError("");
      setSuccess("");

      try {
        // Fetch students
        const studentsResponse = await fetch(`http://localhost:5000/api/faculty/subject-students/${subjectId}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        if (!studentsResponse.ok) {
          const data = await studentsResponse.json().catch(() => null);
          setError(data?.message || "Failed to load students.");
          return;
        }

        const studentsData = (await studentsResponse.json()) as SubjectStudentsResponse;
        setStudents(studentsData.students);

        // Fetch existing marks for all students using Promise.all
        const marksFetchPromises = studentsData.students.map((student) =>
          fetch(`http://localhost:5000/api/marks/${student.student_id}/${subjectId}`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          })
            .then((res) => {
              if (!res.ok) return {} as ExistingMarks;
              return res.json() as Promise<ExistingMarks>;
            })
            .catch(() => ({} as ExistingMarks))
        );

        const marksResults = await Promise.all(marksFetchPromises);

        // Build marksByStudent state from fetched marks
        const newMarksState: Record<number, OtherMarksRow> = {};
        studentsData.students.forEach((student, index) => {
          const existingMarks: ExistingMarks = marksResults[index] || {};
          newMarksState[student.student_id] = {
            quiz:
              existingMarks.quiz !== null && existingMarks.quiz !== undefined
                ? Number(existingMarks.quiz)
                : 0,
            assignment_marks:
              existingMarks.assignment_marks !== null &&
              existingMarks.assignment_marks !== undefined
                ? Number(existingMarks.assignment_marks)
                : 0,
            attendance:
              existingMarks.attendance !== null &&
              existingMarks.attendance !== undefined
                ? Number(existingMarks.attendance)
                : 0,
            end_sem:
              existingMarks.end_sem !== null &&
              existingMarks.end_sem !== undefined
                ? Number(existingMarks.end_sem)
                : 0,
          };
        });

        setMarksByStudent(newMarksState);
      } catch (fetchError) {
        if ((fetchError as { name?: string })?.name === "AbortError") {
          return;
        }
        setError("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [subjectId]);

  const generateMarkOptions = (maxMarks: number) => {
    const options = [];
    for (let i = 0; i <= maxMarks; i += 1) {
      options.push(i);
    }
    return options;
  };

  const handleMarkChange = (studentId: number, field: keyof OtherMarksRow, value: string) => {
    // Allow empty value for clearing
    if (value === "") {
      setMarksByStudent((prev) => ({
        ...prev,
        [studentId]: {
          ...prev[studentId],
          [field]: 0,
        },
      }));
      setSuccess("");
      return;
    }

    const numValue = parseFloat(value);
    if (isNaN(numValue)) return;
    if (numValue < 0) return;

    // Enforce max limits based on field
    if (field === "end_sem" && numValue > 60) return;

    setMarksByStudent((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: numValue,
      },
    }));

    // Clear success message when editing
    setSuccess("");
  };

  const handleSaveAll = async () => {
    if (!subjectId) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Unable to save marks.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      // Create PUT promises for all students
      const savingPromises = students.map((student) => {
        const studentMarks = marksByStudent[student.student_id];
        return fetch("http://localhost:5000/api/marks/other", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            student_id: student.student_id,
            subject_id: parseInt(subjectId),
            quiz: studentMarks.quiz,
            assignment_marks: studentMarks.assignment_marks,
            attendance: studentMarks.attendance,
            end_sem: studentMarks.end_sem,
          }),
        });
      });

      const results = await Promise.all(savingPromises);

      // Check if all requests succeeded
      const allSucceeded = results.every((res) => res.ok);

      if (!allSucceeded) {
        const failedRes = results.find((res) => !res.ok);
        if (failedRes) {
          const data = await failedRes.json().catch(() => null);
          setError(data?.message || "Failed to save some marks.");
          return;
        }
      }

      setSuccess("All marks saved successfully!");
    } catch (fetchError) {
      setError("Failed to save marks.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="text-sm text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <style>{`
        input[type="number"]::-webkit-outer-spin-button,
        input[type="number"]::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type="number"] {
          -moz-appearance: textfield;
        }
      `}</style>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Other Marks Entry</h1>
          <p className="text-sm text-muted-foreground mt-1">Quiz, assignment, attendance and end-sem marks</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleSaveAll} disabled={saving}>
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Saving All..." : "Save All"}
          </Button>
          <Button variant="outline" onClick={() => navigate(`/faculty/subjects/${subjectId}`)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Students
          </Button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <Card className="p-4 border-destructive/50 bg-destructive/5">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <p className="text-sm text-destructive">{error}</p>
          </div>
        </Card>
      )}

      {/* Success Message */}
      {success && (
        <Card className="p-4 border-green-600/50 bg-green-600/5">
          <p className="text-sm text-green-700">{success}</p>
        </Card>
      )}

      {/* Content */}
      <Card className="p-6 border-border/60">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border/60">
                <TableHead>Reg No</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Section</TableHead>
                <TableHead className="text-center">Quiz</TableHead>
                <TableHead className="text-center">Assignment</TableHead>
                <TableHead className="text-center">Attendance</TableHead>
                <TableHead className="text-center">End Sem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.student_id} className="border-border/60">
                  <TableCell className="font-mono text-xs">{student.reg_no}</TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.section}</TableCell>
                  <TableCell className="text-center">
                    <Select
                      value={
                        marksByStudent[student.student_id]?.quiz !== undefined
                          ? String(marksByStudent[student.student_id]?.quiz)
                          : ""
                      }
                      onValueChange={(value) => handleMarkChange(student.student_id, "quiz", value)}
                      disabled={saving}
                    >
                      <SelectTrigger className="w-20">
                        <SelectValue placeholder="—" />
                      </SelectTrigger>
                      <SelectContent>
                        {generateMarkOptions(5).map((mark) => (
                          <SelectItem key={mark} value={String(mark)}>
                            {mark}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-center">
                    <Select
                      value={
                        marksByStudent[student.student_id]?.assignment_marks !== undefined
                          ? String(marksByStudent[student.student_id]?.assignment_marks)
                          : ""
                      }
                      onValueChange={(value) => handleMarkChange(student.student_id, "assignment_marks", value)}
                      disabled={saving}
                    >
                      <SelectTrigger className="w-20">
                        <SelectValue placeholder="—" />
                      </SelectTrigger>
                      <SelectContent>
                        {generateMarkOptions(10).map((mark) => (
                          <SelectItem key={mark} value={String(mark)}>
                            {mark}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-center">
                    <Select
                      value={
                        marksByStudent[student.student_id]?.attendance !== undefined
                          ? String(marksByStudent[student.student_id]?.attendance)
                          : ""
                      }
                      onValueChange={(value) => handleMarkChange(student.student_id, "attendance", value)}
                      disabled={saving}
                    >
                      <SelectTrigger className="w-20">
                        <SelectValue placeholder="—" />
                      </SelectTrigger>
                      <SelectContent>
                        {generateMarkOptions(5).map((mark) => (
                          <SelectItem key={mark} value={String(mark)}>
                            {mark}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-center">
                    <Input
                      type="number"
                      min="0"
                      max="60"
                      value={marksByStudent[student.student_id]?.end_sem === 0 ? "" : marksByStudent[student.student_id]?.end_sem ?? ""}
                      onChange={(e) => handleMarkChange(student.student_id, "end_sem", e.target.value)}
                      className="w-20 text-center"
                      placeholder="0"
                      disabled={saving}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {students.length === 0 && (
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground">No students found for this subject.</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default FacultyOtherMarks;
