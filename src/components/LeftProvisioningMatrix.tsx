import React from 'react';
import { ShieldCheck, CheckCircle2, Clock, AlertCircle, RefreshCw, KeyRound, ExternalLink } from 'lucide-react';
import { ProvisioningTask, Employee } from '../types/ipc';

interface LeftProvisioningMatrixProps {
  tasks: ProvisioningTask[];
  employee: Employee;
  onRefreshTask: (taskId: number) => void;
}

export const LeftProvisioningMatrix: React.FC<LeftProvisioningMatrixProps> = ({
  tasks,
  employee,
  onRefreshTask,
}) => {
  const completedCount = tasks.filter((t) => t.status === 'success').length;
  const progressPercent = Math.round((completedCount / (tasks.length || 1)) * 100);

  const getServiceBadge = (status: ProvisioningTask['status']) => {
    switch (status) {
      case 'success':
        return (
          <span className="flex items-center gap-1 text-[10px] font-mono text-[#10b981] bg-[#10b981]/15 px-2 py-0.5 rounded border border-[#10b981]/30">
            <CheckCircle2 className="w-3 h-3" />
            <span>Active</span>
          </span>
        );
      case 'running':
        return (
          <span className="flex items-center gap-1 text-[10px] font-mono text-[#06b6d4] bg-[#06b6d4]/15 px-2 py-0.5 rounded border border-[#06b6d4]/30 animate-pulse">
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span>Provisioning</span>
          </span>
        );
      case 'failed':
        return (
          <span className="flex items-center gap-1 text-[10px] font-mono text-[#ef4444] bg-[#ef4444]/15 px-2 py-0.5 rounded border border-[#ef4444]/30">
            <AlertCircle className="w-3 h-3" />
            <span>Failed</span>
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 text-[10px] font-mono text-[#f59e0b] bg-[#f59e0b]/15 px-2 py-0.5 rounded border border-[#f59e0b]/30">
            <Clock className="w-3 h-3" />
            <span>Pending</span>
          </span>
        );
    }
  };

  return (
    <div className="w-[440px] bg-[#0b1422] border-r border-[#1d3350] flex flex-col shrink-0">
      {/* Header with Progress Gauge */}
      <div className="p-5 border-b border-[#1d3350] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#10b981]" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">SaaS Access Provisioning</h2>
          </div>
          <span className="text-xs font-mono font-bold text-[#10b981]">{progressPercent}% Ready</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#050910] rounded-full h-2 overflow-hidden border border-[#1d3350]">
          <div
            className="bg-gradient-to-r from-[#0d9488] to-[#10b981] h-full transition-all duration-500 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#94a3b8] font-mono">
          <span>{completedCount} of {tasks.length} Accounts Active</span>
          <span>Target: {employee.work_email}</span>
        </div>
      </div>

      {/* Services List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="p-3.5 bg-[#122035] hover:bg-[#122035]/80 border border-[#1d3350] rounded-xl transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#050910] border border-[#1d3350] flex items-center justify-center text-xs font-bold text-[#10b981]">
                  {task.service_name.slice(0, 2).toUpperCase()}
                </div>
                <h3 className="font-bold text-white text-xs">{task.service_name}</h3>
              </div>
              {getServiceBadge(task.status)}
            </div>

            <div className="bg-[#050910] px-3 py-1.5 rounded-lg border border-[#1d3350] flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#94a3b8]">Account:</span>
              <span className="text-white truncate max-w-[200px]">{task.external_account || 'Pending setup'}</span>
            </div>

            {task.details && (
              <p className="text-[11px] text-[#94a3b8] leading-tight">
                {task.details}
              </p>
            )}

            <div className="pt-2 border-t border-[#1d3350]/60 flex items-center justify-between text-[10px]">
              <button
                onClick={() => onRefreshTask(task.id)}
                className="text-[#06b6d4] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Re-sync Auth Token</span>
              </button>
              <span className="text-[#94a3b8] font-mono">Auto-provisioned</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
