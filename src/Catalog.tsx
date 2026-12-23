import React from "react";
import { AbsoluteFill } from "remotion";
import { BACKGROUNDS, Background } from "./library/registry";
import { Character, EXPRESSIONS, POSES } from "./library/Character";
import { CAST, PRESETS, UNIVERSE, withCostume } from "./library/cast";
import storyJson from "./story.json";
import { FONT } from "./library/Overlays";

/** Ảnh danh mục toàn bộ thư viện — để xem trước khi chọn chủ đề / viết kịch bản. */
const TILE_W = 370;
const TILE_H = 658;
const label = { fontFamily: FONT, color: "#2B2233", textAlign: "center" as const };

const tiles: { id: string; variant?: string }[] = Object.keys(BACKGROUNDS).flatMap((id) => {
  const d = BACKGROUNDS[id];
  const extra = [...Object.keys(d.variants ?? {}).filter((v) => v !== "plank" && v !== "carved"), ...(d.outdoor && id === "villageRoad" ? ["night"] : [])];
  return [{ id } as { id: string; variant?: string }, ...extra.map((variant) => ({ id, variant }))].filter((t) => !(t.id === "workshopNight" && !t.variant));
});

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div style={{ marginBottom: 60 }}>
    <div style={{ ...label, textAlign: "left", fontSize: 54, fontWeight: 900, color: "#B8322C", margin: "0 0 24px" }}>{title}</div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>{children}</div>
  </div>
);

const Fig: React.FC<{ w: number; h: number; caption: string; sub?: string; children: React.ReactNode }> = ({ w, h, caption, sub, children }) => (
  <div style={{ width: w }}>
    <div style={{ width: w, height: h, overflow: "hidden", borderRadius: 14, border: "4px solid #2B2233", position: "relative", background: "#F3E9D4" }}>
      {children}
    </div>
    <div style={{ ...label, fontSize: 30, fontWeight: 800, marginTop: 10 }}>{caption}</div>
    {sub && <div style={{ ...label, fontSize: 24, fontWeight: 600, opacity: 0.7 }}>{sub}</div>}
  </div>
);

export const Catalog: React.FC = () => (
  <AbsoluteFill style={{ background: "#EBDDBE", padding: 60 }}>
    <div style={{ ...label, textAlign: "left", fontSize: 80, fontWeight: 900, marginBottom: 40 }}>Thư viện hình — kiểu hình phẳng</div>

    <Section title={`Bối cảnh (${Object.keys(BACKGROUNDS).length}) và biến thể`}>
      {tiles.map((t) => (
        <Fig key={`${t.id}-${t.variant}`} w={TILE_W} h={TILE_H} caption={t.id} sub={t.variant ? `variant: ${t.variant}` : BACKGROUNDS[t.id].label.split(":")[0]}>
          <div style={{ width: 1080, height: 1920, transform: `scale(${TILE_W / 1080})`, transformOrigin: "0 0" }}>
            <Background id={t.id} variant={t.variant} />
          </div>
        </Fig>
      ))}
    </Section>

    <Section title={`Nhân vật mẫu (${Object.keys(PRESETS).length})`}>
      {Object.entries(PRESETS).map(([id, look]) => (
        <Fig key={id} w={240} h={420} caption={id} sub={look.label}>
          <div style={{ position: "absolute", left: 20, top: 20, width: 200, height: 400 }}>
            <Character look={look} expression="happy" pose="idle" />
          </div>
        </Fig>
      ))}
    </Section>

    <Section title="Biểu cảm (expression)">
      {Object.keys(EXPRESSIONS).map((e) => (
        <Fig key={e} w={300} h={300} caption={e} sub={EXPRESSIONS[e as keyof typeof EXPRESSIONS]}>
          <div style={{ position: "absolute", left: 25, top: 20, width: 250, height: 500 }}>
            <Character look={PRESETS.youngMan} expression={e as keyof typeof EXPRESSIONS} pose="idle" />
          </div>
        </Fig>
      ))}
    </Section>

    <Section title="Tư thế (pose)">
      {Object.keys(POSES).map((p) => (
        <Fig key={p} w={260} h={440} caption={p} sub={POSES[p as keyof typeof POSES]}>
          <div style={{ position: "absolute", left: 30, top: 30, width: 200, height: 400 }}>
            <Character look={{ ...PRESETS.craftsman, prop: "chisel" }} expression="neutral" pose={p as keyof typeof POSES} />
          </div>
        </Fig>
      ))}
    </Section>
  </AbsoluteFill>
);

