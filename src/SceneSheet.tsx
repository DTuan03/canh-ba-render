import React from "react";
import { AbsoluteFill, Freeze } from "remotion";
import story from "./story.json";
import timings from "./timings.json";
import { Scene, type SceneData } from "./Story";
import { FONT } from "./library/Overlays";

/** Tờ soát: 16 cảnh đứng yên (ở 60% mỗi cảnh) trên một ảnh — soát cả tập mà không phải render video. */
export const PER_SHEET = 16;
const W = 270;
const H = 480;
export const SceneSheet: React.FC<{ page: number; /** soát chuyển động: danh sách [số cảnh từ 0, khung trong cảnh] thay cho cả trang */ khung?: [number, number][] }> = ({ page, khung }) => {
  const first = page * PER_SHEET;
  const items = (khung ? khung.map(([i]) => story.scenes[i]) : story.scenes.slice(first, first + PER_SHEET)) as SceneData[];
  return (
    <AbsoluteFill style={{ background: "#111", display: "flex", flexWrap: "wrap", alignContent: "flex-start" }}>
      {items.map((scene, k) => {
        const i = khung ? khung[k][0] : first + k;
        const t = timings.scenes[i];
        return (
          <div key={i} style={{ width: W, height: H, position: "relative", overflow: "hidden", border: "1px solid #000" }}>
            <div style={{ width: 1080, height: 1920, transform: `scale(${W / 1080})`, transformOrigin: "0 0", position: "relative" }}>
              <Freeze frame={khung ? khung[k][1] : Math.floor(t.durationInFrames * 0.6)}>
                <Scene scene={scene} timing={t} />
              </Freeze>
            </div>
            <div style={{ position: "absolute", top: 4, left: 4, background: "#000a", color: "#ff0", fontFamily: FONT, fontWeight: 800, fontSize: 22, padding: "0 6px" }}>
              {khung ? `${i + 1}·${khung[k][1]}` : i + 1}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
