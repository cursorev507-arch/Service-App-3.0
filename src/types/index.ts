export interface City {
  city_id: number;
  state_id: number;
  city_name: string;
  city_code: string;
}

export interface Hub {
  hub_id: number;
  hub_name: string;
  location: string;
  address: string;
  city_id?: number;
}

export interface Technician {
  id: string;
  name: string;
  hub_id: number;
  attendance: number;
  total_done: number;
  running_repair_count: number;
  hub_rfd_count: number;
  rr_rfd_count: number;
  monthly_count: number;
}

export interface Vehicle {
  vehicle_id: string;
  hub: string;
  date: string;
  status: 'todo' | 'in_progress' | 'done';
  technician_id?: string;
}

export interface FilterState {
  city: string;
  hub: string;
  dateRange: 'dod' | 'wow' | 'mom' | 'custom' | 'all';
  customDateStart?: string;
  customDateEnd?: string;
  technicianMetric: 'attendance' | 'total_done' | 'running_repair' | 'hub_rfd' | 'rr_rfd' | 'monthly';
}

export interface DashboardMetrics {
  totalTechnicians: number;
  averageAttendance: number;
  totalRepairsCompleted: number;
  hubsOperational: number;
  todayTarget: number;
  todayCompleted: number;
}