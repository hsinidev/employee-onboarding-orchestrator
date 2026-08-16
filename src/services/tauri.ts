import { OnboardingData, Employee, ProvisioningTask, MilestoneChecklist } from '../types/ipc';

export const INITIAL_ONBOARDING_DATA: OnboardingData = {
  employees: [
    {
      id: 'emp_1',
      full_name: 'Alex Mercer',
      personal_email: 'alex.m.personal@gmail.com',
      work_email: 'alex.mercer@acme.corp',
      role_title: 'Senior Frontend Engineer',
      department: 'Engineering',
      manager_name: 'Sarah Jenkins (VP Eng)',
      start_date: '2026-08-18',
      buddy_name: 'David Sterling (Staff Eng)',
      equipment_status: 'Delivered (MacBook Pro M3 Max)',
      status: 'pre_onboarding',
    },
    {
      id: 'emp_2',
      full_name: 'Maya Lin',
      personal_email: 'maya.lin.design@outlook.com',
      work_email: 'maya.lin@acme.corp',
      role_title: 'Lead Product Designer',
      department: 'Design',
      manager_name: 'Oliver Vance (Head of Product)',
      start_date: '2026-08-25',
      buddy_name: 'Rachel Green (Senior Designer)',
      equipment_status: 'In Transit (UPS #1Z992A...)',
      status: 'pre_onboarding',
    },
    {
      id: 'emp_3',
      full_name: 'Carlos Ramirez',
      personal_email: 'carlos.r@fastmail.com',
      work_email: 'carlos.ramirez@acme.corp',
      role_title: 'Enterprise Account Executive',
      department: 'Sales',
      manager_name: 'Jessica Miller (CRO)',
      start_date: '2026-08-10',
      buddy_name: 'Michael Scott (Senior AE)',
      equipment_status: 'Delivered (ThinkPad X1 Carbon)',
      status: 'active',
    },
  ],
  tasks: [
    {
      id: 1,
      employee_id: 'emp_1',
      service_name: 'Google Workspace',
      external_account: 'alex.mercer@acme.corp',
      status: 'success',
      details: 'Primary Gmail & Calendar created with 2FA enforced',
    },
    {
      id: 2,
      employee_id: 'emp_1',
      service_name: 'GitHub Organization',
      external_account: '@alexdev-mercer',
      status: 'success',
      details: 'Invited to @acmeworks org with write access to frontend-core',
    },
    {
      id: 3,
      employee_id: 'emp_1',
      service_name: 'Slack Workspace',
      external_account: 'alex.mercer',
      status: 'success',
      details: 'Provisioned into #general, #eng-frontend, #watercooler',
    },
    {
      id: 4,
      employee_id: 'emp_1',
      service_name: '1Password Team Vault',
      external_account: 'alex.mercer@acme.corp',
      status: 'success',
      details: 'Vault invite dispatched with Master Key generator',
    },
    {
      id: 5,
      employee_id: 'emp_1',
      service_name: 'Notion Workspace',
      external_account: 'alex.mercer@acme.corp',
      status: 'success',
      details: 'Granted edit rights to Engineering Wiki',
    },
    {
      id: 6,
      employee_id: 'emp_1',
      service_name: 'Figma Org Account',
      external_account: 'alex.mercer@acme.corp',
      status: 'pending',
      details: 'Viewer permissions pending design team approval',
    },
  ],
  milestones: [
    {
      id: 1,
      employee_id: 'emp_1',
      milestone_phase: 'day_1',
      task_description: 'Complete IT 2FA setup and security training orientation',
      is_completed: true,
      completed_by_manager: true,
    },
    {
      id: 2,
      employee_id: 'emp_1',
      milestone_phase: 'day_1',
      task_description: 'Meet Onboarding Buddy for virtual coffee and repo walkthrough',
      is_completed: true,
      completed_by_manager: false,
    },
    {
      id: 3,
      employee_id: 'emp_1',
      milestone_phase: 'day_30',
      task_description: 'Configure local development environment and run test suite',
      is_completed: true,
      completed_by_manager: true,
    },
    {
      id: 4,
      employee_id: 'emp_1',
      milestone_phase: 'day_30',
      task_description: 'Ship first production pull request to customer dashboard',
      is_completed: false,
      completed_by_manager: false,
    },
    {
      id: 5,
      employee_id: 'emp_1',
      milestone_phase: 'day_60',
      task_description: 'Lead first sprint feature planning and architecture review',
      is_completed: false,
      completed_by_manager: false,
    },
    {
      id: 6,
      employee_id: 'emp_1',
      milestone_phase: 'day_90',
      task_description: 'Conduct first autonomous on-call rotation and retro contribution',
      is_completed: false,
      completed_by_manager: false,
    },
  ],
};

export async function fetchOnboardingData(): Promise<OnboardingData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<OnboardingData>('fetch_onboarding_data');
    } catch (e) {
      console.warn('Tauri invoke fetch_onboarding_data fallback:', e);
    }
  }
  return INITIAL_ONBOARDING_DATA;
}

export async function toggleMilestoneTask(taskId: number, isCompleted: boolean): Promise<boolean> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<boolean>('toggle_milestone', { taskId, isCompleted });
    } catch (e) {
      console.warn('Tauri invoke toggle_milestone fallback:', e);
    }
  }
  return true;
}

export async function executeProvisioning(employeeId: string): Promise<{ success: boolean; servicesCount: number }> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('execute_full_provisioning', { employeeId });
      return { success: true, servicesCount: 6 };
    } catch (e) {
      console.warn('Tauri invoke execute_full_provisioning fallback:', e);
    }
  }
  return { success: true, servicesCount: 6 };
}
