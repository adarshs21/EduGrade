import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Save, AlertTriangle } from "lucide-react";

type Student = {
  student_id: number;
  reg_no: string;
  name: string;
  section: string;
  branch_id: number;
  semester: number;
};

type TemplateQuestion = {
  question_no: string;
  co_code: string;
  max_marks: number;
};

type QuestionMarks = {
  question_no: string;
  co_code: string;
  max_marks: number;
  obtained_marks: number;
};

type SubjectStudentsResponse = {
  subject_id: number;
  branch_id: number;
  semester: number;
  students: Student[];
};

const FacultyMidSemMarks = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [template, setTemplate] = useState<TemplateQuestion[]>([]);
  const [marksByStudent, setMarksByStudent] = useState<Record<number, Record<string, number>>>({});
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

        // Fetch template
        const templateResponse = await fetch(`http://localhost:5000/api/question-template/${subjectId}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        if (!templateResponse.ok) {
          if (templateResponse.status !== 404) {
            const data = await templateResponse.json().catch(() => null);
            setError(data?.message || "Failed to load template.");
          }
          return;
        }

        const templateData = (await templateResponse.json()) as TemplateQuestion[];
        setTemplate(templateData);

        // Fetch existing marks for all students using Promise.all
        const marksFetchPromises = studentsData.students.map((student) =>
          fetch(`http://localhost:5000/api/question-marks/${student.student_id}/${subjectId}`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          })
            .then((res) => {
              if (!res.ok) return [];
              return res.json() as Promise<QuestionMarks[]>;
            })
            .catch(() => [] as QuestionMarks[])
        );

        const marksResults = await Promise.all(marksFetchPromises);

        // Build marksByStudent state from fetched marks
        const newMarksState: Record<number, Record<string, number>> = {};
        studentsData.students.forEach((student, index) => {
          newMarksState[student.student_id] = {};
          const studentMarks = marksResults[index] || [];
          studentMarks.forEach(({ question_no, obtained_marks }) => {
            // Ensure obtained_marks is a number, not a string
            newMarksState[student.student_id][question_no] = parseFloat(obtained_marks as any) || 0;
          });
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

  const handleMarkChange = (studentId: number, questionNo: string, value: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return;

    setMarksByStudent((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [questionNo]: numValue,
      },
    }));
  };

  const generateMarkOptions = (maxMarks: number) => {
    const options = [];
    for (let i = 0; i <= maxMarks; i += 0.5) {
      options.push(i);
    }
    return options;
  };

  const calculateTotal = (studentId: number) => {
    const studentMarks = marksByStudent[studentId] || {};
    return Object.values(studentMarks).reduce((sum, mark) => sum + mark, 0);
  };

  const handleSave = async () => {
    if (!subjectId) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Unable to save marks.");
      return;
    }

    const payloadStudents = students
      .map((student) => {
        const studentMarks = marksByStudent[student.student_id] || {};
        const questions = Object.entries(studentMarks)
          .filter(([, marks]) => marks > 0)
          .map(([question_no, obtained_marks]) => ({ question_no, obtained_marks }));

        if (questions.length === 0) return null;

        return {
          student_id: student.student_id,
          questions,
        };
      })
      .filter(Boolean);

    if (payloadStudents.length === 0) {
      setError("No marks entered to save.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost:5000/api/question-marks/bulk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subject_id: parseInt(subjectId),
          students: payloadStudents,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.message || "Failed to save marks.");
        return;
      }

      setSuccess("Marks saved successfully!");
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

  if (template.length === 0) {
    return (
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight">Mid-Sem Marks Entry</h1>
            <p className="text-sm text-muted-foreground mt-1">Question-wise marks for the selected subject</p>
          </div>
          <Button variant="outline" onClick={() => navigate(`/faculty/subjects/${subjectId}`)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Students
          </Button>
        </div>

        {/* Warning */}
        <Card className="p-6 border-border/60">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-warning" />
            <div>
              <h3 className="font-semibold">Question Template Required</h3>
              <p className="text-sm text-muted-foreground">Please set up the question template first before entering marks.</p>
            </div>
          </div>
          <div className="mt-4">
            <Button onClick={() => navigate(`/faculty/subjects/${subjectId}/template`)}>
              Setup Question Template
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Mid-Sem Marks Entry</h1>
          <p className="text-sm text-muted-foreground mt-1">Question-wise marks for the selected subject</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleSave} disabled={saving}>
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Saving..." : "Save All"}
          </Button>
          <Button variant="outline" onClick={() => navigate(`/faculty/subjects/${subjectId}`)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Students
          </Button>
        </div>
      </div>

      {/* Content */}
      <Card className="p-6 border-border/60">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border/60">
                <TableHead>Reg No</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Section</TableHead>
                {template.map((q) => (
                  <TableHead key={q.question_no} className="text-center">
                    {q.question_no}
                  </TableHead>
                ))}
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.student_id} className="border-border/60">
                  <TableCell className="font-mono text-xs">{student.reg_no}</TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.section}</TableCell>
                  {template.map((q) => (
                    <TableCell key={q.question_no} className="text-center">
                      <Select
                        value={
                          marksByStudent[student.student_id]?.[q.question_no] !== undefined
                            ? String(marksByStudent[student.student_id]?.[q.question_no])
                            : ""
                        }
                        onValueChange={(value) => handleMarkChange(student.student_id, q.question_no, value)}
                      >
                        <SelectTrigger className="w-16">
                          <SelectValue placeholder="—" />
                        </SelectTrigger>
                        <SelectContent>
                          {generateMarkOptions(q.max_marks).map((mark) => (
                            <SelectItem key={mark} value={String(mark)}>
                              {mark}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                  ))}
                  <TableCell className="text-right tabular-nums font-medium">
                    {calculateTotal(student.student_id).toFixed(1)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-6 flex items-center gap-4">
          {error && <div className="text-sm text-destructive">{error}</div>}
          {success && <div className="text-sm text-success">{success}</div>}
        </div>
      </Card>
    </div>
  );
};

export default FacultyMidSemMarks;