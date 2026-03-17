import { useEffect, useState } from "react";
import { patientService } from "../../services/patientServices";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { Calendar, ClipboardList, FileText, Clock } from "lucide-react";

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

export function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [reports, setReports] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔥 Fetch ALL data
  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [aRes, pRes, rRes] = await Promise.all([
        patientService.getMyAppointments(),
        patientService.getMyPrescriptions(),
        patientService.getMyReports(),
      ]);

      setAppointments(aRes.data || aRes);
      setPrescriptions(pRes.data || pRes);
      setReports(rRes.data || rRes);

    } catch (err) {
      console.error(err);
      setError("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔥 Derived data
  const upcomingAppointments = appointments.filter(
    (a) => a.status === "waiting"
  );

  const statCards = [
    {
      title: "Upcoming Appointments",
      value: upcomingAppointments.length,
      icon: Calendar,
      description: "Scheduled visits",
    },
    {
      title: "Prescriptions",
      value: prescriptions.length,
      icon: ClipboardList,
      description: "Available prescriptions",
    },
    {
      title: "Medical Reports",
      value: reports.length,
      icon: FileText,
      description: "Available reports",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Patient Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your health records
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
              <stat.icon className="h-4 w-4" />
            </CardHeader>

            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upcoming Appointments */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Appointments</CardTitle>
          <CardDescription>
            Your scheduled visits
          </CardDescription>
        </CardHeader>

        <CardContent>
          {upcomingAppointments.length === 0 ? (
            <p>No upcoming appointments</p>
          ) : (
            upcomingAppointments.map((a) => (
              <div
                key={a.id || a.appointmentId}
                className="flex justify-between p-4 border rounded mb-2"
              >
                <div>
                  <p className="font-medium">
                    {new Date(a.date).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {a.time} | Token: {a.tokenNumber}
                  </p>
                </div>

                <Badge variant={statusVariants[a.status]}>
                  {statusLabels[a.status]}
                </Badge>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Latest Data */}
      <div className="grid gap-4 md:grid-cols-2">

        {/* Prescription */}
        <Card>
          <CardHeader>
            <CardTitle>Latest Prescription</CardTitle>
          </CardHeader>

          <CardContent>
            {prescriptions[0] ? (
              <>
                <p className="text-sm text-muted-foreground">
                  {new Date(prescriptions[0].date).toLocaleDateString()}
                </p>
                <p className="text-sm font-medium">
                  {prescriptions[0].medicines?.split("\n")[0]}
                </p>
              </>
            ) : (
              <p>No prescriptions</p>
            )}
          </CardContent>
        </Card>

        {/* Report */}
        <Card>
          <CardHeader>
            <CardTitle>Latest Report</CardTitle>
          </CardHeader>

          <CardContent>
            {reports[0] ? (
              <>
                <p className="text-sm text-muted-foreground">
                  {new Date(reports[0].date).toLocaleDateString()}
                </p>
                <p className="text-sm font-medium">
                  {reports[0].diagnosis}
                </p>
              </>
            ) : (
              <p>No reports</p>
            )}
          </CardContent>
        </Card>

      </div>
    </div>
  );
}