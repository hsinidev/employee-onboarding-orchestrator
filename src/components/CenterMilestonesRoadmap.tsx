import React from 'react';
import { Flag, CheckSquare, Square, UserCheck, Award, Calendar, Sparkles } from 'lucide-react';
import { MilestoneChecklist, Employee } from '../types/ipc';

interface CenterMilestonesRoadmapProps {
  milestones: MilestoneChecklist[];
  employee: Employee;
  onToggleTask: (taskId: number, currentStatus: boolean) => void;
}

export const CenterMilestonesRoadmap: React.FC<CenterMilestonesRoadmapProps> = ({
  milestones,
  employee,
  onToggleTask,
}) => {
  const phases: Array<{ key: MilestoneChecklist['milestone_phase']; title: string; desc: string }> = [
    { key: 'day_1', title: 'Day 1: Setup & Orientation', desc: 'Hardware, IT 2FA, team welcome & buddy kickoff' },
    { key: 'day_30', title: 'Day 30: Initial Delivery', desc: 'Local environment setup, code walkthrough & first PR shipped' },
    { key: 'day_60', title: 'Day 60: Autonomous Execution', desc: 'Leading sprint user stories & collaborative cross-team reviews' },
    { key: 'day_90', title: 'Day 90: Full Ownership & Impact', desc: 'On-call rotation participation, architecture RFCs & review' },
  ];

  return (
    <div className="flex-1 bg-[#050910] flex flex-col overflow-y-auto p-6 space-y-6">
      {/* Employee Context Banner */}
      <div className="bg-[#0b1422] border border-[#1d3350] rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0d9488]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-start justify-between relative z-10">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-extrabold text-white">{employee.full_name}</h2>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30">
                {employee.role_title}
              </span>
            </div>
            <p className="text-xs text-[#94a3b8] font-mono mt-2">
              Manager: <span className="text-white">{employee.manager_name}</span> • Department: <span className="text-[#06b6d4]">{employee.department}</span>
            </p>
          </div>

          <div className="bg-[#050910] border border-[#1d3350] px-4 py-3 rounded-xl text-center">
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono">Milestone Status</div>
            <div className="text-base font-mono font-bold text-[#10b981]">Phase 1 Active</div>
          </div>
        </div>
      </div>

      {/* 30-60-90 Day Milestone Phased Sections */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flag className="w-4 h-4 text-[#10b981]" />
            <h3 className="font-bold text-white text-sm">30-60-90 Day Onboarding Milestone Journey</h3>
          </div>
          <span className="text-xs font-mono text-[#94a3b8]">PeopleOps Milestone Engine</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {phases.map((phase) => {
            const phaseTasks = milestones.filter((m) => m.milestone_phase === phase.key);
            const isAllCompleted = phaseTasks.length > 0 && phaseTasks.every((t) => t.is_completed);

            return (
              <div
                key={phase.key}
                className={`bg-[#0b1422] border rounded-2xl p-5 space-y-3 transition-all ${
                  isAllCompleted ? 'border-[#10b981]/40' : 'border-[#1d3350]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white text-xs flex items-center gap-2">
                      <span>{phase.title}</span>
                      {isAllCompleted && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30">
                          Complete
                        </span>
                      )}
                    </h4>
                    <p className="text-[11px] text-[#94a3b8] mt-0.5">{phase.desc}</p>
                  </div>
                  <Calendar className="w-4 h-4 text-[#94a3b8]" />
                </div>

                <div className="space-y-2 pt-2 border-t border-[#1d3350]/60">
                  {phaseTasks.map((t) => (
                    <div
                      key={t.id}
                      onClick={() => onToggleTask(t.id, t.is_completed)}
                      className={`p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                        t.is_completed
                          ? 'bg-[#050910] border-[#10b981]/30 text-white'
                          : 'bg-[#122035]/60 hover:bg-[#122035] border-[#1d3350] text-[#94a3b8]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {t.is_completed ? (
                          <CheckSquare className="w-4 h-4 text-[#10b981] shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-[#94a3b8] shrink-0" />
                        )}
                        <span className={`text-xs ${t.is_completed ? 'line-through opacity-80' : ''}`}>
                          {t.task_description}
                        </span>
                      </div>

                      {t.completed_by_manager && (
                        <span className="text-[10px] font-mono text-[#06b6d4] bg-[#06b6d4]/10 px-2 py-0.5 rounded border border-[#06b6d4]/30">
                          Manager Verified
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
