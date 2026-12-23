import React from "react";
import { useCurrentFrame } from "remotion";

/* Đồ của giá CHẦU LỤC CUNG NƯƠNG và chiếc chén men lam (tập canh-hau-chau-luc, 15/12/2026).
 * File riêng, không nhập gì từ Character.tsx để khỏi vòng lặp. Hệ tọa độ nhân vật 200×400. */

const LINE = "#2B2233";
const LAM = "#1F4FA0";
const LAM_N = "#6F9BD8";

const ZIG: [number, number][] = [[0, -58], [-7, -46], [6, -34], [-5, -22], [4, -10], [0, 4]];
const zigD = (rev = false) => (rev ? [...ZIG].reverse() : ZIG).map(([a, b]) => `L${a} ${b}`).join(" ");

/** Chiếc chén men lam: (x, y) = giữa đáy chén, s=1 rộng 100 cao 80.
 *  nut 0..1: đường nứt chạy từ miệng xuống · tach: hai nửa cách nhau bao nhiêu (đơn vị chén) · vang: mạch nứt ánh vàng · sang: quầng sáng */
export const Chen: React.FC<{ x: number; y: number; s?: number; nut?: number; tach?: number; vang?: number; r?: number; nuoc?: boolean; o?: number }> = ({ x, y, s = 1, nut = 0, tach = 0, vang = 0, r = 0, nuoc, o = 1 }) => {
  const w = 3.2 / Math.sqrt(Math.max(0.5, s));
  const nua = (k: 1 | -1) => (
    <g transform={`translate(${k * tach} ${tach * 0.12}) rotate(${k * tach * 0.55} ${k * 22} 4)`}>
      {/* lòng chén */}
      <path d={`M0 -82 Q${k * 34} -82 ${k * 50} -70 Q${k * 34} -58 0 -58Z`} fill={nuoc && !tach ? "#BFDCE8" : "#DCE6EE"} />
      <path d={`M0 -82 Q${k * 34} -82 ${k * 50} -70`} stroke={LINE} strokeWidth={w} fill="none" />
      {/* thân */}
      <path d={`M0 -58 Q${k * 34} -58 ${k * 50} -70 Q${k * 47} -16 ${k * 23} -6 L${k * 23} 4 L0 4 ${zigD(true)}Z`} fill="#F6F9FB" />
      <path d={`M${k * 44} -62 Q${k * 42} -18 ${k * 20} -7 Q${k * 34} -24 ${k * 36} -60Z`} fill={k > 0 ? "#B9C8D8" : "#FFFFFF"} opacity={0.75} />
      <path d={`M${k * 2} -52 Q${k * 32} -52 ${k * 48.5} -62`} stroke={LAM} strokeWidth={2.6} fill="none" />
      <path d={`M${k * 4} -12 Q${k * 22} -12 ${k * 30} -16`} stroke={LAM} strokeWidth={2.4} fill="none" />
      {k < 0 ? (
        <g>
          <path d="M-42 -22 L-32 -42 L-26 -34 L-19 -46 L-9 -20Z" fill={LAM} opacity={0.75} />
          <path d="M-40 -20 q8 -5 16 0 t16 0" stroke={LAM_N} strokeWidth={2} fill="none" />
        </g>
      ) : (
        <g stroke={LAM} fill="none" strokeLinecap="round">
          <path d="M14 -18 Q18 -32 30 -42" strokeWidth={2.6} />
          {[[18, -28], [24, -36], [30, -42], [20, -22]].map(([a, b], i) => <path key={i} d={`M${a} ${b} q6 -5 12 -1 M${a} ${b} q0 -7 5 -10`} strokeWidth={2} />)}
        </g>
      )}
      <path d={`M0 -58 Q${k * 34} -58 ${k * 50} -70 Q${k * 47} -16 ${k * 23} -6 L${k * 23} 4 L0 4`} stroke={LINE} strokeWidth={w} fill="none" strokeLinejoin="round" />
      {tach > 0.5 && <path d={`M0 -82 L0 -58 ${zigD()}`} stroke={LINE} strokeWidth={w * 0.9} fill="none" strokeLinejoin="round" />}
      {tach > 0.5 && vang > 0 && <path d={`M0 -58 ${zigD()}`} stroke="#FFD873" strokeWidth={w * 2} opacity={vang} fill="none" />}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      {nua(-1)}
      {nua(1)}
      {tach <= 0.5 && nut > 0 && (
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d={`M0 -58 ${zigD()}`} pathLength={1} strokeDasharray={`${nut} 1.2`} stroke="#0E1830" strokeWidth={2.6} />
          <path d={`M0 -58 ${zigD()}`} pathLength={1} strokeDasharray={`${nut} 1.2`} stroke={vang ? "#FFD873" : "#8FB2E8"} strokeWidth={vang ? 2.2 : 0.9} />
          {nut > 0.5 && <path d="M6 -34 l13 5 M-5 -22 l-12 4" stroke="#0E1830" strokeWidth={1.4} opacity={(nut - 0.5) * 2} />}
        </g>
      )}
    </g>
  );
};

