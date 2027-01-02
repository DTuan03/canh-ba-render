import React from "react";
import { AbsoluteFill } from "remotion";
import { Foreground } from "./library/Foreground";
import { CLOSEUP_AFF, CLOSEUP_AFF_LABELS } from "./library/DoAff";
import { Background } from "./library/registry";

/** Bảng soát đồ vật aff đợt 2: 5 cận cảnh + 1 cảnh đền bà Mến có đèn dầu, ấm chén đặt góc (npx remotion still src/index.ts DoAffSheet out/kiem-tra/do-aff.png --scale=0.4) */
const Cell: React.FC<{ x: number; y: number; title: string; children: React.ReactNode }> = ({ x, y, title, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 1080, height: 1920, overflow: "hidden", background: "#000" }}>
    {children}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 16, background: "rgba(0,0,0,0.7)", color: "#fff", fontFamily: "Be Vietnam Pro, sans-serif", fontSize: 34 }}>{title}</div>
  </div>
);

export const DoAffSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#222" }}>
    {CLOSEUP_AFF.map((k, i) => (
      <Cell key={k} x={(i % 3) * 1100} y={Math.floor(i / 3) * 1940} title={`closeupAff · ${k}: ${CLOSEUP_AFF_LABELS[k]}`}>
        <Background id="closeupAff" variant={k} />
      </Cell>
    ))}
    <Cell x={2 * 1100} y={1940} title="denBaMenTrong + front: denDau@1700 amChenL@1740">
      <Background id="denBaMenTrong" />
      <Foreground spec="denDau@1700 amChenL@1740" />
    </Cell>
  </AbsoluteFill>
);
