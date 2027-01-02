import React from "react";
import {
  AbsoluteFill,
  Img,
  Easing,
  Html5Audio,
  getRemotionEnvironment,
  Sequence,
  Series,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import story from "./story.json";
import timings from "./timings.json";
import { Background } from "./library/registry";
import { Character, type Expression, type Pose } from "./library/Character";
import { CAST, CastContext, withCostume } from "./library/cast";
import { CAMERA } from "./library/camera";
import { Foreground } from "./library/Foreground";
import { CanhContext } from "./library/kt/nhip";
import { Banner, BigText, Captions, CoverCard, EndCard, FONT, Grain, Logo, MoiCuoi, NameTag, PlaceCard, TitleCard } from "./library/Overlays";

/**
 * Âm thanh chỉ phát khi XEM TRƯỚC (Studio). Khi RENDER, hình được xuất không tiếng rồi
 * scripts/mix-audio.mjs trộn toàn bộ âm thanh và ghép vào — nhanh hơn nhiều với video dài
 * (trình duyệt không phải tua hàng trăm file âm thanh ở mỗi khung hình).
 */
const PreviewAudio: React.FC<React.ComponentProps<typeof Html5Audio>> = (props) =>
  getRemotionEnvironment().isRendering ? null : <Html5Audio {...props} />;

type Actor = {
  who: string;
  x: number;
  size: number;
  y?: number;
  expression: Expression;
  pose: Pose;
  flip?: boolean;
  talk?: boolean;
  costume?: string;
  back?: boolean;
  enter?: "walk";
  /** nằm / ngất: xoay ngang, đầu về phía trái */
  lie?: boolean;
  /** đứng ngập nước: phần thân dưới bị nước che (0.5 = ngập nửa người, tính từ chân) */
  wade?: number;
  /** mặt mệt, sợ, bị ám trong cảnh này: quầng thâm + bóng nửa mặt (kiểu "kd2"; vai có "tham" trong cast thì luôn có) */
  tham?: boolean;
};

// Âm lượng hiệu ứng khi xem trước, giữ khớp với SFX_VOL trong scripts/mix-audio.mjs.
const SFX_VOL: Record<string, number> = { choi: 0.6, choiDai: 0.6, choiMot: 0.7, choiGo: 0.8, leLe: 0.7, bimBip: 0.75, donGanh: 0.8, thungDo: 0.9, kenTrong: 0.6, crack: 0.8, chime: 0.45, heartbeat: 0.9, whoosh: 0.7, wind: 0.6, splash: 0.9, underwater: 0.7, radio: 0.35, mo3: 0.9, ga: 0.6, phach: 0.9, khoa: 0.8, clatter: 0.8, frogs: 0.5, coi: 0.75, dep: 0.7, goCoc: 0.9, goDon: 0.9, mua: 0.55, duaBat: 0.85, giotNuoc: 0.8, chuongDong: 0.75, xeKhach: 0.5, tat: 0.8, xeo: 0.55, xeoNam: 0.55, nuocVo: 0.45, danNguyet: 0.6, congKet: 0.7, chayLua: 0.6, trongHoi: 0.5, latSo: 0.5, cho: 0.45 };

export type SceneData = {
  bg: string;
  variant?: string;
  camera: string;
  actors: Actor[];
  line: string;
  emphasis?: boolean;
  captionTop?: number;
  sfx?: "choi" | "choiDai" | "choiMot" | "choiGo" | "crack" | "chime" | "heartbeat" | "whoosh" | "wind" | "splash" | "underwater" | "radio" | "mo3" | "ga" | "phach" | "khoa" | "clatter" | "frogs" | "nuocVo" | "danNguyet" | "xeKhach" | "chuongDong" | "tat" | "xeo" | "xeoNam" | "congKet" | "chayLua" | "trongHoi" | "latSo" | "cho" | "mua";
  /** khi nào phát hiệu ứng: "start" đầu cảnh, "last" cụm phụ đề cuối (mặc định: crack → last, còn lại → start) */
  sfxAt?: "start" | "last";
  /** giữ hình thêm mấy giây sau khi nói xong (cảnh có lời; make-audio.mjs) */
  tail?: number;
  speaker?: string;
  /** thẻ tên kênh (cảnh mở đầu / kết thúc) */
  title?: { name: string; tagline?: string; episode?: string; part?: string };
  /** nhãn nhỏ góc trên phải, vd "Truyện dựng theo lời kể" (luật trung thực, docs/DINH-HUONG-KENH.md mục 000) */
  note?: string;
  /** "sepia" = hồi ức (ngả vàng nâu) */
  tone?: "sepia";
  card?: { place: string; text: string };
  banner?: { small: string; big: string };
  end?: { title: string; lesson: string; sub: string; button: string };
  /** lời mời theo dõi (07/12/2026): moi "cuoi" = thẻ chữ nhắc ở cảnh mời cuối (scripts/loi_moi.py) */
  moi?: "cuoi";
  /** cảnh câu mời ngắn (chỉ để scripts/loi_moi.py nhận ra, không vẽ gì) */
  moiNgan?: boolean;
  /** chữ lớn đập giữa màn hình */
  big?: string;
  /** vị trí đỉnh chữ to (mặc định 520) */
  bigTop?: number;
  /** lớp tiền cảnh đè lên nhân vật, xem library/Foreground.tsx (ví dụ "grass", "water@1500 reeds") */
  front?: string;
  /** ánh sáng phủ lên nhân vật. Mặc định tự đoán theo variant (night / lampOut / lamp…). "none" = tắt.
   *  Hoặc { preset: "moon" | "lamp" | "deep" | "day", side: "left" | "right" } */
  light?: "none" | LightPreset | { preset?: LightPreset; side?: "left" | "right" };
  /** nhãn tên nhân vật (lần đầu xuất hiện) */
  /** top: ép độ cao nhãn (px), mặc định ngay trên phụ đề */
  tag?: { name: string; role?: string; top?: number };
};
type Timing = (typeof timings.scenes)[number];

type LightPreset = "moon" | "lamp" | "deep" | "day";
/** nhân [r, g, b] (độ sáng từng kênh), màu viền sáng, độ đậm viền */
const LIGHTS: Record<Exclude<LightPreset, "day">, { mul: [number, number, number]; rim: string; rimOp: number }> = {
  moon: { mul: [0.7, 0.74, 0.88], rim: "#B4C8FF", rimOp: 0.6 },
  lamp: { mul: [0.82, 0.68, 0.56], rim: "#FFC46A", rimOp: 0.75 },
  deep: { mul: [0.44, 0.5, 0.72], rim: "#A0B4F0", rimOp: 0.45 },
};
const resolveLight = (scene: SceneData): { preset: LightPreset; side: "left" | "right" } | null => {
  const l = scene.light;
  if (l === "none") return null;
  const v = ` ${scene.variant ?? ""} `;
  const auto: LightPreset | null = / (lampOut|dark|moonless) /.test(v) ? "deep" : / night /.test(v) ? (/ (lamp|torches|candle|fire|lit) /.test(v) ? "lamp" : "moon") : null;
  const preset = typeof l === "string" ? l : l?.preset ?? auto;
  if (!preset || preset === "day") return null;
  return { preset, side: (typeof l === "object" && l.side) || "left" };
};

/** Bộ lọc SVG: nhuộm nhân vật theo ánh sáng cảnh + viền sáng phía nguồn sáng. */
const LightFilter: React.FC<{ id: string; preset: Exclude<LightPreset, "day">; side: "left" | "right" }> = ({ id, preset, side }) => {
  const L = LIGHTS[preset];
  const dx = side === "left" ? 7 : -7;
  return (
    <svg width={0} height={0} style={{ position: "absolute" }}>
      <defs>
        <filter id={id} colorInterpolationFilters="sRGB" x="-10%" y="-10%" width="120%" height="120%">
          <feColorMatrix in="SourceGraphic" type="matrix" values={`${L.mul[0]} 0 0 0 0  0 ${L.mul[1]} 0 0 0  0 0 ${L.mul[2]} 0 0  0 0 0 1 0`} result="dim" />
          <feOffset in="SourceAlpha" dx={dx} dy={-2} result="off" />
          <feComposite in="SourceAlpha" in2="off" operator="out" result="edge" />
          <feGaussianBlur in="edge" stdDeviation={2.2} result="edgeB" />
          <feFlood floodColor={L.rim} floodOpacity={L.rimOp} />
          <feComposite in2="edgeB" operator="in" />
          <feComposite in2="SourceAlpha" operator="in" result="rim" />
          <feMerge>
            <feMergeNode in="dim" />
            <feMergeNode in="rim" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
};


/* Phụ đề tự tránh mặt nhân vật (13/12/2026, người làm kênh: "rất nhiều cảnh chữ che mất mặt nhân vật").
 * Mặt người (cả mũ, tóc) trong khung nhân vật 200x400 nằm ở y 10–165, quỳ/ngồi lùi xuống 76, trẻ con 42.
 * Thử lần lượt: chỗ mặc định 1180 → ngay dưới mặt thấp nhất → ngay trên mặt cao nhất; không chỗ nào sạch thì lấy chỗ che ít nhất. */
const CAP_DEFAULT = 1180;
const capHeight = (chunks: { text: string }[]) => {
  const longest = Math.max(0, ...chunks.map((c) => c.text.length));
  const lines = Math.max(1, Math.min(3, Math.ceil(longest / 26)));
  return lines * 78 + 24;
};
const faceBoxes = (scene: SceneData, cast = CAST): [number, number][] =>
  scene.actors
    .filter((a) => !a.lie)
    .map((a) => {
      const k = a.size / 400;
      const top0 = (a.y ?? 1660) - a.size;
      const kneel = a.pose === "kneel" || a.pose === "sit" || a.pose === "comb" || a.pose === "bitTai" || a.pose === "ngoiOm" || a.pose === "vanVe" || a.pose === "doiDang" || a.pose === "chiRang" || a.pose === "quyNghe";
      const shift = kneel ? 76 : cast[a.who]?.child ? 42 : 0;
      return [top0 + (10 + shift) * k, top0 + (165 + shift) * k] as [number, number];
    })
    .filter(([t, b]) => b > 0 && t < 1920);
export const autoCaptionTop = (scene: SceneData, chunks: { text: string }[], cast = CAST) => {
  if (scene.captionTop != null) return scene.captionTop;
  const faces = faceBoxes(scene, cast);
  if (!faces.length) return CAP_DEFAULT;
  const h = capHeight(chunks);
  const overlap = (top: number) => faces.reduce((s, [t, b]) => s + Math.max(0, Math.min(b, top + h) - Math.max(t, top)), 0);
  const lowest = Math.max(...faces.map((f) => f[1]));
  const highest = Math.min(...faces.map((f) => f[0]));
  const cands = [CAP_DEFAULT, lowest + 24, highest - 24 - h].filter((t) => t >= 230 && t + h <= 1880);
  if (!cands.length) return CAP_DEFAULT;
  return cands.reduce((best, t) => (overlap(t) < overlap(best) ? t : best), cands[0]);
};

const ActorView: React.FC<{ actor: Actor; index: number; speaking: boolean; lightId?: string }> = ({ actor, index, speaking, lightId }) => {
  const frame = useCurrentFrame();
  const CAST = React.useContext(CastContext);
  const w = actor.size / 2;
  const feetY = actor.y ?? 1660;
  const walkIn = actor.enter === "walk" ? interpolate(frame, [0, 36], [-360, 0], { extrapolateRight: "clamp" }) : 0;
  return (
    <div style={{ position: "absolute", left: actor.x * 1080 - w / 2 + walkIn, top: feetY - actor.size, width: w, height: actor.size, transform: actor.lie ? `translateY(${actor.size * 0.38}px) rotate(-82deg)` : undefined, transformOrigin: "50% 85%" }}>
      <div style={{ width: w, height: actor.wade ? actor.size * (1 - actor.wade) : actor.size, overflow: actor.wade ? "hidden" : undefined }}>
        <div style={{ width: w, height: actor.size, filter: lightId && !CAST[actor.who]?.ghost ? `url(#${lightId})` : undefined }}>
          <Character
            look={actor.tham ? { ...withCostume(CAST[actor.who], actor.costume), tham: true } : withCostume(CAST[actor.who], actor.costume)}
            expression={actor.expression}
            pose={actor.pose}
            flip={actor.flip}
            seed={index}
            talk={actor.talk && speaking}
            back={actor.back}
          />
        </div>
      </div>
      {actor.wade ? (
        <svg style={{ position: "absolute", left: -w * 0.35, top: actor.size * (1 - actor.wade) - 18, overflow: "visible" }} width={w * 1.7} height={36}>
          <ellipse cx={w * 0.85} cy={18} rx={w * 0.48} ry={12} fill="#7A4630" opacity={0.95} />
          <ellipse cx={w * 0.85} cy={18} rx={w * (0.4 + 0.04 * Math.sin(frame / 8))} ry={8} fill="none" stroke="#E8B48C" strokeWidth={4} opacity={0.7} />
          <ellipse cx={w * 0.85} cy={18} rx={w * (0.62 + 0.06 * Math.sin(frame / 8 + 2))} ry={14} fill="none" stroke="#E8B48C" strokeWidth={3} opacity={0.4} />
        </svg>
      ) : null}
    </div>
  );
};

export const Scene: React.FC<{ scene: SceneData; timing: Timing }> = ({ scene, timing }) => {
  const frame = useCurrentFrame();
  const d = timing.durationInFrames;
  const [z0, z1, x0, x1] = CAMERA[scene.camera] ?? CAMERA.wide;
  const ease = { easing: Easing.inOut(Easing.sin), extrapolateRight: "clamp" as const };
  const zoom = interpolate(frame, [0, d], [z0, z1], ease);
  const panX = interpolate(frame, [0, d], [x0, x1], ease);

  // Hiệu ứng âm thanh; nếu máy quay "shake" thì rung máy đúng lúc đó (crack có thêm chớp sáng)
  const sfxAt = !scene.sfx
    ? -1
    : (scene.sfxAt ?? (scene.sfx === "crack" ? "last" : "start")) === "last" && timing.chunks.length
      ? timing.chunks[timing.chunks.length - 1].from
      : 4;
  const crackAt = scene.camera === "shake" ? Math.max(sfxAt, 4) : -1;
  const since = frame - crackAt;
  const shake = crackAt >= 0 && since >= 0 && since < 18 ? (1 - since / 18) * 18 : 0;
  const shakeX = shake * Math.sin(frame * 2.1);
  const shakeY = shake * Math.cos(frame * 2.7);

  const capTop = autoCaptionTop(scene, timing.chunks, React.useContext(CastContext));
  const speaking = timing.chunks.some((c) => frame >= c.from && frame < c.to - 3);
  // Máy quay có chiều sâu: nền trôi chậm (0.8), nhân vật đủ (1), tiền cảnh nhanh hơn (1.35)
  const layer = (k: number) => `translate(${(panX * k + shakeX).toFixed(2)}px, ${shakeY.toFixed(2)}px) scale(${1 + (zoom - 1) * k})`;
  const sepiaF = scene.tone === "sepia" ? "sepia(0.75) saturate(0.75) contrast(0.95) brightness(0.95)" : "";
  // Lớp màu kinh dị (09/12/2026, người làm kênh chê hình "kute"): story "grade": "kinhDi" → khử màu, tương phản gắt, tối hơn;
  // người trong cảnh tối thêm một nấc (chìm vào bóng), đèn chập chờn, tối góc, ánh lạnh, hạt phim dày (xem KinhDiOverlay).
  const kd = (story as { grade?: string }).grade === "kinhDi";
  const kdF = kd ? `saturate(0.5) contrast(1.22) brightness(${0.84 + 0.06 * Math.sin(frame / 2.3) * (Math.sin(frame / 37) > 0.85 ? 1 : 0)})` : "";
  const sepia = [sepiaF, kdF].filter(Boolean).join(" ") || undefined;
  const sepiaActors = kd ? [sepia, "brightness(0.78)"].filter(Boolean).join(" ") : sepia;
  const light = resolveLight(scene);
  const lightId = `lt${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: layer(0.8),
          transformOrigin: "50% 62%",
          filter: sepia,
        }}
      >
        <CanhContext.Provider value={{ chunks: timing.chunks, speaker: scene.speaker, d }}>
          <Background id={scene.bg} variant={scene.variant} />
        </CanhContext.Provider>
      </AbsoluteFill>
      {light && <LightFilter id={lightId} preset={light.preset as Exclude<LightPreset, "day">} side={light.side} />}
      <AbsoluteFill style={{ transform: layer(1), transformOrigin: "50% 62%", filter: sepiaActors }}>
        {scene.actors.map((a, i) => (
          <ActorView key={i} actor={{ ...a, talk: a.talk || a.who === scene.speaker }} index={i} speaking={speaking} lightId={light ? lightId : undefined} />
        ))}
      </AbsoluteFill>
      {scene.front && (
        <AbsoluteFill style={{ transform: layer(1.35), transformOrigin: "50% 62%", filter: sepia }}>
          <Foreground spec={scene.front} night={!!light} />
        </AbsoluteFill>
      )}
      {kd && <KinhDiOverlay frame={frame} />}
      {scene.sfx === "crack" && crackAt >= 0 && since >= 0 && since < 4 && <AbsoluteFill style={{ background: "#fff", opacity: 0.35 }} />}
      {scene.card && <PlaceCard {...scene.card} />}
      {scene.banner && <Banner {...scene.banner} />}
      {scene.big && <BigText text={scene.big} top={scene.bigTop} />}
      {scene.tag && <NameTag {...scene.tag} top={scene.tag.top ?? capTop - 200} />}
      {scene.end && <EndCard {...scene.end} />}
      {scene.title && <TitleCard {...scene.title} />}
      {scene.moi === "cuoi" && <MoiCuoi chunks={timing.chunks} />}
      {scene.note && (
        <div style={{ position: "absolute", top: 78, right: 56, padding: "10px 24px", borderRadius: 30, background: "rgba(10,8,14,0.5)", color: "#F2EAD4", fontSize: 30, fontWeight: 700, fontFamily: FONT, letterSpacing: 1 }}>
          {scene.note}
        </div>
      )}
      {!scene.end && !scene.title && !scene.moi && !scene.bg.startsWith("nk") && (
        <div style={{ position: "absolute", top: 60, left: 60 }}>
          <Logo />
        </div>
      )}
      <Captions chunks={timing.chunks} emphasis={scene.emphasis} dialogue={!!scene.speaker} top={capTop} />

      {/* Âm thanh của cảnh */}
      {/* Giọng đọc: một file cho cả câu (bản cũ: mỗi cụm một file) */}
      {"audio" in timing && timing.audio ? (
        <Sequence from={timing.audioFrom} layout="none">
          <PreviewAudio src={staticFile(timing.audio)} />
        </Sequence>
      ) : (
        (timing.chunks as { from: number; audio?: string }[]).map((c, i) =>
          c.audio ? (
            <Sequence key={i} from={c.from} layout="none">
              <PreviewAudio src={staticFile(c.audio)} />
            </Sequence>
          ) : null,
        )
      )}
      {scene.card && (
        <Sequence from={10} layout="none">
          <PreviewAudio src={staticFile("audio/tok.wav")} volume={0.5} />
        </Sequence>
      )}
      {(scene.banner || scene.big) && (
        <Sequence from={5} layout="none">
          <PreviewAudio src={staticFile("audio/tok.wav")} volume={0.6} />
        </Sequence>
      )}
      {scene.sfx && sfxAt >= 0 && (
        <Sequence from={sfxAt} layout="none">
          <PreviewAudio src={staticFile(`audio/${scene.sfx}.wav`)} volume={SFX_VOL[scene.sfx] ?? 0.7} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

/** Lớp phủ kinh dị: tối góc nặng, ánh xanh rêu lạnh, hạt phim dày, vệt xước, thỉnh thoảng chớp tối */
const KinhDiOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const dip = Math.sin(frame / 37) > 0.93 ? 0.35 : 0;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "#1E3A34", mixBlendMode: "color", opacity: 0.22 }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 58% at 50% 46%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.62) 78%, rgba(0,0,0,0.92) 100%)" }} />
      <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, mixBlendMode: "multiply", opacity: 0.32, transform: `translate(${(frame * 37) % 40 - 20}px, ${(frame * 53) % 40 - 20}px) scale(1.05)` }} />
      {frame % 11 < 2 && <div style={{ position: "absolute", top: 0, bottom: 0, left: (frame * 97) % 1080, width: 2, background: "rgba(220,220,210,0.18)" }} />}
      <AbsoluteFill style={{ background: "#000", opacity: dip }} />
    </AbsoluteFill>
  );
};

export const Story: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // Ảnh bìa ở khung đầu (09/12/2026): mặc định bật; story đặt "cover": false để tắt, hoặc {hook, title, label} để chọn chữ.
  const s0 = (story.scenes as SceneData[])[0];
  const cv = (story as { cover?: false | { hook?: string; title?: string; label?: string; bg?: string; variant?: string; titleTop?: number; hookTop?: number; bo?: "duoi" | "sang" } }).cover;
  const cover = cv === false ? null : { title: cv?.title ?? story.title, hook: cv?.hook ?? s0?.big, label: cv?.label, note: s0?.note, titleTop: cv?.titleTop, hookTop: cv?.hookTop, bo: cv?.bo };
  // cover.bg / cover.variant: ảnh bìa lấy bối cảnh khác cảnh 1 (vd Thánh hiện), mặc định là nền cảnh 1
  // Có ảnh bìa thì khung 0 phải sáng rõ (không mờ từ đen), để nền tảng lấy làm ảnh đại diện
  const fade = interpolate(frame, [0, cover ? 0.001 : 10, durationInFrames - 18, durationInFrames], [cover ? 1 : 0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ opacity: fade }}>
        <Series>
          {(story.scenes as SceneData[]).map((scene, i) => (
            <Series.Sequence key={i} durationInFrames={timings.scenes[i].durationInFrames}>
              <Scene scene={scene} timing={timings.scenes[i]} />
            </Series.Sequence>
          ))}
        </Series>
        {cover && s0 && (
          <CoverCard {...cover}>
            <Background id={(cv || undefined)?.bg ?? s0.bg} variant={cv && cv.bg ? cv.variant : s0.variant} />
          </CoverCard>
        )}
        {!(story as { brandColor?: string }).brandColor && <Grain />}{/* lớp hạt, tối góc: chỉ Canh Ba; kênh kiến thức để màu tươi (29/12/2026) */}
      </AbsoluteFill>
      <PreviewAudio
        src={staticFile("audio/music.wav")}
        volume={(f) => interpolate(f, [0, 20, durationInFrames - 40, durationInFrames], [0, 0.32, 0.32, 0], { extrapolateRight: "clamp" })}
      />
    </AbsoluteFill>
  );
};
