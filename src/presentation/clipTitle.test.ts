import { describe, expect, it } from "vitest";
import { clipTitle } from "./clipTitle";

describe("clipTitle", () => {
  it("keeps titles up to 16 characters as they are", () => {
    expect(clipTitle("写周报")).toBe("写周报");
    expect(clipTitle("a".repeat(16))).toBe("a".repeat(16));
  });

  it("cuts longer titles to 16 characters plus an ellipsis", () => {
    expect(clipTitle("写季度总结报告并发给团队负责人审阅")).toBe(
      "写季度总结报告并发给团队负责人审…"
    );
  });
});
