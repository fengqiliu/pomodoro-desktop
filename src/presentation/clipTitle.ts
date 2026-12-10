// Task titles shown inside a one-line toast are cut short so they cannot
// overflow it; the full title stays in the task list.
const TOAST_TITLE_MAX = 16;

export function clipTitle(title: string): string {
  return title.length > TOAST_TITLE_MAX ? `${title.slice(0, TOAST_TITLE_MAX)}…` : title;
}
