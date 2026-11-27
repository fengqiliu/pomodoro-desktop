// Lightweight i18n. No library — a plain dictionary + t() with {param} interpolation.
// Default language is Chinese (zh). Add a language by extending LANGS and DICT.

export type Lang = "zh" | "en";

/** Translator callback passed from the language hook into components/hooks. */
export type Tr = (key: string, params?: Record<string, string | number>) => string;

import type { NoiseType } from "../domain/settings";
import type { Phase } from "../domain/timer";
import type { TaskCategory } from "../domain/tasks";

export const PHASE_KEY: Record<Phase, string> = {
  focus: "phase.focus",
  short: "phase.short",
  long: "phase.long",
};

export const NOISE_KEY: Record<NoiseType, string> = {
  brown: "noise.brown",
  rain: "noise.rain",
  waves: "noise.waves",
  white: "noise.white",
  pink: "noise.pink",
};

export const TASK_CATEGORY_KEY: Record<TaskCategory, string> = {
  work: "task.category.work",
  study: "task.category.study",
  life: "task.category.life",
  other: "task.category.other",
};

export const LANGS: { code: Lang; label: string }[] = [
  { code: "zh", label: "简体中文" },
  { code: "en", label: "English" },
];

type Dict = Record<string, [zh: string, en: string]>;

