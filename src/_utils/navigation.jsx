import {
  Banknote,
  CalendarCheck,
  ClipboardList,
  FileSpreadsheet,
  LayoutDashboard,
  UserRound,
  UserPlus,
  UsersRound,
} from 'lucide-react'

export const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'employees', label: 'Pegawai', icon: UsersRound },
  { id: 'attendance', label: 'Absensi', icon: CalendarCheck },
  { id: 'leave', label: 'Cuti', icon: ClipboardList },
  { id: 'salary', label: 'Gaji', icon: Banknote },
  { id: 'reports', label: 'Laporan', icon: FileSpreadsheet },
  { id: 'registrations', label: 'Registrasi', icon: UserPlus },
  { id: 'profile', label: 'Profil', icon: UserRound },
]

export const employeeNavigation = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'attendance', label: 'Absensi', icon: CalendarCheck },
  { id: 'leave', label: 'Cuti', icon: ClipboardList },
  { id: 'salary', label: 'Gaji Saya', icon: Banknote },
  { id: 'profile', label: 'Profil', icon: UserRound },
]
