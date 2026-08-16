import React from 'react';
import { HeartHandshake, MessageSquare, Mail, CalendarPlus, Sparkles, Send, ArrowRight } from 'lucide-react';
import { Employee } from '../types/ipc';

interface RightBuddyIntroHubProps {
  employee: Employee;
}

export const RightBuddyIntroHub: React.FC<RightBuddyIntroHubProps> = ({ employee }) => {
  return (
    <div className="w-[380px] bg-[#0b1422] border-l border-[#1d3350] flex flex-col shrink-0 overflow-y-auto p-5 space-y-6">
      {/* Onboarding Buddy Card */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[#10b981]">
          <HeartHandshake className="w-4 h-4" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Assigned Onboarding Buddy</h3>
        </div>

        <div className="p-4 bg-[#122035] border border-[#1d3350] rounded-xl space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#0d9488]/20 border border-[#0d9488] flex items-center justify-center font-bold text-sm text-[#10b981]">
              {(employee.buddy_name || 'Buddy').split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <h4 className="font-bold text-white text-xs">{employee.buddy_name || 'Assigned Peer Mentor'}</h4>
              <p className="text-[11px] text-[#94a3b8]">Senior Peer Guide</p>
            </div>
          </div>

          <p className="text-[11px] text-[#94a3b8] leading-relaxed">
            Responsible for day 1 virtual coffee, repository architecture walkthrough, and informal culture Q&A.
          </p>

          <button
            onClick={() => alert(`Scheduled weekly buddy 1:1 check-in calendar invite for ${employee.full_name} and ${employee.buddy_name}.`)}
            className="w-full py-2 bg-[#050910] hover:bg-[#050910]/80 text-[#06b6d4] text-xs font-semibold rounded-lg border border-[#1d3350] flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            <span>Schedule Buddy 1-on-1s</span>
          </button>
        </div>
      </div>

      {/* Automated Slack Welcome Announcement */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[#06b6d4]">
          <MessageSquare className="w-4 h-4" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Team Introduction Hub</h3>
        </div>

        <div className="p-4 bg-[#050910] border border-[#1d3350] rounded-xl space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#94a3b8]">
            <span>Target: #announcements</span>
            <span className="text-[#10b981]">Draft Ready</span>
          </div>

          <div className="p-3 bg-[#0b1422] rounded-lg border border-[#1d3350] text-xs text-[#f0fdfa] space-y-2 leading-relaxed">
            <p>
              🎉 <strong>Please give a warm welcome to {employee.full_name}!</strong>
            </p>
            <p className="text-[#94a3b8] text-[11px]">
              {employee.full_name} is joining us as our new <strong>{employee.role_title}</strong> on the {employee.department} team, reporting to {employee.manager_name}.
            </p>
            <p className="text-[11px] text-[#06b6d4]">
              Say hi in Slack or grab a virtual coffee! ☕
            </p>
          </div>

          <button
            onClick={() => alert(`Welcome announcement posted to Slack #general and #announcements for ${employee.full_name}!`)}
            className="w-full py-2.5 bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-semibold rounded-xl flex items-center justify-between px-4 shadow-lg shadow-teal-900/30 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Send className="w-3.5 h-3.5" />
              <span>Broadcast to Slack #announcements</span>
            </div>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 1-Click IT Setup Welcome Email */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-white">Direct Communications</h4>

        <button
          onClick={() => alert(`Welcome credentials email dispatched to ${employee.personal_email}.`)}
          className="w-full py-2.5 px-4 bg-[#122035] hover:bg-[#1d3350] text-[#f0fdfa] text-xs font-medium rounded-xl border border-[#1d3350] flex items-center justify-between transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#10b981]" />
            <span>Send Day-1 Welcome Pack</span>
          </div>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
