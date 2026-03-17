import { useEffect, useState } from "react";
import { patientService } from "../../services/patientServices";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, User, Calendar, Stethoscope, TestTube, MessageSquare } from "lucide-react";

export function PatientReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔥 Fetch reports
  const fetchReports = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await patientService.getMyReports();
      setReports(data.data || data);
    } catch (err) {
      console.error(err);
      setError("Failed to load reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          My Medical Reports
        </h1>
        <p className="text-muted-foreground">
          View your diagnoses and medical reports
        </p>
      </div>

      {/* Loading / Error */}
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {/* Empty */}
      {!loading && reports.length === 0 && (
        <Card>
          <CardContent className="pt-6 text-center">
            <FileText className="h-10 w-10 mx-auto text-muted-foreground/50" />
            <p className="mt-4 text-muted-foreground">
              No medical reports found
            </p>
          </CardContent>
        </Card>
      )}

      {/* Reports List */}
      <div className="grid gap-4">
        {reports.map((r) => (
          <Card key={r.id || r.reportId}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-primary" />

                <div>
                  <CardTitle className="text-base">
                    Medical Report
                  </CardTitle>

                  <CardDescription className="flex gap-4 mt-1">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {r.doctorName || "Doctor"}
                    </span>

                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(r.date).toLocaleDateString()}
                    </span>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">

              {/* Diagnosis */}
              <div className="p-4 border rounded">
                <div className="flex items-center gap-2 text-sm font-medium mb-2">
                  <Stethoscope className="h-4 w-4 text-primary" />
                  Diagnosis
                </div>
                <p className="text-sm font-medium">
                  {r.diagnosis}
                </p>
              </div>

              {/* Tests */}
              {r.tests && (
                <div className="p-4 border rounded">
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <TestTube className="h-4 w-4 text-primary" />
                    Tests Conducted
                  </div>
                  <p className="text-sm">
                    {r.tests}
                  </p>
                </div>
              )}

              {/* Remarks */}
              {r.remarks && (
                <div className="p-4 border rounded">
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <MessageSquare className="h-4 w-4 text-primary" />
                    Doctor's Remarks
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {r.remarks}
                  </p>
                </div>
              )}

            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}