import React from "react";
import { AbsoluteFill } from "remotion";
import { BrandBg } from "./Brand";
import { FONT } from "./library/Overlays";

/* Lớp chữ cho bản Reels 60–90 giây (scripts/cat-reel.mjs ghép lên video đã render).
 * ReelHook: chữ móc 2 dòng ở đầu khung, nền trong suốt, nằm suốt Reels (người vào giữa chừng vẫn biết chuyện gì).
 * ReelEnd: màn kết 3 giây "Xem trọn tập trên trang". */

export type ReelHookProps = { l1: string; l2: string };

export const ReelHook: React.FC<ReelHookProps> = ({ l1, l2 }) => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 560, background: "linear-gradient(180deg, rgba(3,5,13,0.92) 0%, rgba(3,5,13,0.75) 60%, rgba(3,5,13,0) 100%)" }} />
    <div style={{ position: "absolute", top: 150, left: 50, right: 50, textAlign: "center", lineHeight: 1.12 }}>
      <div
        style={{
          fontSize: 86,
          textWrap: "balance",
          fontWeight: 900,
          color: "#FFE9A8",
          WebkitTextStroke: "3px #2A1406",
          paintOrder: "stroke fill",
          textShadow: "0 5px 0 #140803, 0 0 24px rgba(0,0,0,0.9)",
        }}
      >
        {l1}
      </div>
      <div style={{ marginTop: 14, fontSize: 56, fontWeight: 900, textWrap: "balance", color: "#FF6A4A", textShadow: "0 4px 0 #2A0505, 0 0 20px rgba(0,0,0,0.9)" }}>{l2}</div>
    </div>
  </AbsoluteFill>
);

export type ReelEndProps = { title: string };

export const ReelEnd: React.FC<ReelEndProps> = ({ title }) => (
  <AbsoluteFill style={{ fontFamily: FONT, background: "#03050D" }}>
    <BrandBg w={1080} h={1920} />
    <div style={{ position: "absolute", top: 640, left: 60, right: 60, textAlign: "center" }}>
      <div style={{ fontSize: 58, fontWeight: 800, color: "#F6EED0", textShadow: "0 3px 0 #000, 0 0 18px #000" }}>Còn tiếp trong tập đầy đủ</div>
      <div
        style={{
          marginTop: 26,
          fontSize: 92,
          textWrap: "balance",
          fontWeight: 900,
          lineHeight: 1.08,
          color: "#FFE9A8",
          WebkitTextStroke: "4px #2A1406",
          paintOrder: "stroke fill",
          textShadow: "0 6px 0 #140803, 0 0 30px rgba(0,0,0,0.9)",
        }}
      >
        {title}
      </div>
      <div style={{ marginTop: 60, display: "inline-block", padding: "26px 54px", borderRadius: 60, background: "#C9372C", fontSize: 54, fontWeight: 900, color: "#FFF4E0", boxShadow: "0 0 40px rgba(201,55,44,0.7)" }}>
        👉 Xem trọn tập trên trang
      </div>
      <div style={{ marginTop: 40, fontSize: 50, fontWeight: 800, color: "#E9B949" }}>Bấm theo dõi CANH BA 🌙</div>
    </div>
  </AbsoluteFill>
);
