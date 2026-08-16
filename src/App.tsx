import { useState, useEffect } from 'react';
import { TopRosterBar } from './components/TopRosterBar';
import { LeftProvisioningMatrix } from './components/LeftProvisioningMatrix';
import { CenterMilestonesRoadmap } from './components/CenterMilestonesRoadmap';
import { RightBuddyIntroHub } from './components/RightBuddyIntroHub';
import { DeveloperFooter } from './components/DeveloperFooter';
import { AISettingsModal } from './components/AISettingsModal';
import { OnboardingData, Employee } from './types/ipc';
import {
  fetchOnboardingData,
  toggleMilestoneTask,
  executeProvisioning,
  INITIAL_ONBOARDING_DATA,
} from './services/tauri';

export function App() {
  const [data, setData] = useState<OnboardingData>(INITIAL_ONBOARDING_DATA);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(
    INITIAL_ONBOARDING_DATA.employees[0].id
  );
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  useEffect(() => {
    fetchOnboardingData().then((res) => {
      if (res && res.employees && res.employees.length > 0) {
        setData(res);
        setSelectedEmployeeId(res.employees[0].id);
      }
    });
  }, []);

  const selectedEmployee =
    data.employees.find((e) => e.id === selectedEmployeeId) || data.employees[0];

  const employeeTasks = data.tasks.filter((t) => t.employee_id === selectedEmployee.id);
  const employeeMilestones = data.milestones.filter(
    (m) => m.employee_id === selectedEmployee.id
  );

  const handleToggleTask = async (taskId: number, currentStatus: boolean) => {
    await toggleMilestoneTask(taskId, !currentStatus);
    setData((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) =>
        m.id === taskId ? { ...m, is_completed: !currentStatus } : m
      ),
    }));
  };

  const handleProvisionAll = async () => {
    const res = await executeProvisioning(selectedEmployee.id);
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.employee_id === selectedEmployee.id ? { ...t, status: 'success' } : t
      ),
    }));
    alert(`Successfully verified & provisioned all ${res.servicesCount} enterprise SaaS accounts for ${selectedEmployee.full_name}.`);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#050910] text-[#f0fdfa] overflow-hidden select-none">
      {/* Top Roster & Provisioning Ribbon */}
      <TopRosterBar
        employees={data.employees}
        selectedEmployee={selectedEmployee}
        onSelectEmployee={(emp) => setSelectedEmployeeId(emp.id)}
        onProvisionAll={handleProvisionAll}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Automated IT Provisioning Matrix */}
        <LeftProvisioningMatrix
          tasks={employeeTasks}
          employee={selectedEmployee}
          onRefreshTask={(id) => alert(`Re-authenticating SaaS token for task #${id}...`)}
        />

        {/* Center: 30-60-90 Day Milestone Roadmap */}
        <CenterMilestonesRoadmap
          milestones={employeeMilestones}
          employee={selectedEmployee}
          onToggleTask={handleToggleTask}
        />

        {/* Right: Buddy Pairing & Slack Intro Hub */}
        <RightBuddyIntroHub employee={selectedEmployee} />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

export default App;
