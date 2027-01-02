import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import story from "../story.json";

import { loadFont } from "@remotion/google-fonts/BeVietnamPro";

// Be Vietnam Pro: font thiết kế riêng cho tiếng Việt, dấu rõ và cân hơn font hệ thống.
const { fontFamily } = loadFont("normal", { weights: ["600", "700", "800", "900"], subsets: ["vietnamese", "latin"] });
loadFont("italic", { weights: ["800"], subsets: ["vietnamese", "latin"] });
export const FONT = `${fontFamily}, -apple-system, Arial, sans-serif`;
const RED = "#B8322C";
const INK = "#2B2233";

/** Logo kênh: story.brand = [dòng 1, dòng 2]; story.brandColor đổi màu (kênh NHÀ NGƯỜI TA, 10/12/2026). Dòng dài thì logo dãn ngang. */
export const Logo: React.FC<{ size?: number }> = ({ size = 74 }) => {
  const b = story.brand as string[];
  const c = (story as { brandColor?: string }).brandColor ?? RED;
  const long = Math.max(...b.map((x) => x.length));
  const w = long > 5 ? size * 1.9 : size;
  return (
    <div
      style={{
        width: w,
        height: size,
        border: `4px solid ${c}`,
        outline: `3px solid ${c}`,
        outlineOffset: 3,
        borderRadius: 8,
        background: c,
        color: "#FBEFDC",
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: size * (long > 5 ? 0.25 : 0.27),
        lineHeight: 1.05,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      {b[0]}
      <br />
      {b[1]}
    </div>
  );
};

/** Thẻ giấy ghi địa danh + một dòng tóm tắt, trượt xuống từ trên. */
export const PlaceCard: React.FC<{ place: string; text: string }> = ({ place, text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 150,
        left: 90,
        right: 90,
        transform: `translateY(${interpolate(s, [0, 1], [-420, 0])}px) rotate(${interpolate(s, [0, 1], [-6, -1.5])}deg)`,
        background: "#F7ECD6",
        border: `4px solid ${INK}`,
        outline: `3px solid #D9A79E`,
        outlineOffset: -18,
        borderRadius: 10,
        padding: "48px 60px 56px",
        boxShadow: "0 18px 0 rgba(0,0,0,0.18)",
        fontFamily: FONT,
        textAlign: "center",
      }}
    >
      <div style={{ color: RED, fontWeight: 800, fontSize: 34, letterSpacing: 6 }}>{place}</div>
      <div style={{ color: INK, fontWeight: 700, fontSize: 41, marginTop: 22, lineHeight: 1.4, whiteSpace: "pre-line", paddingRight: 30 }}>{text}</div>
      <div style={{ position: "absolute", right: 34, bottom: 24, transform: "rotate(-12deg)", opacity: 0.85 }}>
        <Logo size={64} />
      </div>
    </div>
  );
};

/** Băng rôn đỏ kiểu "NĂM THỨ NHẤT", bật ra bằng spring. */
export const Banner: React.FC<{ small: string; big: string }> = ({ small, big }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 10, stiffness: 140 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 200,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        transform: `scale(${s})`,
      }}
    >
      <div
        style={{
          background: RED,
          border: `5px solid ${INK}`,
          borderRadius: 14,
          padding: "22px 70px 26px",
          textAlign: "center",
          fontFamily: FONT,
          color: "#FBEFDC",
          boxShadow: "0 12px 0 rgba(0,0,0,0.22)",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 7 }}>{small}</div>
        <div style={{ fontSize: 86, fontWeight: 900, lineHeight: 1.15, marginTop: 10 }}>{big}</div>
      </div>
    </div>
  );
};

export type CaptionChunk = { text: string; from: number; to: number };

