import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'
import {
  LayoutDashboard,
  Users,
  UserPlus,
  ListOrdered,
  PillBottle,
  FileText,
  CalendarPlus,
  Calendar,
  ClipboardList,
  Activity,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const menuItems = {
  admin: [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Users', path: '/admin/users', icon: Users },
    { label: 'Create User', path: '/admin/create-user', icon: UserPlus },
  ],
  doctor: [
    { label: 'Dashboard', path: '/doctor', icon: LayoutDashboard },
    { label: 'Queue', path: '/doctor/queue', icon: ListOrdered },
    { label: 'Add Prescription', path: '/doctor/prescription', icon: PillBottle },
    { label: 'Add Report', path: '/doctor/report', icon: FileText },
  ],
  receptionist: [
    { label: 'Dashboard', path: '/receptionist', icon: LayoutDashboard },
    { label: 'Queue', path: '/receptionist/queue', icon: ListOrdered },
  ],
  patient: [
    { label: 'Dashboard', path: '/patient', icon: LayoutDashboard },
    { label: 'Book Appointment', path: '/patient/book', icon: CalendarPlus },
    { label: 'My Appointments', path: '/patient/appointments', icon: Calendar },
    { label: 'Prescriptions', path: '/patient/prescriptions', icon: ClipboardList },
    { label: 'Reports', path: '/patient/reports', icon: FileText },
  ],
}

export function Sidebar({ collapsed, setCollapsed }) {
  const { user } = useAuth()
  const items = user ? menuItems[user.role] || [] : []

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo Section */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-sidebar-foreground">ClinicMS</h1>
              <p className="text-xs text-muted-foreground">Management System</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
        )}
      </div>

      {/* Toggle Button */}
      <Button
        variant="ghost"
        size="icon-sm"
        className="absolute -right-3 top-20 z-50 h-6 w-6 rounded-full border bg-sidebar shadow-md"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </Button>

      {/* Navigation */}
      <nav className="mt-4 px-2">
        <ul className="space-y-1">
          {items.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === `/${user?.role}`}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
                  )
                }
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Role Badge */}
      {!collapsed && user && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="rounded-lg bg-sidebar-accent/50 px-3 py-2">
            <p className="text-xs text-muted-foreground">Logged in as</p>
            <p className="text-sm font-medium capitalize text-sidebar-foreground">
              {user.role}
            </p>
          </div>
        </div>
      )}
    </aside>
  )
}
