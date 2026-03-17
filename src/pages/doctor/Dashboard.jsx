import { useEffect, useState } from "react";
import { doctorService } from "../../services/doctorServices";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Clock, CheckCircle2, ListOrdered } from "lucide-react";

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

export function DoctorDashboard() {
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

  // 🔥 Calculate stats
  const waitingCount = queue.filter((q) => q.status === "waiting").length;
  const inProgressCount = queue.filter((q) => q.status === "in_progress").length;
  const completedCount = queue.filter((q) => q.status === "done").length;

  const statCards = [
    {
      title: "Waiting Patients",
      value: waitingCount,
      icon: Clock,
      description: "In queue",
      color: "text-status-waiting",
      bgColor: "bg-status-waiting/10",
    },
    {
      title: "In Progress",
      value: inProgressCount,
      icon: Users,
      description: "Being attended",
      color: "text-status-in-progress",
      bgColor: "bg-status-in-progress/10",
    },
    {
      title: "Completed Today",
      value: completedCount,
      icon: CheckCircle2,
      description: "Consultations done",
      color: "text-status-done",
      bgColor: "bg-status-done/10",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Doctor Dashboard
        </h1>
        <p className="text-muted-foreground">
          Overview of today's patient queue
        </p>
      </div>

      {/* Loading / Error */}
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex justify-between pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>

            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Queue Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ListOrdered className="h-5 w-5 text-primary" />
            Today's Queue
          </CardTitle>
          <CardDescription>
            Current patients waiting for consultation
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            {queue.length === 0 ? (
              <p>No patients in queue</p>
            ) : (
              queue.slice(0, 4).map((q) => (
                <div
                  key={q.appointmentId}
                  className="flex justify-between p-4 border rounded"
                >
                  <div className="flex gap-4">
                    <div className="h-10 w-10 flex items-center justify-center bg-primary/10 rounded-full font-bold">
                      {q.tokenNumber}
                    </div>

                    <div>
                      <p className="font-medium">{q.patientName}</p>
                      <p className="text-sm text-muted-foreground">
                        {q.time}
                      </p>
                    </div>
                  </div>

                  <Badge variant={statusVariants[q.status]}>
                    {statusLabels[q.status]}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}