/** Ảnh dàn nhân vật Làng Đồng Mây + ví dụ nhập vai bằng trang phục. */
const ROLEPLAY: { who: string; costume: string; note: string }[] = [
  { who: "su", costume: "tuong", note: "Su đóng Thánh Gióng" },
  { who: "boLuc", costume: "thanNui", note: "Bố Lực đóng Sơn Tinh" },
  { who: "anhTung", costume: "thanNuoc", note: "Anh Tùng đóng Thủy Tinh" },
  { who: "coHanh", costume: "congChua", note: "Cô Hạnh đóng Mỵ Nương" },
  { who: "ongDo", costume: "vua", note: "Ông đồ đóng vua Hùng" },
  { who: "coHanh", costume: "tienNu", note: "Cô Hạnh đóng tiên nữ" },
  { who: "baNhan", costume: "giaDongDo", note: "Bà Nhàn hầu giá Mẫu (đỏ)" },
  { who: "coHanh", costume: "giaDongXanh", note: "Cô Hạnh, áo ngự xanh" },
  { who: "coHanh", costume: "giaDongTrang", note: "Cô Hạnh, áo ngự trắng" },
  { who: "anhTung", costume: "giaDongVang", note: "Áo ngự vàng (giá Ông Hoàng)" },
  { who: "meThao", costume: "aoTang", note: "Mẹ Thảo để tang" },
  { who: "bacTuDo", costume: "hon", note: "Bác Tư thành hồn ma" },
];

/** Dàn nhân vật riêng của truyện đang dựng (cast trong src/story.json) — để duyệt trước khi dựng. */
const STORY_CAST = Object.keys((storyJson as unknown as { cast?: Record<string, unknown> }).cast ?? {});

export const CastSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#EBDDBE", padding: 60 }}>
    {STORY_CAST.length > 0 && (
      <Section title={`Nhân vật truyện đang dựng: ${(storyJson as { title?: string }).title ?? ""}`}>
        {STORY_CAST.map((id, i) => (
          <Fig key={id} w={430} h={760} caption={id}>
            <div style={{ position: "absolute", left: 15, top: 20, width: 400, height: 720, background: CAST[id].pale ? "#2B3550" : undefined }}>
              <Character look={CAST[id]} expression="neutral" pose={CAST[id].prop && CAST[id].prop !== "none" ? "hold" : "idle"} seed={i} />
            </div>
          </Fig>
        ))}
        {([["lanNho", "surprised", "scared", "sợ, che mặt"], ["lanNho", "cry", "sit", "khóc, ngồi"], ["hang", "happy", "hold", "cười"], ["hangMa", "surprised", "point", "giơ tay"], ["bo", "sad", "sit", "buồn, ngồi"], ["me", "cry", "hug", "khóc, ôm"]] as const).filter(([id]) => CAST[id]).map(([id, ex, po, note], i) => (
          <Fig key={`b${i}`} w={430} h={760} caption={`${id} (${note})`}>
            <div style={{ position: "absolute", left: 15, top: 20, width: 400, height: 720, background: CAST[id].pale ? "#2B3550" : undefined }}>
              <Character look={CAST[id]} expression={ex} pose={po} seed={i + 9} />
            </div>
          </Fig>
        ))}
      </Section>
    )}
    <div style={{ ...label, textAlign: "left", fontSize: 80, fontWeight: 900, marginBottom: 40 }}>Dàn nhân vật Làng Đồng Mây</div>
    <Section title="Nhân vật cố định">
      {Object.entries(UNIVERSE).map(([id, look], i) => (
        <Fig key={id} w={270} h={460} caption={id} sub={look.label}>
          <div style={{ position: "absolute", left: 35, top: 40, width: 200, height: 400, background: look.ghost ? "#2B3550" : undefined }}>
            <Character look={look} expression={id === "thayHung" || id === "baHoToan" || id === "baBaCan" ? "determined" : id === "maLua" ? "sad" : "happy"} pose={look.prop && look.prop !== "chisel" ? "hold" : "idle"} seed={i} />
          </div>
        </Fig>
      ))}
    </Section>
    <Section title="Nhập vai bằng trang phục (sự tích, hầu đồng, tang, hồn ma)">
      {ROLEPLAY.map((r, i) => (
        <Fig key={i} w={270} h={460} caption={r.costume} sub={r.note}>
          <div style={{ position: "absolute", left: 35, top: 40, width: 200, height: 400 }}>
            <Character look={withCostume(UNIVERSE[r.who], r.costume)} expression="happy" pose="hold" seed={i} />
          </div>
        </Fig>
      ))}
    </Section>
  </AbsoluteFill>
);
