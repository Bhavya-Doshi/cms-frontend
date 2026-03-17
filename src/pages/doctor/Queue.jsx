import { useEffect, useState } from "react";
import { doctorService } from "../../services/doctorServices";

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

import { ListOrdered } from "lucide-react";

const statusVariants = {
  waiting: "waiting",
  in_progress: "inProgress",
  done: "done",
  skipped: "skipped",
};

const statusLabels = {
  waiting: "Waiting",
  in_progress: "In Progress",
  done: "Done",
  skipped: "Skipped",
};

export function DoctorQueue() {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Patient Queue
        </h1>
        <p className="text-muted-foreground">
          View all patients in today's queue
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <ListOrdered className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Today's Queue</CardTitle>
              <CardDescription>
                {queue.length} patients scheduled for today
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Token</TableHead>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {queue.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center">
                      No patients in queue
                    </TableCell>
                  </TableRow>
                ) : (
                  queue.map((q) => (
                    <TableRow key={q.appointmentId}>
                      <TableCell>
                        <span className="font-mono font-medium text-primary">
                          {q.tokenNumber}
                        </span>
                      </TableCell>

                      <TableCell className="font-medium">
                        {q.patientName}
                      </TableCell>

                      <TableCell className="text-muted-foreground">
                        {q.time}
                      </TableCell>

                      <TableCell>
                        <Badge variant={statusVariants[q.status]}>
                          {statusLabels[q.status]}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}