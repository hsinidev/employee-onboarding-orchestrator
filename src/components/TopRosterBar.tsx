import React from 'react';
import { UserCheck, Zap, UserPlus, Sliders, CheckCircle2, PackageCheck } from 'lucide-react';
import { Employee } from '../types/ipc';

interface TopRosterBarProps {
  employees: Employee[];
  selectedEmployee: Employee;
  onSelectEmployee: (emp: Employee) => void;
  onProvisionAll: () => void;
  onOpenAISettings: () => void;
}

export const TopRosterBar: React.FC<TopRosterBarProps> = ({
  employees,
  selectedEmployee,
  onSelectEmployee,
  onProvisionAll,
  onOpenAISettings,
}) => {
  return (
    <div className="h-[72px] bg-[#0b1422] border-b border-[#1d3350] px-6 flex items-center justify-between shrink-0">
      {/* Left: Employee Selection Pills */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#0d9488]/20 border border-[#0d9488]/50 flex items-center justify-center text-[#10b981]">
          <UserCheck className="w-5 h-5" />
        </div>

        <div className="flex items-center gap-2">
          {employees.map((emp) => {
            const isSelected = emp.id === selectedEmployee.id;
            return (
              <button
                key={emp.id}
                onClick={() => onSelectEmployee(emp)}
                className={`px-3.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#122035] border-[#0d9488] text-white shadow-lg shadow-teal-950/40'
                    : 'bg-[#050910] hover:bg-[#122035]/60 border-[#1d3350] text-[#94a3b8]'
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-[#10b981]" />
                <span>{emp.full_name}</span>
                <span className="text-[10px] font-mono opacity-70">({emp.department})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Center: Equipment & Provisioning Pulse */}
      <div className="hidden lg:flex items-center gap-6 bg-[#050910] px-4 py-2 rounded-lg border border-[#1d3350]">
        <div className="flex items-center gap-2">
          <PackageCheck className="w-4 h-4 text-[#10b981]" />
          <span className="text-xs text-[#94a3b8]">Hardware:</span>
          <span className="text-xs font-mono font-bold text-white">{selectedEmployee.equipment_status}</span>
        </div>
        <div className="w-[1px] h-4 bg-[#1d3350]" />
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#94a3b8]">Start Date:</span>
          <span className="text-xs font-mono font-bold text-[#10b981]">{selectedEmployee.start_date}</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onProvisionAll}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-semibold rounded-lg shadow-lg shadow-teal-900/30 transition-all cursor-pointer active:scale-95"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Provision All SaaS</span>
        </button>

        <button
          onClick={() => alert('Add New Hire wizard modal.')}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#122035] hover:bg-[#1d3350] text-[#94a3b8] hover:text-white text-xs font-medium rounded-lg border border-[#1d3350] transition-all cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>New Hire</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-2 bg-[#122035] hover:bg-[#1d3350] text-[#06b6d4] rounded-lg border border-[#1d3350] transition-all cursor-pointer"
          title="AI Model Settings"
        >
          <Sliders className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