/** Phụ đề cụm ngắn, chữ trắng viền đen; câu nhấn mạnh in nghiêng màu hồng. */
/** dialogue = lời thoại của nhân vật → chữ vàng (lời dẫn chữ trắng). */
export const Captions: React.FC<{ chunks: CaptionChunk[]; emphasis?: boolean; dialogue?: boolean; top?: number }> = ({
  chunks,
  emphasis,
  dialogue,
  top = 1180,
}) => {
  const frame = useCurrentFrame();
  // Trước cụm đầu: chưa hiện gì. Sau cụm cuối: giữ cụm cuối.
  if (!chunks.length || frame < chunks[0].from) return null;
  const current = [...chunks].reverse().find((c) => frame >= c.from) ?? chunks[0];
  const local = frame - current.from;
  const pop = interpolate(local, [0, 4], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fade = interpolate(local, [0, 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 80,
        right: 80,
        textAlign: "center",
        fontFamily: FONT,
        fontWeight: 800,
        fontStyle: emphasis ? "italic" : "normal",
        fontSize: 64,
        lineHeight: 1.22,
        letterSpacing: -0.5,
        color: dialogue ? "#FFE27A" : emphasis ? "#FFC2CD" : "#FFFFFF",
        WebkitTextStroke: `11px ${INK}`,
        paintOrder: "stroke fill",
        textWrap: "balance",
        filter: "drop-shadow(0 5px 0 rgba(0,0,0,0.25))",
        opacity: fade,
        transform: `scale(${pop})`,
      }}
    >
      {current.text}
    </div>
  );
};

/** Màn kết: lời dặn + nút kêu gọi bình luận. */
export const EndCard: React.FC<{ title: string; lesson: string; sub: string; button: string }> = ({
  title,
  lesson,
  sub,
  button,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 16 } });
  const b = spring({ frame: frame - 25, fps, config: { damping: 16 } });
  const c = spring({ frame: frame - 50, fps, config: { damping: 9 } });
  const pulse = 1 + Math.max(0, Math.sin((frame - 60) / 6)) * 0.04;
  return (
    <div style={{ position: "absolute", top: 170, left: 80, right: 80, textAlign: "center", fontFamily: FONT }}>
      <div style={{ display: "flex", justifyContent: "center", opacity: a }}>
        <Logo size={96} />
      </div>
      <div style={{ color: RED, fontWeight: 800, fontSize: 40, letterSpacing: 6, marginTop: 44, opacity: a }}>{title}</div>
      <div style={{ color: INK, fontWeight: 800, fontSize: 58, lineHeight: 1.3, marginTop: 26, opacity: a, whiteSpace: "pre-line" }}>{lesson}</div>
      <div style={{ color: RED, fontWeight: 700, fontSize: 40, lineHeight: 1.45, marginTop: 34, opacity: b, whiteSpace: "pre-line" }}>{sub}</div>
      <div
        style={{
          display: "inline-block",
          marginTop: 60,
          padding: "26px 64px",
          background: RED,
          color: "#FBEFDC",
          border: `5px solid ${INK}`,
          borderRadius: 60,
          fontWeight: 800,
          fontSize: 46,
          transform: `scale(${c * pulse})`,
        }}
      >
        {button}
      </div>
    </div>
  );
};

/** Hạt giấy mịn phủ toàn khung — ảnh nhiễu tĩnh (public/grain.png), rẻ hơn nhiều so với tính nhiễu mỗi khung. */
export const Grain: React.FC = () => (
  <Img
    src={staticFile("grain.png")}
    style={{ position: "absolute", inset: 0, width: 1080, height: 1920, mixBlendMode: "multiply", opacity: 0.16, pointerEvents: "none" }}
  />
);

