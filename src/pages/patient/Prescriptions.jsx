import { useEffect, useState } from "react";
import { patientService } from "../../services/patientServices";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardList, User, Calendar, PillBottle, FileText } from "lucide-react";

export function PatientPrescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔥 Fetch prescriptions
  const fetchPrescriptions = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await patientService.getMyPrescriptions();
      setPrescriptions(data.data || data);
    } catch (err) {
      console.error(err);
      setError("Failed to load prescriptions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          My Prescriptions
        </h1>
        <p className="text-muted-foreground">
          View your prescriptions and medication details
        </p>
      </div>

      {/* Loading / Error */}
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {/* Empty */}
      {!loading && prescriptions.length === 0 && (
        <Card>
          <CardContent className="pt-6 text-center">
            <ClipboardList className="h-10 w-10 mx-auto text-muted-foreground/50" />
            <p className="mt-4 text-muted-foreground">
              No prescriptions found
            </p>
          </CardContent>
        </Card>
      )}

      {/* List */}
      <div className="grid gap-4">
        {prescriptions.map((p) => (
          <Card key={p.id || p.prescriptionId}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <ClipboardList className="h-5 w-5 text-primary" />

                <div>
                  <CardTitle className="text-base">
                    Prescription
                  </CardTitle>

                  <CardDescription className="flex gap-4 mt-1">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {p.doctorName || "Doctor"}
                    </span>

                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(p.date).toLocaleDateString()}
                    </span>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">

              {/* Medicines */}
              <div className="p-4 border rounded">
                <div className="flex items-center gap-2 text-sm font-medium mb-2">
                  <PillBottle className="h-4 w-4 text-primary" />
                  Medicines
                </div>

                <p className="text-sm whitespace-pre-line">
                  {p.medicines}
                </p>
              </div>

              {/* Notes */}
              {p.notes && (
                <div className="p-4 border rounded">
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <FileText className="h-4 w-4 text-primary" />
                    Notes
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {p.notes}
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