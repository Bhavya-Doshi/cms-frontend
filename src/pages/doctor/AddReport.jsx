import { useEffect, useState } from "react";
import { doctorService } from "../../services/doctorServices";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { FileText, CheckCircle2 } from "lucide-react";

export function DoctorAddReport() {
  const [formData, setFormData] = useState({
    appointmentId: "",
    diagnosis: "",
    tests: "",
    remarks: "",
  });

  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  // 🔥 Fetch queue
  const fetchQueue = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await doctorService.getQueue();
      setQueue(data.data || data);
    } catch (err) {
      console.error(err);
      setError("Failed to load queue");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // 🔥 Submit report
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        diagnosis: formData.diagnosis,
        tests: formData.tests,
        remarks: formData.remarks,
      };

      await doctorService.addReport(formData.appointmentId, payload);

      setSuccess(true);
      setFormData({
        appointmentId: "",
        diagnosis: "",
        tests: "",
        remarks: "",
      });

      setTimeout(() => setSuccess(false), 3000);

    } catch (err) {
      console.error(err);
      setError("Failed to save report");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Add Medical Report</h1>
        <p className="text-muted-foreground">
          Create a new medical report for a patient
        </p>
      </div>

      {/* Success */}
      {success && (
        <div className="flex items-center gap-2 rounded-lg bg-primary/10 p-4 text-primary">
          <CheckCircle2 className="h-5 w-5" />
          <span className="font-medium">Medical report added successfully!</span>
        </div>
      )}

      {/* Error */}
      {error && <p className="text-red-600">{error}</p>}

      <Card className="max-w-2xl">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Report Details</CardTitle>
              <CardDescription>
                Enter the medical report information
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Patient Select */}
            <div className="space-y-2">
              <Label>Select Patient</Label>

              {loading ? (
                <p>Loading queue...</p>
              ) : (
                <Select
                  value={formData.appointmentId}
                  onValueChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      appointmentId: value,
                    }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select patient from queue" />
                  </SelectTrigger>

                  <SelectContent>
                    {queue.map((q) => (
                      <SelectItem
                        key={q.appointmentId}
                        value={q.appointmentId.toString()}
                      >
                        {q.tokenNumber} - {q.patientName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* Diagnosis */}
            <div className="space-y-2">
              <Label>Diagnosis</Label>
              <Textarea
                value={formData.diagnosis}
                onChange={(e) =>
                  handleChange("diagnosis", e.target.value)
                }
                required
              />
            </div>

            {/* Tests */}
            <div className="space-y-2">
              <Label>Tests Conducted</Label>
              <Textarea
                value={formData.tests}
                onChange={(e) =>
                  handleChange("tests", e.target.value)
                }
              />
            </div>

            {/* Remarks */}
            <div className="space-y-2">
              <Label>Remarks</Label>
              <Textarea
                value={formData.remarks}
                onChange={(e) =>
                  handleChange("remarks", e.target.value)
                }
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Saving..." : "Save Report"}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  setFormData({
                    appointmentId: "",
                    diagnosis: "",
                    tests: "",
                    remarks: "",
                  })
                }
              >
                Reset
              </Button>
            </div>

          </form>
        </CardContent>
      </Card>
    </div>
  );
}