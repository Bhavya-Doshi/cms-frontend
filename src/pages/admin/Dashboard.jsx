import { useEffect, useState } from "react";
import { adminService } from "../../services/adminServices";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCog, Stethoscope, Building2, Hash } from "lucide-react";

export function AdminDashboard() {
  const [clinicInfo, setClinicInfo] = useState({});
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    totalReceptionists: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔥 Fetch data
  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);

    try {
      // 1. Clinic Info
      const clinicRes = await adminService.getClinicInfo();
      setClinicInfo(clinicRes.data || clinicRes);

      // 2. Users → calculate stats
      const usersRes = await adminService.getUsers();
      const users = usersRes.data || usersRes;

      const doctors = users.filter((u) => u.role === "doctor").length;
      const patients = users.filter((u) => u.role === "patient").length;
      const receptionists = users.filter((u) => u.role === "receptionist").length;

      setStats({
        totalDoctors: doctors,
        totalPatients: patients,
        totalReceptionists: receptionists,
      });

    } catch (err) {
      console.error(err);
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const statCards = [
    {
      title: "Total Doctors",
      value: stats.totalDoctors,
      icon: Stethoscope,
      description: "Active medical staff",
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
    {
      title: "Total Patients",
      value: stats.totalPatients,
      icon: Users,
      description: "Registered patients",
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      title: "Total Receptionists",
      value: stats.totalReceptionists,
      icon: UserCog,
      description: "Front desk staff",
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your clinic management system
        </p>
      </div>

      {/* Loading / Error */}
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row justify-between pb-2">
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

      {/* Clinic Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Clinic Information
          </CardTitle>
          <CardDescription>Details about your clinic</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-4 border rounded">
                <p className="text-xs text-muted-foreground">Clinic Name</p>
                <p className="font-medium">{clinicInfo.name}</p>
              </div>

              <div className="p-4 border rounded">
                <p className="text-xs text-muted-foreground">Clinic Code</p>
                <p className="font-medium">{clinicInfo.code}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 border rounded">
                <p className="text-xs text-muted-foreground">Address</p>
                <p className="font-medium">
                  {clinicInfo.address || "N/A"}
                </p>
              </div>

              <div className="p-4 border rounded">
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="font-medium">
                  {clinicInfo.phone || "N/A"}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}