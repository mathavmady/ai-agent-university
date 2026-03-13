export const API_BASE_URL = 'http://localhost:8080/api'

export const DOMAIN_COLORS = {
  student: { color: '#63b3ed', bg: 'rgba(99,179,237,0.1)', label: 'Student' },
  exam: { color: '#f6ad55', bg: 'rgba(246,173,85,0.1)', label: 'Examination' },
  attendance: { color: '#4fd1c5', bg: 'rgba(79,209,197,0.1)', label: 'Attendance' },
  analytics: { color: '#b794f4', bg: 'rgba(183,148,244,0.1)', label: 'Analytics' },
  faculty: { color: '#fc8181', bg: 'rgba(252,129,129,0.1)', label: 'Faculty' },
  default: { color: '#8fa3c8', bg: 'rgba(143,163,200,0.1)', label: 'General' },
}

export const DOMAIN_ICONS = {
  student: 'GraduationCap',
  exam: 'FileText',
  attendance: 'CalendarCheck',
  analytics: 'BarChart3',
  faculty: 'Users',
  default: 'Bot',
}

export const QUICK_ACTIONS = [
  { label: 'Show students with GPA > 8', domain: 'student' },
  { label: 'List upcoming exams', domain: 'exam' },
  { label: 'Students below 75% attendance', domain: 'attendance' },
  { label: 'Department-wise pass rates', domain: 'analytics' },
]
