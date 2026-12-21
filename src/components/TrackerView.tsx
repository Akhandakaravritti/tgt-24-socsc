import React from 'react';
import { CalendarCheck2, CheckSquare, ListChecks, Square } from 'lucide-react';
import { WEIGHTAGE_MATRIX } from '../data/examIntelligence';
import { SEVEN_DAY_PLAN } from '../data/revisionPlan';

interface TrackerViewProps {
  completedTaskIds: string[];
  onToggleTask: (id: string) => void;
  revisedUnits: string[];
  onToggleRevised: (unitId: string) => void;
}

export const TrackerView: React.FC<TrackerViewProps> = ({
  completedTaskIds,
  onToggleTask,
  revisedUnits,
  onToggleRevised
}) => {
  const totalTasks = SEVEN_DAY_PLAN.reduce((acc, d) => acc + d.tasks.length, 0);
  const doneTasks = completedTaskIds.length;
  const overallPct = Math.round(((doneTasks + revisedUnits.length) / (totalTasks + WEIGHTAGE_MATRIX.length)) * 100);

  return (
    <div className="space-y-6">
      {/* Progress Summary */}
      <section className="rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-5 sm:p-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2">
              <CalendarCheck2 className="w-6 h-6 text-amber-300" />
              <span>7-दिवसीय वार-रूम ट्रैकर (17 दिसंबर → 24 दिसंबर 2026)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              आपकी प्रगति ब्राउज़र में स्वतः सुरक्षित (Auto-saved) रहती है। प्रत्येक दिन का लक्ष्य पूर्ण कर टिक करें।
            </p>
          </div>
          <div className="bg-white/10 rounded-2xl px-4 py-3 text-center border border-white/15 shrink-0">
            <div className="text-xs text-amber-300 font-semibold">समग्र तैयारी</div>
            <div className="text-2xl font-extrabold">{overallPct}%</div>
          </div>
        </div>

        <div className="w-full h-3 bg-white/15 rounded-full overflow-hidden mt-4">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${overallPct}%` }}
          />
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-slate-300 mt-3">
          <span>दैनिक कार्य पूर्ण: <strong className="text-white">{doneTasks} / {totalTasks}</strong></span>
          <span>इकाई पुनरावृत्ति: <strong className="text-white">{revisedUnits.length} / {WEIGHTAGE_MATRIX.length}</strong></span>
        </div>
      </section>

      {/* 7 Day Cards */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <ListChecks className="w-5 h-5 text-indigo-600" />
          <span>दैनिक समय-सारिणी चेकलिस्ट (17 Dec – 23 Dec रात्रि)</span>
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {SEVEN_DAY_PLAN.map((day) => {
            const dayDoneCount = day.tasks.filter((t) => completedTaskIds.includes(t.id)).length;
            return (
              <div key={day.day} className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold">
                    {day.badge}
                  </span>
                  <span className="text-xs font-bold text-emerald-700">
                    {dayDoneCount} / {day.tasks.length} पूर्ण
                  </span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500">{day.dateLabel}</div>
                  <h4 className="text-base font-extrabold text-slate-900 mt-0.5">{day.theme}</h4>
                  <p className="text-xs text-slate-600 mt-1">{day.goalSummary}</p>
                </div>

                <div className="space-y-2 pt-1">
                  {day.tasks.map((t) => {
                    const checked = completedTaskIds.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        onClick={() => onToggleTask(t.id)}
                        className={`w-full text-left rounded-xl border p-3 flex items-start gap-2.5 transition cursor-pointer ${
                          checked
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                            : 'bg-stone-50 border-slate-200 hover:bg-indigo-50/50'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-0.5">
                          <div className="text-[11px] font-bold text-indigo-700">{t.timeBlock}</div>
                          <div className={`text-xs sm:text-sm font-bold ${checked ? 'line-through opacity-75' : 'text-slate-900'}`}>
                            {t.title}
                          </div>
                          <div className="text-xs text-slate-600">{t.detail}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 15 Unit Mastery Tracker */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-slate-900">
          संपूर्ण पाठ्यक्रम मास्टरी ट्रैकर (सभी 15 इकाइयाँ)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {WEIGHTAGE_MATRIX.map((u) => {
            const done = revisedUnits.includes(u.unitId);
            return (
              <button
                key={u.unitId}
                onClick={() => onToggleRevised(u.unitId)}
                className={`text-left rounded-xl border p-3 flex items-start gap-2.5 cursor-pointer transition ${
                  done ? 'bg-emerald-50 border-emerald-300' : 'bg-stone-50 border-slate-200 hover:border-indigo-300'
                }`}
              >
                {done ? (
                  <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-xs font-bold text-slate-900">{u.unitName}</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    संभावित भार: {u.predicted2026} प्रश्न ({u.marks2026} अंक)
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
