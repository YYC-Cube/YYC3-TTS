import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import App from "../src/App";

describe("TTS 语音房间首屏渲染", () => {
  const html = renderToStaticMarkup(<App />);

  it("渲染品牌标识与双视图导航", () => {
    expect(html).toContain("파동");
    expect(html).toContain('aria-label="화면 이동"');
    expect(html).toContain("내 통방");
    expect(html).toContain("서버 탐색");
    expect(html).toContain('aria-current="page"');
  });

  it("渲染核心工具与无障碍标签", () => {
    for (const label of ["마이크 끄기", "손들기", "친구 초대", "리액션", "음악", "공유", "서버 설정", "내 프로필"]) {
      expect(html).toContain(`aria-label="${label}"`);
    }
    expect(html).toContain("aria-hidden=\"true\"");
  });

  it("渲染首屏房间与种子聊天内容", () => {
    expect(html).toContain("새벽 감성 통방");
    expect(html).toContain("음성 연결됨");
    expect(html).toContain("다들 안녕하세요!");
    expect(html).toContain("오늘 분위기 좋다.");
  });

  it("图标与按钮结构完整", () => {
    expect(html).toMatch(/<svg[^>]*viewBox="0 0 24 24"/);
    expect(html).toMatch(/<button[^>]*type="button"/);
    expect(html).not.toContain("undefined");
  });
});
