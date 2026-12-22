// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe("TTS 语音房间交互", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(async () => {
    window.scrollTo = vi.fn();
    HTMLDialogElement.prototype.showModal = vi.fn();
    HTMLDialogElement.prototype.close = vi.fn();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => root.render(<App />));
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.useRealTimers();
  });

  const byLabel = (label: string) => {
    const el = container.querySelector(`[aria-label="${label}"]`);
    if (!el) throw new Error(`missing aria-label=${label}`);
    return el as HTMLElement;
  };
  const byText = (text: string) => {
    const el = Array.from(container.querySelectorAll("button, span, h2")).find((n) => n.textContent?.trim() === text);
    if (!el) throw new Error(`missing text=${text}`);
    return el as HTMLElement;
  };

  it("切换视图到 서버 탐색 并更新 aria-current", async () => {
    expect(byText("내 통방").getAttribute("aria-current")).toBe("page");
    await act(async () => byText("서버 탐색").click());
    expect(byText("서버 탐색").getAttribute("aria-current")).toBe("page");
    expect(container.textContent).toContain("새벽 감성 통방");
  });

  it("静音与举手切换状态并弹出提示", async () => {
    await act(async () => byLabel("마이크 끄기").click());
    expect(byLabel("마이크 켜기")).toBeTruthy();
    await act(async () => byLabel("손들기").click());
    expect(container.textContent).toContain("손을 들었어요.");
    expect(byLabel("손 내리기").getAttribute("aria-pressed")).toBe("true");
  });

  it("打开邀请弹窗与语言设置弹窗", async () => {
    await act(async () => byLabel("친구 초대").click());
    expect(container.querySelector("dialog")?.getAttribute("aria-labelledby")).toBe("dialog-title");
    expect(container.textContent).toContain("친구 초대");
    await act(async () => byLabel("닫기").click());
    await act(async () => byLabel("서버 설정").click());
    expect(container.textContent).toContain("언어 및 서버 종류");
  });

  it("发送聊天消息并追加到消息列表", async () => {
    const input = container.querySelector<HTMLInputElement>('input[aria-label="메시지 입력"]');
    expect(input).toBeTruthy();
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    await act(async () => {
      setter.call(input!, "새 메시지 테스트");
      input!.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await act(async () => byLabel("메시지 전송").click());
    expect(container.textContent).toContain("새 메시지 테스트");
  });
});