/** Chén nhỏ trong hai tay nhân vật (tư thế hold / ngoiOm). muc: 0 lành · 0..1 đường nứt */
export const ChenTay: React.FC<{ muc: number; gio?: boolean }> = ({ muc, gio }) => {
  const f = useCurrentFrame();
  if (gio)
    return (
      <g>
        <circle cx={100} cy={-28} r={74} fill="#DCEBFF" opacity={0.3 + Math.sin(f / 9) * 0.08} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M100 -110 l4 -34 -8 0Z" fill="#FFF3C8" opacity={0.7} transform={`rotate(${i * 30 + f * 0.3} 100 -28)`} />)}
        <Chen x={100} y={8} s={1.12} nut={muc} nuoc />
      </g>
    );
  return (
    <g>
      <circle cx={100} cy={206} r={44} fill="#CFE4FF" opacity={0.18 + Math.sin(f / 9) * 0.06} />
      <Chen x={100} y={232} s={0.56} nut={muc} nuoc />
    </g>
  );
};

/** Gùi tre đeo sau lưng (vẽ TRƯỚC thân, để thân che phía trước) */
export const GuiSau: React.FC = () => (
  <g>
    <path d="M42 120 L158 120 L146 226 Q100 238 54 226Z" fill="#B58A4C" stroke={LINE} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${44 + i * 3} ${142 + i * 22} Q100 ${152 + i * 22} ${156 - i * 3} ${142 + i * 22}`} stroke="#7E5A2A" strokeWidth={2.5} fill="none" />)}
    <path d="M36 112 Q100 98 164 112 L162 126 Q100 114 38 126Z" fill="#8E6630" stroke={LINE} strokeWidth={3} />
    {/* lá, hoa rừng thò hai bên vai */}
    {[[44, 112, -38], [32, 118, -62], [156, 112, 38], [168, 118, 62], [56, 106, -18], [146, 106, 18]].map(([x, y, r], i) => (
      <path key={i} d="M0 0 Q12 -22 0 -46 Q-12 -22 0 0Z" transform={`translate(${x} ${y}) rotate(${r})`} fill={i % 2 ? "#4E9A68" : "#2F7A58"} stroke={LINE} strokeWidth={2} />
    ))}
    {[[30, 92], [170, 92]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={i ? "#F3E7F8" : "#E98AA0"} stroke={LINE} strokeWidth={2} />)}
  </g>
);

/** Quai gùi, kiềng bạc, dao dắt lưng (vẽ SAU thân áo) */
export const DaoQuai: React.FC = () => (
  <g>
    <path d="M66 134 Q58 170 62 208 M134 134 Q142 170 138 208" stroke="#8E6630" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M74 138 Q100 172 126 138 M70 140 Q100 188 130 140" stroke="#DDE4EC" strokeWidth={4.5} fill="none" strokeLinecap="round" />
    <circle cx={100} cy={166} r={6} fill="#EEF3F8" stroke={LINE} strokeWidth={1.8} />
    {/* dao trong vỏ gỗ, dắt chéo trên đai */}
    <g transform="translate(124 222) rotate(34)">
      <rect x={-7} y={-34} width={14} height={30} rx={4} fill="#6A4022" stroke={LINE} strokeWidth={2.2} />
      <rect x={-10} y={-6} width={20} height={6} fill="#DDE4EC" stroke={LINE} strokeWidth={1.8} />
      <path d="M-9 0 L9 0 L12 56 Q2 66 -8 56Z" fill="#A9713C" stroke={LINE} strokeWidth={2.2} />
      <path d="M-9 16 L11 16 M-9 38 L12 38" stroke="#5A3318" strokeWidth={3} />
    </g>
  </g>
);

/** Khăn củ ấu: khăn chàm gập, hai góc nhọn chìa ra hai bên như củ ấu, viền xanh, đồng bạc giữa trán */
export const KhanCuAu: React.FC = () => (
  <g>
    <path d="M100 14 Q60 14 46 44 Q34 40 14 18 Q20 56 46 76 Q100 50 154 76 Q180 56 186 18 Q166 40 154 44 Q140 14 100 14Z" fill="#17384E" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
    <path d="M46 70 Q100 44 154 70" stroke="#57C29A" strokeWidth={6} fill="none" />
    <path d="M52 56 Q100 32 148 56" stroke="#DDE4EC" strokeWidth={2.6} strokeDasharray="5 5" fill="none" />
    <path d="M22 28 Q34 48 48 54 M178 28 Q166 48 152 54" stroke="#57C29A" strokeWidth={3} fill="none" />
    {[-22, 0, 22].map((d) => <circle key={d} cx={100 + d} cy={50 + Math.abs(d) * 0.12} r={d ? 4.5 : 7} fill="#EEF3F8" stroke={LINE} strokeWidth={1.8} />)}
  </g>
);

/** Bó mồi lửa cầm tay (vẽ ở bàn tay, hướng ra ngoài) */
export const BoMoi: React.FC<{ i?: number }> = ({ i = 0 }) => {
  const f = useCurrentFrame() + i * 9;
  const l = Math.sin(f / 2.6) * 5;
  return (
    <g transform="translate(0 2)">
      <circle cx={0} cy={70} r={62} fill="#FFB347" opacity={0.2 + Math.sin(f / 3) * 0.05} />
      <path d="M-6 -12 L6 -12 L9 44 L-9 44Z" fill="#C9A668" stroke={LINE} strokeWidth={2.4} />
      <path d="M-7 4 L7 4 M-8 22 L8 22" stroke="#8A2A20" strokeWidth={4} />
      <path d={`M-14 42 Q${-22 + l} 74 ${-4 + l} 104 Q${2 - l} 82 ${8 + l} 96 Q${24 - l} 66 14 42Z`} fill="#F2762A" stroke={LINE} strokeWidth={2} />
      <path d={`M-7 46 Q${-10 + l} 66 ${l} 84 Q${12 - l} 64 8 46Z`} fill="#FFE08A" />
    </g>
  );
};

/** Bàn nước gian giữa, vẽ ở lớp TIỀN CẢNH (front: "banTien", "banHop", "banCom") để che nửa dưới người đứng sau bàn */
export const BanNuoc: React.FC<{ mon: string }> = ({ mon }) => {
  const f = useCurrentFrame();
  return (
    <g>
          {/* bàn nước, ba xấp tiền */}
          <path d="M180 1560 L900 1560 L980 1650 L100 1650Z" fill="#9A5A34" stroke={LINE} strokeWidth={6} />
          <rect x={100} y={1650} width={880} height={46} fill="#6E3A20" stroke={LINE} strokeWidth={6} />
          {[150, 900].map((x) => <rect key={x} x={x} y={1696} width={40} height={224} fill="#5A2E18" stroke={LINE} strokeWidth={5} />)}
          {mon === "tien" && [290, 540, 790].map((x, i) => (
            <g key={x} transform={`translate(${x} 1622)`}>
              {[0, 1, 2, 3].map((k) => <rect key={k} x={-74} y={-18 - k * 17} width={148} height={19} fill={k % 2 ? "#6FA8B8" : "#8CC2CC"} stroke={LINE} strokeWidth={3} />)}
              <rect x={-16} y={-72} width={32} height={74} fill="#F0E2C0" stroke={LINE} strokeWidth={3} />
              {i === 1 && <rect x={-74} y={-88} width={148} height={18} fill="#8CC2CC" stroke={LINE} strokeWidth={3} transform="rotate(-5)" />}
            </g>
          ))}
          {mon === "hop" && (
            <g transform="translate(330 1630)">
              <rect x={-120} y={-120} width={240} height={120} fill="#E8D6EC" stroke={LINE} strokeWidth={5} />
              <rect x={-132} y={-144} width={264} height={36} fill="#B88AC8" stroke={LINE} strokeWidth={5} />
              <path d="M0 -144 V0" stroke="#F2C85A" strokeWidth={16} />
              <path d="M0 -146 q-50 -50 -58 -8 q20 18 58 8 q50 -50 58 -8 q-20 18 -58 8Z" fill="#F2C85A" stroke={LINE} strokeWidth={4} />
            </g>
          )}
          {mon === "com" && (
            <g transform="translate(540 1610)">
              <ellipse cx={0} cy={0} rx={300} ry={40} fill="#C8CDD2" stroke={LINE} strokeWidth={5} />
              {[[-190, "#E8B84A"], [-70, "#6AA84A"], [60, "#C85A34"], [186, "#F4F0E6"]].map(([x, c], i) => (
                <g key={i}>
                  <path d={`M${Number(x) - 54} -18 Q${x} 26 ${Number(x) + 54} -18Z`} fill="#F4F6F8" stroke={LINE} strokeWidth={4} />
                  <ellipse cx={Number(x)} cy={-20} rx={54} ry={15} fill={String(c)} stroke={LINE} strokeWidth={4} />
                  <path d={`M${x} -44 q10 -22 0 -${40 + Math.sin(f / 12 + i) * 10}`} stroke="#FFF" strokeWidth={6} fill="none" opacity={0.35} />
                </g>
              ))}
            </g>
          )}
        </g>
  );
};
