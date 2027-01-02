import React from "react";
import { AbsoluteFill } from "remotion";
import { Character, CharacterLook, Expression, Pose } from "./library/Character";
import { PRESETS, UNIVERSE, withCostume } from "./library/cast";
import { FONT } from "./library/Overlays";
import conDau from "./nhan-vat-thu-cast.json"; // chép từ stories/mau-thoai-con-dau (stories/ không lên repo render)

/** Ảnh so nhân vật kiểu 1 mới (mặc định) với kiểu 1 cũ (k1cu). Chỉ để duyệt, không dùng trong video. */
type Entry = CharacterLook & { base?: string; costume?: string; voice?: unknown };
const RAW = (conDau as unknown as { cast: Record<string, Entry> }).cast;
const build = () => {
  const BASES: Record<string, CharacterLook> = { ...PRESETS, ...UNIVERSE };
  const C: Record<string, CharacterLook> = Object.fromEntries(
  Object.entries(RAW).map(([id, { base, costume, voice: _v, ...over }]) => [
    id,
    withCostume({ ...(BASES[base ?? id] ?? BASES.youngMan), ...Object.fromEntries(Object.entries(over).map(([k, v]) => [k, v === null ? undefined : v])) } as CharacterLook, costume),
  ]),
);
  const strip = (l: CharacterLook): CharacterLook => {
  const { style: _s, ...rest } = l;
  return rest;
};
  const MAU: [string, CharacterLook][] = [
  ["Duyên (cô gái)", C.duyen],
  ["Quang (thợ điện)", C.quang],
  ["Bà Hòa (mẹ chồng)", C.baHoaHoa],
  ["Cô Tuyết (thủ nhang)", C.coTuyet],
  ["Cung văn", C.cungVan],
  ["Bà cô trong họ", C.baHo],
  ["Ông cụ áo the", C.dan4],
  ["Bé Duyên (ướt)", C.beDuyen],
  ["Ông đồ", BASES.ongDo],
  ["Bé trai", BASES.boy],
  ["Sư", BASES.monk],
  ["Hồn ma", withCostume(BASES.youngWoman, "hon")],
].map(([n, l]) => [n as string, strip(l as CharacterLook)]);

  return { C, MAU };
};

const lb = { fontFamily: FONT, color: "#2B2233", textAlign: "center" as const };
const Box: React.FC<{ w: number; h: number; t?: string; dark?: boolean; children: React.ReactNode }> = ({ w, h, t, dark, children }) => (
  <div style={{ width: w }}>
    <div style={{ width: w, height: h, position: "relative", borderRadius: 12, border: "3px solid #2B2233", background: dark ? "#2B3550" : "#F3E9D4", overflow: "hidden" }}>{children}</div>
    {t && <div style={{ ...lb, fontSize: 26, fontWeight: 800, marginTop: 6 }}>{t}</div>}
  </div>
);
const Fig: React.FC<{ look: CharacterLook; ex?: Expression; po?: Pose; seed?: number; w: number; h: number; talk?: boolean }> = ({ look, ex = "neutral", po, seed = 0, w, h, talk }) => (
  <div style={{ position: "absolute", left: (w - h / 2) / 2, top: 10, width: h / 2, height: h - 20 }}>
    <Character look={look} expression={ex} pose={po ?? (look.prop && look.prop !== "none" ? "hold" : "idle")} seed={seed} talk={talk} />
  </div>
);

export const NhanVatThu: React.FC = () => {
  const { C, MAU } = build();
  return (
  <AbsoluteFill style={{ background: "#EBDDBE", padding: 50 }}>
    <div style={{ ...lb, textAlign: "left", fontSize: 64, fontWeight: 900, marginBottom: 10 }}>Nhân vật kiểu 1 mới (đã chốt 08/12/2026)</div>
    <div style={{ ...lb, textAlign: "left", fontSize: 32, marginBottom: 30, opacity: 0.8 }}>Mỗi ô: trái kiểu 1 cũ (k1cu) · phải kiểu 1 mới (mặc định từ 08/12/2026)</div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 26 }}>
      {MAU.map(([n, l], i) => (
        <Box key={n} w={560} h={580} t={n} dark={!!l.ghost}>
          {[{ ...l, style: "k1cu" }, l].map((lk, k) => (
            <div key={k} style={{ position: "absolute", left: k * 280, top: 0, width: 280, height: 580, borderLeft: k ? "2px dashed #2B223355" : undefined }}>
              <Fig look={lk as CharacterLook} w={280} h={560} seed={i} />
            </div>
          ))}
        </Box>
      ))}
    </div>
    <div style={{ ...lb, textAlign: "left", fontSize: 44, fontWeight: 900, margin: "40px 0 20px", color: "#B8322C" }}>Bản mới: biểu cảm</div>
    <div style={{ display: "flex", gap: 20 }}>
      {(["neutral", "happy", "sad", "cry", "surprised", "angry", "determined"] as Expression[]).map((ex, i) => (
        <Box key={ex} w={320} h={330} t={ex}>
          <div style={{ position: "absolute", left: 10, top: 10, width: 300, height: 600 }}>
            <Character look={C.duyen} expression={ex} pose="idle" seed={i} />
          </div>
        </Box>
      ))}
    </div>
    <div style={{ ...lb, textAlign: "left", fontSize: 44, fontWeight: 900, margin: "40px 0 20px", color: "#B8322C" }}>Bản mới: tư thế</div>
    <div style={{ display: "flex", gap: 20 }}>
      {(["point", "wave", "hug", "scared", "kneel", "sit", "spread"] as Pose[]).map((po, i) => (
        <Box key={po} w={320} h={560} t={po}>
          <Fig look={i % 2 ? C.baHoa : C.quang} po={po} w={320} h={560} seed={i} ex={po === "scared" ? "surprised" : "neutral"} />
        </Box>
      ))}
    </div>
  </AbsoluteFill>
);
};