/** Thẻ tên kênh CANH BA: chữ hiện dần theo ba tiếng mõ (khung 6, 24, 42), kèm khẩu hiệu và tên tập. */
/** part: "PHẦN 1"… cho truyện nhiều phần ("Thư gửi Canh Ba", từ 07/12/2026) */
export const TitleCard: React.FC<{ name: string; tagline?: string; episode?: string; part?: string }> = ({ name, tagline, episode, part }) => {
  const frame = useCurrentFrame();
  const knocks = [6, 24, 42];
  const pulse = knocks.reduce((m, k) => Math.max(m, frame >= k ? Math.exp(-(frame - k) / 5) : 0), 0);
  const shown = knocks.filter((k) => frame >= k).length; // tiếng mõ 1 → chữ đầu, tiếng 2 → chữ sau, tiếng 3 → sáng rực
  const words = name.split(" ");
  const fadeTag = interpolate(frame, [50, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeEp = interpolate(frame, [64, 84], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", fontFamily: FONT }}>
      <div style={{ display: "flex", justifyContent: "center", gap: 40, marginBottom: 30 }}>
        {knocks.map((k, i) => (
          <div key={i} style={{ width: 120, height: 10, borderRadius: 5, background: "#E9B949", opacity: frame >= k ? 1 : 0.15, boxShadow: frame >= k ? "0 0 24px #E9B949" : "none" }} />
        ))}
      </div>
      <div
        style={{
          fontSize: 168,
          fontWeight: 900,
          letterSpacing: 18,
          color: "#F6EED0",
          lineHeight: 1,
          textShadow: `0 0 ${30 + pulse * 60}px rgba(233,185,73,${0.35 + pulse * 0.5})`,
          transform: `scale(${1 + pulse * 0.04})`,
        }}
      >
        {words.map((w, i) => (
          <span key={i} style={{ opacity: shown >= i + 1 ? 1 : 0.08, marginRight: i < words.length - 1 ? 40 : 0 }}>
            {w}
          </span>
        ))}
      </div>
      {tagline && <div style={{ marginTop: 34, fontSize: 52, fontWeight: 700, fontStyle: "italic", color: "#C9B98E", opacity: fadeTag }}>{tagline}</div>}
      {episode && (
        <div style={{ marginTop: 70, fontSize: 64, fontWeight: 800, color: "#F7B6C2", opacity: fadeEp, padding: "0 60px", lineHeight: 1.25 }}>{episode}</div>
      )}
      {part && <div style={{ marginTop: 28, fontSize: 56, fontWeight: 900, letterSpacing: 10, color: "#E9B949", opacity: fadeEp }}>{part}</div>}
    </div>
  );
};

/** Chữ lớn đập giữa màn hình (vd "BA CHỈ VÀNG"): bật từ to xuống, rung nhẹ, viền mực. */
export const BigText: React.FC<{ text: string; top?: number }> = ({ text, top = 520 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 3, fps, config: { damping: 9, stiffness: 180 } });
  const scale = interpolate(s, [0, 1], [2.4, 1]);
  const jolt = frame >= 6 && frame < 14 ? Math.sin(frame * 3) * (14 - frame) : 0;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 40,
        right: 40,
        textAlign: "center",
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: text.length > 12 ? 118 : 150,
        lineHeight: 1.08,
        letterSpacing: 4,
        color: "#FFE9C2",
        WebkitTextStroke: `16px ${INK}`,
        paintOrder: "stroke fill",
        textShadow: `0 0 40px ${RED}`,
        opacity: interpolate(frame, [3, 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        transform: `translateX(${jolt}px) scale(${scale}) rotate(-3deg)`,
        whiteSpace: "pre-line",
      }}
    >
      {text}
    </div>
  );
};

/** Nhãn tên nhân vật (lần đầu nhân vật nói): góc dưới trái, trượt vào. */
export const NameTag: React.FC<{ name: string; role?: string; top?: number }> = ({ name, role, top = 1000 }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [2, 12], [-520, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <div style={{ position: "absolute", top, left: 0, transform: `translateX(${x}px)`, fontFamily: FONT }}>
      <div style={{ background: RED, color: "#FBEFDC", padding: "14px 40px 14px 60px", borderRadius: "0 14px 14px 0", border: `5px solid ${INK}`, borderLeft: "none", boxShadow: "0 10px 0 rgba(0,0,0,0.22)" }}>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: 2 }}>{name}</div>
        {role && <div style={{ fontSize: 30, fontWeight: 700, opacity: 0.9, marginTop: 2 }}>{role}</div>}
      </div>
    </div>
  );
};