const DICT: Dict = {
  // brand
  "app.name": ["Pomodoro", "Pomodoro"],

  // phases
  "phase.focus": ["专注", "Focus"],
  "phase.short": ["短休息", "Short Break"],
  "phase.long": ["长休息", "Long Break"],

  // tabs
  "tab.timer": ["计时", "Timer"],
  "tab.tasks": ["任务", "Tasks"],
  "tab.stats": ["统计", "Stats"],

  // top bar tooltips / aria
  "top.noise": ["白噪音", "White noise"],
  "top.noise.on": ["白噪音 · {type}", "Noise · {type}"],
  "top.theme.toDark": ["切换深色", "Switch to dark"],
  "top.theme.toLight": ["切换浅色", "Switch to light"],
  "top.pin": ["置顶", "Pin on top"],
  "top.unpin": ["取消置顶", "Unpin"],
  "top.settings": ["设置", "Settings"],

  // timer view
  "timer.focusing": ["正在专注", "Focusing on"],
  "timer.completeActiveTask": ["标记当前任务完成", "Mark current task done"],
  "timer.switchActiveTask": ["切换当前专注任务", "Switch focus task"],
  "timer.pickActiveTask": ["选择专注任务", "Pick a focus task"],
  "timer.noActiveTask": ["不关联任务", "No active task"],
  "control.reset": ["重置", "Reset"],
  "control.skip": ["跳过", "Skip"],
  "control.start": ["开始", "Start"],
  "control.pause": ["暂停", "Pause"],
  "a11y.countdown": ["倒计时", "Countdown"],
  "a11y.phasePicker": ["切换阶段", "Switch phase"],
  "stat.todayPomos": ["今日番茄", "Today"],
  "stat.focusMins": ["专注分钟", "Focus min"],
  "stat.toLong": ["距长休息", "To long break"],
  "stat.goalReached": ["今日目标已达成", "Daily goal reached"],
  "stat.goalProgress": [
    "今日目标: {goal} 个 (达成率 {percent}%)",
    "Daily goal: {goal} (Progress {percent}%)",
  ],

  // tasks view
  "task.addPlaceholder": ["添加一个任务…", "Add a task…"],
  "task.estPlaceholder": ["预估", "Est."],
  "task.addBtn": ["添加", "Add"],
  "task.empty.title": [
    "还没有任务，添加一个开始专注吧",
    "No tasks yet — add one to start focusing",
  ],
  "task.empty.icon": ["○", "○"],
  "task.activeHint": ["选为当前专注任务", "Set as current focus task"],
  "task.done.aria": ["完成", "Done"],
  "task.pomoCount": ["已用番茄数", "Pomodoros used"],
  "task.estimated": ["预计番茄数", "Est. pomodoros"],
  "task.moveUp": ["上移", "Move up"],
  "task.moveDown": ["下移", "Move down"],
  "task.delete": ["删除", "Delete"],
  "task.editTitle": ["双击或按 Enter 编辑任务", "Double-click or press Enter to edit"],
  "task.editPlaceholder": ["输入任务名称…", "Task title…"],
  "task.footer": ["共 {total} 个任务 · 已完成 {done} 个", "{total} tasks · {done} done"],

  "task.clearDone": ["清除已完成", "Clear done"],
  "task.category.all": ["全部分类", "All Tags"],
  "task.category.none": ["无标签", "No Tag"],
  "task.category.work": ["工作", "Work"],
  "task.category.study": ["学习", "Study"],
  "task.category.life": ["生活", "Life"],
  "task.category.other": ["其它", "Other"],
  "task.filter.all": ["全部", "All"],
  "task.filter.active": ["进行中", "Active"],
  "task.filter.done": ["已归档", "Archived"],
  "task.doneAt": ["完成于 {when}", "Completed: {when}"],
  "task.doneAt.today": ["今天 {time}", "Today {time}"],
  "task.doneAt.yesterday": ["昨天 {time}", "Yesterday {time}"],
  "task.doneAt.date": ["{month}月{day}日", "{month}/{day}"],
  "task.doneAt.dateYear": ["{year}年{month}月{day}日", "{year}/{month}/{day}"],
  "task.emptyFilter": ["没有匹配的任务", "No matching tasks"],
  "task.categoryTag": ["标签: {category}", "Tag: {category}"],
  "task.search": ["搜索任务", "Search tasks"],
  "task.filter.label": ["任务状态筛选", "Task status filters"],
  "task.searchPlaceholder": ["搜索任务…", "Search tasks…"],
  "task.searchClear": ["清除搜索", "Clear search"],

  // stats view
  "stats.card.today": ["今日", "Today"],
  "stats.card.weekPomos": ["本周番茄", "Week pomodoros"],
  "stats.card.weekMins": ["本周分钟", "Week minutes"],
  "stats.card.streak": ["连续专注", "Current streak"],
  "stats.card.streakDays": ["{days} 天", "{days} days"],
  "stats.card.bestStreak": ["最高 {days} 天", "Best {days} days"],
  "stats.card.totalPomos": ["累计番茄", "Total pomos"],
  "stats.card.totalFocus": ["累计时长", "Total focus"],
  "stats.card.hours": ["{h} 小时", "{h} hrs"],
  "stats.chart.title": ["近 7 天", "Last 7 days"],

  "stats.chart.pomos": ["番茄数", "Pomodoros"],
  "stats.chart.minutes": ["分钟数", "Minutes"],
  "stats.chart.dayDetail": [
    "{date} {weekday} · {pomos} 🍅 · {mins} 分钟",
    "{date} {weekday} · {pomos} 🍅 · {mins} min",
  ],
  "stats.chart.dayDetailInt": [
    "{date} {weekday} · {pomos} 🍅 · {mins} 分钟 · 打断 {n} (💭{internal} · 👤{external})",
    "{date} {weekday} · {pomos} 🍅 · {mins} min · {n} int. (💭{internal} · 👤{external})",
  ],
  "stats.footer.empty": [
    "本周还没有专注记录，开始第一个番茄吧 🍅",
    "No focus this week yet — start your first pomodoro 🍅",
  ],
  "stats.footer.avg": ["平均每天 {avg} 个番茄 · {mins} 分钟", "{avg} pomodoros / day · {mins} min"],
  "stats.report.title": ["本周简报", "Weekly report"],
  "stats.report.active": ["活跃 {n} 天", "{n} active day(s)"],
  "stats.report.interruptions": [
    "打断 {n} 次（💭{internal} · 👤{external}）",
    "{n} interruptions (💭{internal} · 👤{external})",
  ],
  "stats.report.interruptions.full": [
    "本周打断 {n} 次：走神 {internal} 次，被打扰 {external} 次",
    "{n} interruptions this week: {internal} distracted, {external} interrupted",
  ],
  "interrupt.group": ["记录打断", "Log an interruption"],
  "interrupt.internal": ["走神", "Distracted"],
  "interrupt.external": ["被打扰", "Interrupted"],
  "interrupt.internal.hint": [
    "自己走神时点一下记录（快捷键 I）",
    "Log when your own mind wanders (shortcut I)",
  ],
  "interrupt.external.hint": [
    "被他人或外部事情打断时点一下（快捷键 E）",
    "Log when someone or something else interrupts you (shortcut E)",
  ],
  "interrupt.today": ["今日 {n}", "today {n}"],
  "stats.report.best": ["最佳 {date}（{n} 🍅）", "Best {date} ({n} 🍅)"],
  "stats.report.export": ["导出 CSV（复制到剪贴板）", "Export CSV (copies to clipboard)"],
  "stats.more.title": ["趋势与月度", "Trends & monthly"],
  "stats.trend.title": ["近 30 天趋势", "Last 30 days"],
  "stats.trend.window": ["近7 天", "Recent 7d"],
  "stats.trend.baseline": ["前7 天", "Prior 7d"],
  "stats.trend.up": ["上升", "Up"],
  "stats.trend.down": ["下降", "Down"],
  "stats.trend.flat": ["持平", "Flat"],
  "stats.trend.insufficient": ["数据不足", "Not enough data"],
  "stats.month.title": ["本月汇总", "This month"],
  "stats.month.pomos": ["番茄", "Pomodoros"],
  "stats.month.minutes": ["专注", "Focus"],
  "stats.month.active": ["活跃", "Active"],
  "stats.month.vsPrev": ["较上月", "vs last month"],
  "stats.category.title": ["任务分类分布", "Focus by category"],
  "stats.category.empty": ["暂无分类专注数据", "No categorized pomodoro data yet"],
  "stats.category.count": ["{n} 个任务", "{n} task(s)"],
  "stats.estimate.title": ["预估准确度", "Estimate accuracy"],
  "stats.estimate.summary": [
    "{n} 个已计时完成的任务：预估 {estimated} 🍅，实际 {actual} 🍅",
    "{n} timed finished task(s): {estimated} 🍅 planned, {actual} 🍅 spent",
  ],
  "stats.estimate.over": ["超出 {n}", "{n} over"],
  "stats.estimate.exact": ["吻合 {n}", "{n} on target"],
  "stats.estimate.under": ["提前 {n}", "{n} under"],
  "stats.estimate.hint.underestimate": [
    "实际比预估多：下次估算可以多留一点余量",
    "Tasks ran longer than planned — leave more headroom next time",
  ],
  "stats.estimate.hint.overestimate": [
    "实际比预估少：你可以把任务估得更紧凑",
    "Tasks finished sooner than planned — you can estimate tighter",
  ],
  "stats.estimate.hint.accurate": ["估算很准，继续保持", "Your estimates are on the mark"],
  "stats.estimate.empty": [
    "给任务填预估番茄数、用番茄计时完成后，这里会显示你的估算准确度",
    "Add a pomodoro estimate to a task and finish it with the timer to see your accuracy",
  ],

  // weekdays
  "day.0": ["周日", "Sun"],
  "day.1": ["周一", "Mon"],
  "day.2": ["周二", "Tue"],
  "day.3": ["周三", "Wed"],
  "day.4": ["周四", "Thu"],
  "day.5": ["周五", "Fri"],
  "day.6": ["周六", "Sat"],

  // settings modal
  "settings.title": ["设置", "Settings"],
  "settings.close": ["关闭", "Close"],
  "settings.section.general": ["通用", "General"],
  "settings.section.noise": ["白噪音", "White noise"],
  "settings.section.hotkey": ["全局快捷键", "Global shortcut"],
  "settings.language": ["语言", "Language"],
  "settings.focus": ["专注时长（分钟）", "Focus length (min)"],
  "settings.short": ["短休息（分钟）", "Short break (min)"],
  "settings.long": ["长休息（分钟）", "Long break (min)"],
  "settings.longEvery": ["每几个番茄后长休息", "Long break every N pomodoros"],
  "settings.dailyGoal": ["每日目标（番茄数）", "Daily goal (pomodoros)"],
  "settings.dailyGoal.hint": [
    "设 1–30 个番茄，0 为关闭每日目标",
    "1–30 pomodoros, 0 to disable",
  ],
  "settings.sound": ["完成提示音", "Completion sound"],
  "settings.testSound": ["试听", "Test"],

  "settings.notifications": ["完成时通知", "Notifications"],
  "settings.autoStartBreaks": ["专注后自动进入休息", "Auto-start breaks"],
  "settings.autoStartFocus": ["休息后自动开始专注", "Auto-start focus"],
  "settings.noiseType": ["噪音类型", "Noise type"],
  "settings.noiseType.brown": ["棕噪音（低频，最柔和）", "Brown (low, softest)"],
  "settings.noiseType.rain": ["雨声（淅沥细雨）", "Rain (gentle shower)"],
  "settings.noiseType.waves": ["海浪（潮起潮落）", "Ocean waves (ebb & flow)"],
  "settings.noiseType.pink": ["粉噪音（温暖平缓）", "Pink (warm, gentle)"],
  "settings.noiseType.white": ["白噪音（全频均衡）", "White (balanced)"],
  "settings.volume": ["音量", "Volume"],
  "settings.noiseAutoWithFocus": ["专注时自动播放（休息时暂停）", "Auto-play during focus only"],
  "settings.hotkey.startPause": ["开始 / 暂停", "Start / Pause"],

  "settings.hotkey.hint": [
    "桌面端生效。可用修饰键：CommandOrControl、Shift、Alt、Super，普通键如 P / Space。示例：",
    "Desktop only. Modifiers: CommandOrControl, Shift, Alt, Super; keys like P / Space. Example:",
  ],
  "settings.hotkey.error.empty": ["请输入快捷键。", "Enter a shortcut."],
  "settings.hotkey.error.registration": [
    "该快捷键无法注册，请换一个组合键后重试。",
    "This shortcut could not be registered. Try another combination.",
  ],
  "settings.reset": ["恢复默认", "Reset to defaults"],
  "settings.done": ["完成", "Done"],
  "settings.section.data": ["数据", "Data"],
  "settings.export": ["导出数据（复制到剪贴板）", "Export data (copies to clipboard)"],
  "settings.import": ["从剪贴板导入数据", "Import data from clipboard"],
  "settings.import.prompt": [
    "剪贴板不可用，请粘贴备份数据：",
    "Clipboard unavailable — paste your backup:",
  ],

  // toasts
  "toast.exported": ["备份已复制到剪贴板", "Backup copied to clipboard"],
  "toast.taskCompleted": ["已完成「{title}」", "Completed “{title}”"],
  "toast.taskDeleted": ["已删除任务", "Task deleted"],
  "toast.doneCleared": ["已清除 {n} 个已完成任务", "Cleared {n} completed task(s)"],
  "toast.undo": ["撤销", "Undo"],
  "toast.estimateReached": [
    "「{title}」已达到预估的 {n} 个番茄",
    "“{title}” hit its {n}-pomodoro estimate",
  ],
  "toast.markDone": ["标记完成", "Mark done"],
  "toast.undoHint": ["撤销（Ctrl/⌘+Z）", "Undo (Ctrl/⌘+Z)"],
  "toast.copyFailed": ["复制失败，请重试", "Copy failed — please retry"],
  "toast.importFailed": ["导入失败：备份数据无效", "Import failed: invalid backup data"],
  "toast.goalReached": [
    "🎉 太棒了！今日每日目标（{goal} 个番茄）已达成！",
    "🎉 Fantastic! Daily goal of {goal} pomodoro(s) reached!",
  ],

  // phase-complete notifications (native system notification)
  "notif.title": ["专注完成", "Focus complete"],
  "notif.title.break": ["休息结束", "Break complete"],
  "notif.body": ["开始 {next}", "Starting {next}"],

  // noise labels (for the top-bar tooltip)
  "noise.white": ["白噪音", "White"],
  "noise.brown": ["棕噪音", "Brown"],
  "noise.pink": ["粉噪音", "Pink"],
  "noise.rain": ["雨声", "Rain"],
  "noise.waves": ["海浪", "Waves"],
};

const INDEX: Record<Lang, 0 | 1> = { zh: 0, en: 1 };

export function translate(
  lang: Lang,
  key: string,
  params?: Record<string, string | number>
): string {
  const entry = DICT[key];
  const raw = entry ? entry[INDEX[lang]] : key;
  if (!params) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, k: string) =>
    params[k] !== undefined ? String(params[k]) : `{${k}}`
  );
}

export function weekdayLabel(lang: Lang, dayIndex: number): string {
  return translate(lang, `day.${dayIndex}`);
}
