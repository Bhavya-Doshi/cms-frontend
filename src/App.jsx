import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/hooks/useAuth'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import Login  from '@/pages/Login'

// Admin Pages
import { AdminDashboard } from '@/pages/admin/Dashboard'
import { AdminUsers } from '@/pages/admin/Users'
import { AdminCreateUser } from '@/pages/admin/CreateUser'

// Doctor Pages
import { DoctorDashboard } from '@/pages/doctor/Dashboard'
import { DoctorQueue } from '@/pages/doctor/Queue'
import { DoctorAddPrescription } from '@/pages/doctor/AddPrescription'
import { DoctorAddReport } from '@/pages/doctor/AddReport'

// Receptionist Pages
import { ReceptionistDashboard } from '@/pages/receptionist/Dashboard'
import { ReceptionistQueue } from '@/pages/receptionist/Queue'

// Patient Pages
import { PatientDashboard } from '@/pages/patient/Dashboard'
import { PatientBookAppointment } from '@/pages/patient/BookAppointment'
import { PatientAppointments } from '@/pages/patient/Appointments'
import { PatientPrescriptions } from '@/pages/patient/Prescriptions'
import { PatientReports } from '@/pages/patient/Reports'

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<DashboardLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="create-user" element={<AdminCreateUser />} />
        </Route>

        {/* Doctor Routes */}
        <Route path="/doctor" element={<DashboardLayout />}>
          <Route index element={<DoctorDashboard />} />
          <Route path="queue" element={<DoctorQueue />} />
          <Route path="prescription" element={<DoctorAddPrescription />} />
          <Route path="report" element={<DoctorAddReport />} />
        </Route>

        {/* Receptionist Routes */}
        <Route path="/receptionist" element={<DashboardLayout />}>
          <Route index element={<ReceptionistDashboard />} />
          <Route path="queue" element={<ReceptionistQueue />} />
        </Route>

        {/* Patient Routes */}
        <Route path="/patient" element={<DashboardLayout />}>
          <Route index element={<PatientDashboard />} />
          <Route path="book" element={<PatientBookAppointment />} />
          <Route path="appointments" element={<PatientAppointments />} />
          <Route path="prescriptions" element={<PatientPrescriptions />} />
          <Route path="reports" element={<PatientReports />} />
        </Route>

        {/* Catch all - redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
