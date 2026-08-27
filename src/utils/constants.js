export const TICKET_STATUS = {
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed'
};

export const PRIORITY_LEVELS = {
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low'
};

export const ASSET_TYPES = {
  LAPTOP: 'Laptop',
  MOBILE: 'Mobile',
  PRINTER: 'Printer',
  NETWORK: 'Network',
  SOFTWARE: 'Software'
};

export const COLORS = {
  primary: '#4F46E5',
  secondary: '#EEF2FF',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  background: '#F9FAFB',
  surface: '#FFFFFF'
};

export const NAV_LINKS = [
  { id: 'dashboard', path: '/dashboard', label: 'Dashboard' },
  { id: 'tickets', path: '/tickets', label: 'Tickets' },
  { id: 'tasks', path: '/tasks', label: 'Tasks' },
  { id: 'assets', path: '/assets', label: 'Assets' },
  { id: 'profile', path: '/profile', label: 'Profile' }
];
