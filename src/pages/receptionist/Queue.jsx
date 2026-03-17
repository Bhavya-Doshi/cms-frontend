import { useEffect, useState } from "react";
import { receptionistService } from "../../services/receptionistServices";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

import { ListOrdered, CalendarIcon, Play, CheckCircle2, SkipForward } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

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

export function ReceptionistQueue() {
  const [date, setDate] = useState(new Date());
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const formattedDate = format(date, "yyyy-MM-dd");

  // 🔥 Fetch queue
  const fetchQueue = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await receptionistService.getQueueByDate(formattedDate);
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
  }, [formattedDate]);

  // 🔥 Update status (REAL API)
  const updateStatus = async (id, newStatus) => {
    try {
      await receptionistService.updateQueueStatus(id, {
        status: newStatus,
      });

      fetchQueue(); // refresh after update
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Queue Management
        </h1>
        <p className="text-muted-foreground">
          Manage patient queue and update status
        </p>
      </div>

      {/* Date Picker */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-[280px] justify-start text-left",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {format(date, "PPP")}
                </Button>
              </PopoverTrigger>

              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => d && setDate(d)}
                />
              </PopoverContent>
            </Popover>

            <span className="text-sm text-muted-foreground">
              {queue.length} patients for selected date
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Patient Queue</CardTitle>
          <CardDescription>
            Update patient status
          </CardDescription>
        </CardHeader>

        <CardContent>
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : queue.length === 0 ? (
            <p>No patients for this date</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Token</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {queue.map((q) => (
                  <TableRow key={q.id || q.appointmentId}>
                    <TableCell>{q.tokenNumber}</TableCell>
                    <TableCell>{q.patientName}</TableCell>
                    <TableCell>{q.time}</TableCell>

                    <TableCell>
                      <Badge variant={statusVariants[q.status]}>
                        {statusLabels[q.status]}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">

                        {/* waiting */}
                        {q.status === "waiting" && (
                          <>
                            <Button
                              size="sm"
                              onClick={() =>
                                updateStatus(q.id, "in_progress")
                              }
                            >
                              <Play className="h-3 w-3 mr-1" />
                              Start
                            </Button>

                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                updateStatus(q.id, "skipped")
                              }
                            >
                              <SkipForward className="h-3 w-3 mr-1" />
                              Skip
                            </Button>
                          </>
                        )}

                        {/* in_progress */}
                        {q.status === "in_progress" && (
                          <Button
                            size="sm"
                            onClick={() =>
                              updateStatus(q.id, "done")
                            }
                          >
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Done
                          </Button>
                        )}

                        {/* done/skipped */}
                        {(q.status === "done" || q.status === "skipped") && (
                          <span className="text-sm text-muted-foreground">
                            Completed
                          </span>
                        )}
                      </div>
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