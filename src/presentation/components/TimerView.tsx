import { PHASE_KEY } from "../i18n";
import {
  focusesUntilLongBreak,
  formatClock,
  getDailyGoalPercent,
  isDailyGoalReached,
  type DailyProgress,
  type Phase,
} from "../../domain/timer";
import type { InterruptionCounts, InterruptionKind } from "../../domain/stats";
import "./TimerView.css";

export interface ActiveTaskOption {
  id: string;
  label: string;
}

interface Props {
  tr: (key: string, params?: Record<string, string | number>) => string;
  phase: Phase;
  secondsLeft: number;
  running: boolean;
  progress: number; // 0..1
  accent: string;
  activeTaskId?: string | null;
  activeTaskTitle: string | null;
  undoneTasks?: ActiveTaskOption[];
  dailyProgress: DailyProgress;
  dailyGoal?: number;
  cycleFocusCount: number;
  longEvery: number;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
  onSwitchPhase: (p: Phase) => void;
  onCompleteActiveTask?: () => void;
  onSelectActiveTask?: (id: string | null) => void;
  interruptionsToday: InterruptionCounts;
  canLogInterruption: boolean;
  onLogInterruption: (kind: InterruptionKind) => void;
}

export function TimerView({
  tr,
  phase,
  secondsLeft,
  running,
  progress,
  accent,
  activeTaskId = null,
  activeTaskTitle,
  undoneTasks = [],
  dailyProgress,
  dailyGoal,
  cycleFocusCount,
  longEvery,
  onToggle,
  onReset,
  onSkip,
  onSwitchPhase,
  onCompleteActiveTask,
  onSelectActiveTask,
  interruptionsToday,
  canLogInterruption,
  onLogInterruption,
}: Props) {
  const R = 132;
  const CIRC = 2 * Math.PI * R;

  return (
    <div className="timer-view">
      <div className="phase-pills" role="group" aria-label={tr("a11y.phasePicker")}>
        {(["focus", "short", "long"] as Phase[]).map((p) => (
          <button
            key={p}
            className={phase === p ? "phase-pill active" : "phase-pill"}
            onClick={() => onSwitchPhase(p)}
            aria-pressed={phase === p}
          >
            {tr(PHASE_KEY[p])}
          </button>
        ))}
      </div>

      <div className="ring-wrap">
        <svg className="ring" width="300" height="300" viewBox="0 0 300 300">
          <circle cx="150" cy="150" r={R} className="ring-track" />
          <circle
            cx="150"
            cy="150"
            r={R}
            className="ring-progress"
            stroke={accent}
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - progress)}
            transform="rotate(-90 150 150)"
          />
        </svg>
        <div className="ring-center" role="timer" aria-label={tr("a11y.countdown")}>
          <div className="time">{formatClock(secondsLeft)}</div>
          <div className="phase-label">{tr(PHASE_KEY[phase])}</div>
          {canLogInterruption && (
            <div className="interrupt-row" role="group" aria-label={tr("interrupt.group")}>
              {(
                [
                  ["internal", "💭", interruptionsToday.internal],
                  ["external", "👤", interruptionsToday.external],
                ] as const
              ).map(([kind, icon, n]) => (
                <button
                  key={kind}
                  type="button"
                  className="interrupt-btn"
                  onClick={() => onLogInterruption(kind)}
                  title={tr(`interrupt.${kind}.hint`)}
                  aria-label={`${tr(`interrupt.${kind}`)}（${tr("interrupt.today", { n })}）`}
                >
                  {icon} {tr(`interrupt.${kind}`)} {n}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {activeTaskTitle ? (
        <div className="active-task">
          <span className="active-task-label">{tr("timer.focusing")}</span>
          <div className="active-task-row">
            {onCompleteActiveTask && (
              <button
                type="button"
                className="active-task-done"
                onClick={onCompleteActiveTask}
                title={tr("timer.completeActiveTask")}
                aria-label={tr("timer.completeActiveTask")}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12l5 5L20 7"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
            <span className="active-task-title" title={activeTaskTitle}>
              {activeTaskTitle}
            </span>
            {onSelectActiveTask && undoneTasks.length > 0 && (
              <span className="active-task-switch" title={tr("timer.switchActiveTask")}>
                <span className="active-task-caret" aria-hidden="true">
                  ▾
                </span>
                <select
                  className="active-task-select"
                  value={activeTaskId ?? ""}
                  onChange={(e) => onSelectActiveTask(e.target.value || null)}
                  aria-label={tr("timer.switchActiveTask")}
                >
                  <option value="">{tr("timer.noActiveTask")}</option>
                  {undoneTasks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </span>
            )}
          </div>
        </div>
      ) : (
        onSelectActiveTask &&
        undoneTasks.length > 0 && (
          <div className="active-task">
            <span className="active-task-pick">
              <span>+ {tr("timer.pickActiveTask")}</span>
              <select
                className="active-task-select"
                value=""
                onChange={(e) => e.target.value && onSelectActiveTask(e.target.value)}
                aria-label={tr("timer.pickActiveTask")}
              >
                <option value="" disabled>
                  {tr("timer.pickActiveTask")}
                </option>
                {undoneTasks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </span>
          </div>
        )
      )}

      <div className="controls">
        <button
          className="ctrl ctrl-reset"
          onClick={onReset}
          aria-label={tr("control.reset")}
          title={tr("control.reset")}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 12a9 9 0 109-9 9 9 0 00-7 3.3M3 4v4h4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          className="ctrl ctrl-main"
          onClick={onToggle}
          aria-label={running ? tr("control.pause") : tr("control.start")}
          title={running ? tr("control.pause") : tr("control.start")}
        >
          {running ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 001.5.87l10-6.5a1 1 0 000-1.74l-10-6.5A1 1 0 008 5.5z" />
            </svg>
          )}
        </button>
        <button
          className="ctrl ctrl-reset"
          onClick={onSkip}
          aria-label={tr("control.skip")}
          title={tr("control.skip")}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 5l8 7-8 7V5z" fill="currentColor" />
            <rect x="16" y="5" width="2.4" height="14" rx="1" fill="currentColor" />
          </svg>
        </button>
      </div>

      <div className="stats">
        <div
          className="stat"
          title={
            dailyGoal && dailyGoal > 0
              ? tr("stat.goalProgress", {
                  goal: dailyGoal,
                  percent: getDailyGoalPercent(dailyProgress, dailyGoal),
                })
              : undefined
          }
        >
          <div className="stat-num">
            {dailyProgress.completedToday}
            {dailyGoal && dailyGoal > 0 && <span className="stat-sub">/{dailyGoal}</span>}
            {dailyGoal && dailyGoal > 0 && isDailyGoalReached(dailyProgress, dailyGoal) && (
              <span className="stat-goal-badge" title={tr("stat.goalReached")}>
                ✓
              </span>
            )}
          </div>
          <div className="stat-label">{tr("stat.todayPomos")}</div>
        </div>
        <div className="stat">
          <div className="stat-num">{dailyProgress.focusMinutesToday}</div>
          <div className="stat-label">{tr("stat.focusMins")}</div>
        </div>
        <div className="stat">
          <div className="stat-num">{focusesUntilLongBreak(cycleFocusCount, longEvery)}</div>
          <div className="stat-label">{tr("stat.toLong")}</div>
        </div>
      </div>
    </div>
  );
}