/** LỜI MỜI THEO DÕI (luật ở docs/DINH-HUONG-KENH.md mục 000, người làm kênh duyệt 07/12/2026).
 *  Lời nói là chính. Thẻ cuối chỉ là CHỮ NHẮC cho người xem tắt tiếng, cố ý không vẽ thành nút
 *  (người làm kênh: "nhấn chữ đó cũng không theo dõi được"); nút thật nằm trên ứng dụng. */
export const MoiCuoi: React.FC<{ chunks: { text: string; from: number }[] }> = ({ chunks }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 16 } });
  const dong = [
    { text: "Theo dõi Canh Ba", key: "theo dõi", lui: 0 },
    { text: "Cho Canh Ba một lượt thích", key: "thích", lui: 0 },
    { text: "Góp ý ở bình luận", key: "góp ý", lui: 0 },
  ];
  // mỗi dòng hiện đúng lúc giọng đọc tới chữ của nó
  const at = dong.map((d, i) => (chunks.find((c) => c.text.toLowerCase().includes(d.key))?.from ?? 30 + i * 20) + d.lui);
  return (
    <div style={{ position: "absolute", top: 560, left: 70, right: 70, textAlign: "center", fontFamily: FONT }}>
      <div style={{ display: "flex", justifyContent: "center", opacity: a }}>
        <Logo size={110} />
      </div>
      <div style={{ color: "#F6EED0", fontWeight: 800, fontSize: 48, marginTop: 40, opacity: a, textShadow: "0 2px 12px rgba(0,0,0,0.55)" }}>Cảm ơn bạn đã nghe đến canh ba</div>
      <div style={{ width: 120, height: 4, borderRadius: 2, background: "#E9B949", opacity: 0.8 * a, margin: "34px auto 30px" }} />
      {dong.map((d, i) => {
        const s = spring({ frame: frame - at[i], fps, config: { damping: 18 } });
        return (
          <div key={i} style={{ color: "#E9B949", fontWeight: 700, fontSize: 42, lineHeight: 1.75, opacity: Math.min(1, s), transform: `translateY(${(1 - s) * 16}px)`, textShadow: "0 2px 10px rgba(0,0,0,0.6)" }}>
            {d.text}
          </div>
        );
      })}
    </div>
  );
};

/**
 * ẢNH BÌA ở khung đầu video (người làm kênh chốt 09/12/2026): khung 0 là "intro" để Facebook/YouTube
 * lấy luôn làm ảnh đại diện. Giữ nguyên ~0,45 giây rồi mờ đi trong ~0,3 giây; giọng cảnh 1 vẫn chạy bên dưới.
 * Nền: bối cảnh cảnh 1, phủ tối. Chữ: CANH BA · THƯ GỬI CANH BA · TÊN TẬP (to) · câu móc (khung đỏ).
 */
