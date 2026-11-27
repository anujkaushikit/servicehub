
import type {
  DashboardConfig,
  WorkspaceType,
} from '../types/dashboard.types'

export const dashboardConfig: Record<WorkspaceType, DashboardConfig> = {
  shop: {
    title: 'Shop Dashboard',
    description: 'Welcome back! Here is an overview of your shop.',

    stats: [
      {
        id: 'customers',
        title: 'Total Customers',
        value: '1,248',
        change: '+12.5%',
        trend: 'up',
        description: 'Compared to last month',
        icon: 'users',
      },
      {
        id: 'services',
        title: 'Products & Services',
        value: '48',
        change: '+8.2%',
        trend: 'up',
        description: 'Compared to last month',
        icon: 'package',
      },
      {
        id: 'bookings',
        title: 'Total Bookings',
        value: '356',
        change: '+15.3%',
        trend: 'up',
        description: 'Compared to last month',
        icon: 'calendar-check',
      },
      {
        id: 'revenue',
        title: 'Total Revenue',
        value: '₹2,45,800',
        change: '+10.8%',
        trend: 'up',
        description: 'Compared to last month',
        icon: 'indian-rupee',
      },
    ],

    quickActions: [
      {
        id: 'customer',
        label: 'Add Customer',
        description: 'Create a new customer',
        icon: 'user-plus',
      },
      {
        id: 'service',
        label: 'Add Product / Service',
        description: 'Create a new offering',
        icon: 'package-plus',
      },
      {
        id: 'booking',
        label: 'Create Booking',
        description: 'Schedule a new booking',
        icon: 'calendar-plus',
      },
      {
        id: 'report',
        label: 'View Reports',
        description: 'Check business performance',
        icon: 'chart-no-axes-combined',
      },
    ],

    activities: [
      {
        id: '1',
        title: 'New customer registered',
        description: 'Rahul Sharma joined your shop',
        time: '10 minutes ago',
        status: 'success',
      },
      {
        id: '2',
        title: 'New booking received',
        description: 'Booking #BK-1025 was created',
        time: '35 minutes ago',
        status: 'pending',
      },
      {
        id: '3',
        title: 'Payment received',
        description: 'Payment of ₹4,500 received',
        time: '1 hour ago',
        status: 'success',
      },
    ],
  },

  company: {
    title: 'Company Dashboard',
    description: 'Welcome back! Here is your company overview.',

    stats: [
      {
        id: 'employees',
        title: 'Total Employees',
        value: '248',
        change: '+6.5%',
        trend: 'up',
        description: 'Compared to last month',
        icon: 'users',
      },
      {
        id: 'departments',
        title: 'Departments',
        value: '12',
        description: 'Active departments',
        icon: 'building-2',
      },
      {
        id: 'tasks',
        title: 'Active Tasks',
        value: '186',
        change: '+9.3%',
        trend: 'up',
        description: 'Compared to last month',
        icon: 'clipboard-list',
      },
      {
        id: 'projects',
        title: 'Active Projects',
        value: '24',
        change: '+4.2%',
        trend: 'up',
        description: 'Compared to last month',
        icon: 'folder-kanban',
      },
    ],

    quickActions: [
      {
        id: 'employee',
        label: 'Add Employee',
        description: 'Register a new employee',
        icon: 'user-plus',
      },
      {
        id: 'task',
        label: 'Create Task',
        description: 'Assign a new task',
        icon: 'clipboard-plus',
      },
      {
        id: 'project',
        label: 'Create Project',
        description: 'Start a new project',
        icon: 'folder-plus',
      },
      {
        id: 'report',
        label: 'View Reports',
        description: 'Check company performance',
        icon: 'chart-no-axes-combined',
      },
    ],

    activities: [
      {
        id: '1',
        title: 'New employee added',
        description: 'Priya Sharma joined the HR department',
        time: '15 minutes ago',
        status: 'success',
      },
      {
        id: '2',
        title: 'Task assigned',
        description: 'New task assigned to Development team',
        time: '40 minutes ago',
        status: 'pending',
      },
      {
        id: '3',
        title: 'Project updated',
        description: 'Project #PR-102 status updated',
        time: '2 hours ago',
        status: 'success',
      },
    ],
  },
}
