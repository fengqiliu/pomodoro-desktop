import { createElement, useState } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Task } from "../../domain/tasks";
import { preferenceStore, safeStorage } from "../../infrastructure/storage";
import { useTaskList } from "./useTaskList";
import type { ToastAction } from "./useToast";

type TaskListHook = ReturnType<typeof useTaskList>;

const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

function stubContainer() {
  const noop = () => {};
  const ownerDocument = { addEventListener: noop, removeEventListener: noop };
  return {
    nodeType: 1,
    tagName: "DIV",
    ownerDocument,
    addEventListener: noop,
    removeEventListener: noop,
  } as unknown as Element;
}

function Harness({
  initialTasks,
  expose,
  onToast,
}: {
  initialTasks: Task[];
  expose: (h: TaskListHook) => void;
  onToast?: (key: string, action?: ToastAction, params?: Record<string, string | number>) => void;
}) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  expose(useTaskList({ tasks, setTasks, showToast: onToast }));
  return null;
}

describe("useTaskList — persistence and quick completion", () => {
  let root: ReturnType<typeof createRoot>;
  let hook: TaskListHook;

  beforeEach(() => {
    safeStorage.clearMemory();
    vi.stubGlobal("window", { event: undefined, HTMLIFrameElement: class {} });
    root = createRoot(stubContainer());
  });

  afterEach(async () => {
    root.unmount();
    await settle();
    safeStorage.clearMemory();
    vi.unstubAllGlobals();
  });

  it("restores activeTaskId when the task exists and drops stale IDs", async () => {
    preferenceStore.setActiveTaskId("t2");
    const tasks: Task[] = [
      { id: "t1", title: "Task 1", done: false, pomodoros: 0 },
      { id: "t2", title: "Task 2", done: false, pomodoros: 1 },
    ];
    root.render(createElement(Harness, { initialTasks: tasks, expose: (h) => (hook = h) }));
    await settle();
    expect(hook.activeTaskId).toBe("t2");
    expect(hook.activeTask?.id).toBe("t2");

    // Mount with a stale stored ID -> cleared to null
    root.unmount();
    await settle();
    preferenceStore.setActiveTaskId("missing-id");
    root = createRoot(stubContainer());
    root.render(createElement(Harness, { initialTasks: tasks, expose: (h) => (hook = h) }));
    await settle();
    expect(hook.activeTaskId).toBeNull();
    expect(preferenceStore.getActiveTaskId()).toBeNull();
  });

  it("persists activeTaskId changes and supports undoable completeActiveTask", async () => {
    let lastAction: ToastAction | undefined;
    let lastToastKey: string | undefined;
    const tasks: Task[] = [{ id: "t1", title: "Write tests", done: false, pomodoros: 2 }];

    root.render(
      createElement(Harness, {
        initialTasks: tasks,
        expose: (h) => (hook = h),
        onToast: (key, action) => {
          lastToastKey = key;
          lastAction = action;
        },
      })
    );
    await settle();

    hook.setActiveTaskId("t1");
    await settle();
    expect(preferenceStore.getActiveTaskId()).toBe("t1");
    expect(hook.activeTask?.title).toBe("Write tests");

    hook.completeActiveTask();
    await settle();
    expect(hook.activeTask).toBeNull();
    expect(lastToastKey).toBe("toast.taskCompleted");
    expect(lastAction?.isUndo).toBe(true);

    // Undo restores the task as active again
    lastAction?.onAction();
    await settle();
    expect(hook.activeTask?.id).toBe("t1");
    expect(hook.activeTask?.done).toBe(false);
  });
});
