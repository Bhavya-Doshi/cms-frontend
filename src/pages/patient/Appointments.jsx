import { useEffect, useState } from "react";
import { patientService } from "../../services/patientServices";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Calendar } from "lucide-react";

const statusVariants = {
  waiting: "waiting",
  in_progress: "inProgress",
  done: "done",
  skipped: "skipped",
};

const statusLabels = {
  waiting: "Upcoming",
  in_progress: "In Progress",
  done: "Completed",
  skipped: "Missed",
};

export function PatientAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔥 Fetch appointments
  const fetchAppointments = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await patientService.getMyAppointments();
      setAppointments(data.data || data);
    } catch (err) {
      console.error(err);
      setError("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          My Appointments
        </h1>
        <p className="text-muted-foreground">
          View your appointment history and upcoming visits
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Appointment History</CardTitle>
              <CardDescription>
                All your appointments
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : appointments.length === 0 ? (
            <div className="flex flex-col items-center py-10">
              <Calendar className="h-10 w-10 text-muted-foreground/50" />
              <p className="mt-4 text-muted-foreground">
                No appointments found
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Token</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {appointments.map((a) => (
                  <TableRow key={a.id || a.appointmentId}>
                    
                    {/* Date */}
                    <TableCell className="font-medium">
                      {new Date(a.date).toLocaleDateString()}
                    </TableCell>

                    {/* Time */}
                    <TableCell className="text-muted-foreground">
                      {a.time}
                    </TableCell>

                    {/* Token */}
                    <TableCell>
                      <span className="font-mono text-primary">
                        {a.tokenNumber}
                      </span>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge variant={statusVariants[a.status]}>
                        {statusLabels[a.status]}
                      </Badge>
                    </TableCell>

                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}