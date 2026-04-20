import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Save } from "lucide-react";

type Question = {
  question_no: string;
  co_code: string;
  max_marks: number;
};

type TemplateResponse = {
  subject_id: number;
  questions: Question[];
};

const coOptions = ["CO1", "CO2", "CO3", "CO4", "CO5"];

const FacultyQuestionTemplate = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [templateValues, setTemplateValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Initialize fixed questions
  useEffect(() => {
    const fixedQuestions: Question[] = [];
    for (let i = 1; i <= 5; i++) {
      fixedQuestions.push({ question_no: `1${String.fromCharCode(97 + i - 1)}`, co_code: "", max_marks: 1 });
    }
    for (let i = 1; i <= 6; i++) {
      fixedQuestions.push({ question_no: `2${String.fromCharCode(97 + i - 1)}`, co_code: "", max_marks: 2.5 });
    }
    setQuestions(fixedQuestions);
  }, []);

  // Fetch existing template
  useEffect(() => {
    if (!subjectId) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Unable to load template.");
      return;
    }

    const controller = new AbortController();

    const fetchTemplate = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`http://localhost:5000/api/question-template/${subjectId}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          if (response.status !== 404) {
            const data = await response.json().catch(() => null);
            setError(data?.message || "Failed to load template.");
          }
          return;
        }

        const data = (await response.json()) as Question[];
        const mapped: Record<string, string> = {};
        data.forEach((item) => {
          mapped[item.question_no] = item.co_code;
        });
        setTemplateValues(mapped);
      } catch (fetchError) {
        if ((fetchError as { name?: string })?.name === "AbortError") {
          return;
        }
        setError("Failed to load template.");
      } finally {
        setLoading(false);
      }
    };

    fetchTemplate();

    return () => controller.abort();
  }, [subjectId]);

  const handleCoChange = (question_no: string, co_code: string) => {
    setTemplateValues((prev) => ({ ...prev, [question_no]: co_code }));
  };

  const handleSave = async () => {
    if (!subjectId) return;

    const incomplete = questions.some((q) => !templateValues[q.question_no]);
    if (incomplete) {
      setError("Please assign a CO to all questions before saving.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Unable to save template.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost:5000/api/question-template", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subject_id: parseInt(subjectId),
          questions: Object.entries(templateValues).map(([question_no, co_code]) => ({ question_no, co_code })),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.message || "Failed to save template.");
        return;
      }

      setSuccess("Template saved successfully!");
    } catch (fetchError) {
      setError("Failed to save template.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Question Template Setup</h1>
          <p className="text-sm text-muted-foreground mt-1">CO mapping for mid-sem questions</p>
        </div>
        <Button variant="outline" onClick={() => navigate(`/faculty/subjects/${subjectId}`)}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Students
        </Button>
      </div>

      {/* Content */}
      <Card className="p-6 border-border/60">
        {loading ? (
          <div className="text-sm text-muted-foreground">Loading template...</div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow className="border-border/60">
                  <TableHead>Question No</TableHead>
                  <TableHead>Max Marks</TableHead>
                  <TableHead>CO Mapping</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {questions.map((q) => (
                  <TableRow key={q.question_no} className="border-border/60">
                    <TableCell className="font-mono text-xs">{q.question_no}</TableCell>
                    <TableCell className="text-sm">{q.max_marks}</TableCell>
                    <TableCell>
                      <Select value={templateValues[q.question_no] || ""} onValueChange={(value) => handleCoChange(q.question_no, value)}>
                        <SelectTrigger className="w-32">
                          <SelectValue placeholder="Select CO" />
                        </SelectTrigger>
                        <SelectContent>
                          {coOptions.map((co) => (
                            <SelectItem key={co} value={co}>
                              {co}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="mt-6 flex items-center gap-4">
              <Button onClick={handleSave} disabled={saving}>
                <Save className="h-4 w-4 mr-2" />
                {saving ? "Saving..." : "Save Template"}
              </Button>
              {error && <div className="text-sm text-destructive">{error}</div>}
              {success && <div className="text-sm text-success">{success}</div>}
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

export default FacultyQuestionTemplate;