import React from 'react';
import { CalendarCheck2, CheckSquare, Cloud, ListChecks, Square } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProgress } from '../context/ProgressContext';
import { useLocalizedIntel, useLocalizedPlan } from '../data/localized';

interface TrackerViewProps {
  completedTaskIds: string[];
  onToggleTask: (id: string) => void;
  revisedUnits: string[];
  onToggleRevised: (unitId: string) => void;
  onOpenSync?: () => void;
}

export const TrackerView: React.FC<TrackerViewProps> = ({
  completedTaskIds,
  onToggleTask,
  revisedUnits,
  onToggleRevised,
  onOpenSync
}) => {
  const { t } = useLanguage();
  const { WEIGHTAGE_MATRIX } = useLocalizedIntel();
  const SEVEN_DAY_PLAN = useLocalizedPlan();
  const { syncStatus, completedAudioIds, mockHistory } = useProgress();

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
              <span>
                {t(
                  'वार-रूम रिवीज़न ट्रैकर (24 दिसंबर 2026 परीक्षा लक्ष्य)',
                  'War-Room Revision Tracker (24 Dec 2026 Exam Target)'
                )}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {t(
                'आपकी प्रगति स्वतः सुरक्षित रहती है। किसी भी फोन/लैपटॉप पर सिंक करने के लिए Cloud Sync बटन का उपयोग करें।',
                'Your progress auto-saves. Use Cloud Sync to preserve & restore progress across any phone, tablet, or laptop.'
              )}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {onOpenSync && (
              <button
                type="button"
                onClick={onOpenSync}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold cursor-pointer transition"
              >
                <Cloud className="w-4 h-4" />
                <span>
                  {syncStatus === 'synced'
                    ? t('क्लाउड सिंक्ड ✓', 'Cloud Synced ✓')
                    : t('क्लाउड / डिवाइस सिंक', 'Cloud / Device Sync')}
                </span>
              </button>
            )}
            <div className="bg-white/10 rounded-2xl px-4 py-3 text-center border border-white/15">
              <div className="text-xs text-amber-300 font-semibold">{t('समग्र तैयारी', 'Overall Prep')}</div>
              <div className="text-2xl font-extrabold">{overallPct}%</div>
            </div>
          </div>
        </div>

        <div className="w-full h-3 bg-white/15 rounded-full overflow-hidden mt-4">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${overallPct}%` }}
          />
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-slate-300 mt-3">
          <span>
            {t('दैनिक कार्य पूर्ण:', 'Daily Tasks Done:')}{' '}
            <strong className="text-white">{doneTasks} / {totalTasks}</strong>
          </span>
          <span>
            {t('इकाई पुनरावृत्ति:', 'Units Revised:')}{' '}
            <strong className="text-white">{revisedUnits.length} / {WEIGHTAGE_MATRIX.length}</strong>
          </span>
          <span>
            {t('ऑडियोबुक्स पूर्ण:', 'Audiobooks Completed:')}{' '}
            <strong className="text-white">{completedAudioIds.length} / 15</strong>
          </span>
          <span>
            {t('मॉक टेस्ट प्रयास:', 'Mock Attempts:')}{' '}
            <strong className="text-white">{mockHistory.length}</strong>
          </span>
        </div>
      </section>

      {/* Daily Cards */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <ListChecks className="w-5 h-5 text-indigo-600" />
          <span>{t('दैनिक समय-सारिणी चेकलिस्ट', 'Daily Schedule Checklist')}</span>
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {SEVEN_DAY_PLAN.map((day) => {
            const dayDoneCount = day.tasks.filter((tk) => completedTaskIds.includes(tk.id)).length;
            return (
              <div key={day.day} className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold">
                    {day.badge}
                  </span>
                  <span className="text-xs font-bold text-emerald-700">
                    {dayDoneCount} / {day.tasks.length} {t('पूर्ण', 'Done')}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500">{day.dateLabel}</div>
                  <h4 className="text-base font-extrabold text-slate-900 mt-0.5">{day.theme}</h4>
                  <p className="text-xs text-slate-600 mt-1">{day.goalSummary}</p>
                </div>

                <div className="space-y-2 pt-1">
                  {day.tasks.map((tk) => {
                    const checked = completedTaskIds.includes(tk.id);
                    return (
                      <button
                        key={tk.id}
                        onClick={() => onToggleTask(tk.id)}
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
                          <div className="text-[11px] font-bold text-indigo-700">{tk.timeBlock}</div>
                          <div className={`text-xs sm:text-sm font-bold ${checked ? 'line-through opacity-75' : 'text-slate-900'}`}>
                            {tk.title}
                          </div>
                          <div className="text-xs text-slate-600">{tk.detail}</div>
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
          {t('संपूर्ण पाठ्यक्रम मास्टरी ट्रैकर (सभी 15 इकाइयाँ)', 'Complete Syllabus Mastery Tracker (All 15 Units)')}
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
                    {t(
                      `संभावित भार: ${u.predicted2026} प्रश्न (${u.marks2026} अंक)`,
                      `Predicted Weight: ${u.predicted2026} Qs (${u.marks2026} Marks)`
                    )}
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
