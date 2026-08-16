export interface Employee {
  id: string;
  full_name: string;
  personal_email: string;
  work_email: string;
  role_title: string;
  department: string;
  manager_name: string;
  start_date: string;
  buddy_name?: string;
  equipment_status: string;
  status: 'pre_onboarding' | 'active' | 'completed' | 'offboarded';
}

export interface ProvisioningTask {
  id: number;
  employee_id: string;
  service_name: string;
  external_account?: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  details?: string;
}

export interface MilestoneChecklist {
  id: number;
  employee_id: string;
  milestone_phase: 'day_1' | 'day_30' | 'day_60' | 'day_90';
  task_description: string;
  is_completed: boolean;
  completed_by_manager: boolean;
}

export interface OnboardingData {
  employees: Employee[];
  tasks: ProvisioningTask[];
  milestones: MilestoneChecklist[];
}