export const COVER_HOLD = 14;
export const COVER_OUT = 5;
export const CoverCard: React.FC<{ title: string; hook?: string; label?: string; note?: string; /** đỉnh tên tập (mặc định 640) và câu móc (1330); đặt thấp khi mặt nhân vật ở nửa trên ảnh bìa */ titleTop?: number; hookTop?: number; bo?: "duoi" | "sang"; children?: React.ReactNode }> = ({ title, hook, label = "THƯ GỬI CANH BA", note, titleTop = 640, hookTop = 1330, bo, children }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [COVER_HOLD, COVER_HOLD + COVER_OUT], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (o <= 0) return null;
  const t = title.toUpperCase();
  // "sang" (kênh kiến thức): giữ nguyên màu hình, chỉ có logo và tên tập chữ vàng ở nửa dưới
  if (bo === "sang")
    return (
      <AbsoluteFill style={{ opacity: o, fontFamily: FONT }}>
        {children}
        <div style={{ position: "absolute", top: 1170, left: 40, right: 40, textAlign: "center", fontSize: 132, fontWeight: 900, lineHeight: 1.1, letterSpacing: 2, color: "#FFE14D", whiteSpace: "pre-line", WebkitTextStroke: "30px #2B1F2E", paintOrder: "stroke fill", transform: "rotate(-3deg)", filter: "drop-shadow(0 14px 0 rgba(0,0,0,0.3))" }}>{t}</div>
      </AbsoluteFill>
    );
  const duoi = bo === "duoi"; // bố cục "duoi": hình là chính, tên tập và câu mồi dồn xuống nửa dưới (để lộ mặt người)
  const size = duoi ? 92 : t.length > 22 ? 124 : t.length > 14 ? 146 : 172;
  return (
    <AbsoluteFill style={{ opacity: o, fontFamily: FONT, background: "#120c16" }}>
      {children && <AbsoluteFill style={duoi ? undefined : { transform: "scale(1.12)", transformOrigin: "50% 62%" }}>{children}</AbsoluteFill>}
      <AbsoluteFill style={{ background: duoi ? "linear-gradient(180deg, rgba(12,8,16,0.72) 0%, rgba(12,8,16,0.1) 24%, rgba(12,8,16,0) 52%, rgba(12,8,16,0.82) 70%, rgba(12,8,16,0.94) 100%)" : titleTop > 800 ? "linear-gradient(180deg, rgba(12,8,16,0.62) 0%, rgba(12,8,16,0.06) 26%, rgba(12,8,16,0.1) 46%, rgba(12,8,16,0.6) 70%, rgba(12,8,16,0.9) 100%)" : "linear-gradient(180deg, rgba(12,8,16,0.78) 0%, rgba(12,8,16,0.42) 38%, rgba(12,8,16,0.5) 62%, rgba(12,8,16,0.88) 100%)" }} />
      {titleTop > 800 ? (
        // mặt nhân vật ở nửa trên: logo và nhãn nép một hàng sát đỉnh, không che mặt
        <div style={{ position: "absolute", top: 64, left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 28 }}>
          <Logo size={96} />
          <div style={{ color: "#E9B949", fontSize: 42, fontWeight: 900, letterSpacing: 9, textShadow: "0 2px 14px rgba(0,0,0,0.8)" }}>{label}</div>
        </div>
      ) : (
        <div style={{ position: "absolute", top: duoi ? 90 : 150, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Logo size={150} />
          <div style={{ marginTop: 34, color: "#E9B949", fontSize: 50, fontWeight: 900, letterSpacing: 12, textShadow: "0 2px 14px rgba(0,0,0,0.7)" }}>{label}</div>
          <div style={{ width: 160, height: 6, borderRadius: 3, background: "#E9B949", marginTop: 26 }} />
        </div>
      )}
      <div
        style={{
          position: "absolute", top: duoi ? 1150 : titleTop, left: 50, right: 50, textAlign: "center",
          fontSize: size, fontWeight: 900, lineHeight: 1.08, letterSpacing: 3, color: "#FFF1D6", whiteSpace: "pre-line",
          WebkitTextStroke: `18px ${INK}`, paintOrder: "stroke fill", textShadow: `0 0 50px ${RED}`,
        }}
      >
        {t}
      </div>
      {hook && (
        <div style={{ position: "absolute", top: duoi ? 1492 : hookTop, left: 70, right: 70, display: "flex", justifyContent: "center" }}>
          <div
            style={{
              background: RED, color: "#FBEFDC", border: `6px solid ${INK}`, borderRadius: 18, padding: "22px 40px",
              fontSize: hook.length > 40 ? 54 : 64, fontWeight: 900, lineHeight: 1.18, textAlign: "center",
              whiteSpace: "pre-line", transform: "rotate(-2deg)", boxShadow: "0 14px 0 rgba(0,0,0,0.3)",
            }}
          >
            {hook}
          </div>
        </div>
      )}
      {note && (
        <div style={{ position: "absolute", bottom: 120, left: 0, right: 0, textAlign: "center", color: "#F2EAD4", fontSize: 34, fontWeight: 700, opacity: 0.85 }}>{note}</div>
      )}
    </AbsoluteFill>
  );
};
