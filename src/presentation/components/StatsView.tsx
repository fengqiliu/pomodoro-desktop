import { memo, useMemo, useState } from "react";
import { weekdayLabel, type Lang } from "../i18n";
import {
  calculateStreak,
  calculateTotalStats,
  interruptionCounts,
  summarizeWeek,
  type DayRecord,
  type History,
} from "../../domain/stats";
import type { Task } from "../../domain/tasks";
import type { ChartMetric } from "../uiTypes";
import { MonthSummaryCard, TrendChart } from "./TrendPanel";
import { CategoryBreakdownCard } from "./CategoryBreakdown";
import { EstimateAccuracyCard } from "./EstimateAccuracy";
import "./StatsView.css";

interface Props {
  tr: (key: string, params?: Record<string, string | number>) => string;
  lang: Lang;
  week: DayRecord[];
  history: History;
  tasks?: Task[];
  dailyGoal?: number;
  chartMetric: ChartMetric;
  accent: string;
  onChartMetricChange: (m: ChartMetric) => void;
  onExportCsv: () => void;
}

export const StatsView = memo(function StatsView({
  tr,
  lang,
  week,
  history,
  tasks = [],
  dailyGoal,
  chartMetric,
  accent,
  onChartMetricChange,
  onExportCsv,
}: Props) {
  // The 30-day trend + monthly summary add ~175px, which overflows the fixed
  // 380x580 window. They live behind a collapsed disclosure so the default view
  // stays exactly as it was; the container also scrolls as a safety net.
  const [moreOpen, setMoreOpen] = useState(false);
  const [inspectedDate, setInspectedDate] = useState<string | null>(null);

  const weekPomos = useMemo(() => week.reduce((s, d) => s + d.pomodoros, 0), [week]);
  const weekMinutes = useMemo(() => week.reduce((s, d) => s + d.minutes, 0), [week]);
  const streak = useMemo(() => calculateStreak(history), [history]);
  const totalStats = useMemo(() => calculateTotalStats(history), [history]);
  const weekSummary = useMemo(() => summarizeWeek(week), [week]);

  const maxVal = useMemo(
    () => Math.max(1, ...week.map((d) => (chartMetric === "pomodoros" ? d.pomodoros : d.minutes))),
    [week, chartMetric]
  );

  const chartW = 300;
  const chartH = 150;
  const barGap = 12;
  const barW = (chartW - barGap * (week.length + 1)) / week.length;
  const todayRecord = week[week.length - 1];
  const inspectedDay = useMemo(
    () => (inspectedDate ? (week.find((d) => d.date === inspectedDate) ?? null) : null),
    [week, inspectedDate]
  );

  const dayDetailText = (d: DayRecord) => {
    const wd = weekdayLabel(lang, d.dayIndex);
    const ints = interruptionCounts(d);
    return ints.total > 0
      ? tr("stats.chart.dayDetailInt", {
          date: d.date,
          weekday: wd,
          pomos: d.pomodoros,
          mins: d.minutes,
          n: ints.total,
          internal: ints.internal,
          external: ints.external,
        })
      : tr("stats.chart.dayDetail", {
          date: d.date,
          weekday: wd,
          pomos: d.pomodoros,
          mins: d.minutes,
        });
  };

  const totalHours = (totalStats.totalMinutes / 60).toFixed(1);

  return (
    <div className="stats-view">
      <div className="stats-summary">
        <div
          className="summary-card"
          title={
            dailyGoal && dailyGoal > 0
              ? tr("stat.goalProgress", {
                  goal: dailyGoal,
                  percent: Math.min(100, Math.round((todayRecord.pomodoros / dailyGoal) * 100)),
                })
              : undefined
          }
        >
          <div className="summary-num">
            {todayRecord.pomodoros}
            {dailyGoal && dailyGoal > 0 && <span className="stat-sub">/{dailyGoal}</span>}
          </div>
          <div className="summary-label">{tr("stats.card.today")}</div>
        </div>
        <div
          className="summary-card"
          title={tr("stats.card.bestStreak", { days: streak.bestStreak })}
        >
          <div
            className="summary-num"
            style={{ color: streak.currentStreak > 0 ? "var(--accent)" : undefined }}
          >
            {streak.currentStreak}
          </div>
          <div className="summary-label">{tr("stats.card.streak")}</div>
        </div>
        <div className="summary-card">
          <div className="summary-num">{weekPomos}</div>
          <div className="summary-label">{tr("stats.card.weekPomos")}</div>
        </div>
      </div>

      <div className="chart-head">
        <span className="chart-title">{tr("stats.chart.title")}</span>
        <div className="chart-toggle">
          <button
            className={chartMetric === "pomodoros" ? "seg active" : "seg"}
            aria-pressed={chartMetric === "pomodoros"}
            onClick={() => onChartMetricChange("pomodoros")}
          >
            {tr("stats.chart.pomos")}
          </button>
          <button
            className={chartMetric === "minutes" ? "seg active" : "seg"}
            aria-pressed={chartMetric === "minutes"}
            onClick={() => onChartMetricChange("minutes")}
          >
            {tr("stats.chart.minutes")}
          </button>
        </div>
      </div>

      <svg className="chart" width={chartW} height={chartH} viewBox={`0 0 ${chartW} ${chartH}`}>
        {week.map((d, i) => {
          const val = chartMetric === "pomodoros" ? d.pomodoros : d.minutes;
          const h = (val / maxVal) * (chartH - 36);
          const x = barGap + i * (barW + barGap);
          const y = chartH - 22 - h;
          const isToday = i === week.length - 1;
          const isInspected = inspectedDate === d.date;
          const detail = dayDetailText(d);
          return (
            <g
              key={d.date}
              className={isInspected ? "chart-col active" : "chart-col"}
              tabIndex={0}
              aria-label={detail}
              onMouseEnter={() => setInspectedDate(d.date)}
              onMouseLeave={() => setInspectedDate((cur) => (cur === d.date ? null : cur))}
              onFocus={() => setInspectedDate(d.date)}
              onBlur={() => setInspectedDate((cur) => (cur === d.date ? null : cur))}
            >
              <title>{detail}</title>
              <rect x={x} y={0} width={barW} height={chartH} fill="transparent" />
              <rect
                x={x}
                y={y}
                width={barW}
                height={Math.max(h, val > 0 ? 4 : 0)}
                rx={4}
                className={isToday ? "chart-bar today" : "chart-bar"}
                fill={isToday ? accent : "var(--chart-bar)"}
              />
              <text x={x + barW / 2} y={chartH - 7} textAnchor="middle" className="chart-axis">
                {weekdayLabel(lang, d.dayIndex)}
              </text>
              {val > 0 && (
                <text x={x + barW / 2} y={y - 5} textAnchor="middle" className="chart-val">
                  {val}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="chart-detail" aria-live="polite">
        {inspectedDay ? dayDetailText(inspectedDay) : ""}
      </div>

      <div className="stats-more">
        <button
          className="more-toggle"
          onClick={() => setMoreOpen((v) => !v)}
          aria-expanded={moreOpen}
        >
          <span className="more-label">{tr("stats.more.title")}</span>
          <span className={`more-caret ${moreOpen ? "open" : ""}`}>▾</span>
        </button>

        {moreOpen && (
          <div className="more-body">
            <TrendChart tr={tr} history={history} metric={chartMetric} accent={accent} />
            <MonthSummaryCard tr={tr} history={history} />
            <CategoryBreakdownCard tr={tr} tasks={tasks} />
            <EstimateAccuracyCard tr={tr} tasks={tasks} />
          </div>
        )}
      </div>

      <div className="stats-report">
        <div className="report-summary">
          <span className="report-label">{tr("stats.report.title")}</span>
          <span className="report-item">
            {tr("stats.report.active", { n: weekSummary.activeDays })}
          </span>
          <span
            className="report-item"
            title={tr("stats.report.interruptions.full", {
              n: weekSummary.totalInterruptions,
              internal: weekSummary.totalInterruptions - weekSummary.externalInterruptions,
              external: weekSummary.externalInterruptions,
            })}
          >
            {tr("stats.report.interruptions", {
              n: weekSummary.totalInterruptions,
              internal: weekSummary.totalInterruptions - weekSummary.externalInterruptions,
              external: weekSummary.externalInterruptions,
            })}
          </span>
          <span className="report-item">
            {weekSummary.bestDay
              ? tr("stats.report.best", { date: weekSummary.bestDay, n: weekSummary.bestPomodoros })
              : "—"}
          </span>
        </div>
        <button className="report-export" onClick={onExportCsv}>
          {tr("stats.report.export")}
        </button>
      </div>

      <div className="stats-foot">
        <div>
          {weekPomos === 0
            ? tr("stats.footer.empty")
            : tr("stats.footer.avg", {
                avg: (weekPomos / 7).toFixed(1),
                mins: Math.round(weekMinutes / 7),
              })}
        </div>
        {totalStats.totalPomodoros > 0 && (
          <div style={{ marginTop: 4, opacity: 0.85, fontSize: "11px" }}>
            {tr("stats.card.totalPomos")}: {totalStats.totalPomodoros} ·{" "}
            {tr("stats.card.totalFocus")}: {totalHours}h
          </div>
        )}
      </div>
    </div>
  );
});
