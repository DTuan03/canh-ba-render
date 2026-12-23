import React from "react";

/* Đồ cầm tay và dáng riêng của tập "Vớt vong con tôi, trăm hai mươi triệu" (15/12/2026). Character.tsx gọi sang qua
 *   look.prop = "vvKhan" | "vvCap" | "vvChuong" | "vvDay" | "vvTien" | "vvBua" | "vvHop"
 *   look.vv   = "dongPhuc" (áo khoác đồng phục) | "muSup" (mũ lưỡi trai sụp) | "congAn" (mũ, áo công an xã, không phù hiệu)
 *             | "quatVat" (lấy vạt áo quạt mặt) | "omMieng" (hai tay ôm miệng)
 *   pose      = "gaiGay" (tay phải đưa lên gãi gáy: dáng của Tú, và của Bảo lúc Tú nói qua miệng) */

const LINE = "#2B2233";
export type VvDo = "vvKhan" | "vvCap" | "vvChuong" | "vvDay" | "vvTien" | "vvBua" | "vvHop";
export type VvKieu = "dongPhuc" | "muSup" | "congAn" | "quatVat" | "omMieng";

/** đồ cầm tay, gốc (0,0) = bàn tay, trục luôn thẳng đứng */
export const VvProp: React.FC<{ kind: VvDo; f: number }> = ({ kind, f }) => {
  const lay = Math.sin(f / 11) * 4;
  if (kind === "vvKhan")
    return (
      <g>
        <path d={`M-9 -8 Q-22 24 ${-20 + lay} 74 L${-6 + lay} 80 L${4 + lay} 72 L${15 + lay} 79 Q16 26 9 -8Z`} fill="#F4F1EA" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
        <path d={`M-3 2 Q-9 34 ${-8 + lay} 66 M5 4 Q7 36 ${6 + lay} 64`} stroke="#BDB8AC" strokeWidth={2} fill="none" />
        <circle r={9} fill="none" />
      </g>
    );
  if (kind === "vvCap")
    return (
      <g transform="translate(0 4)">
        <path d="M-14 10 Q-14 -8 0 -8 Q14 -8 14 10" stroke="#3A2016" strokeWidth={6} fill="none" />
        <rect x={-40} y={8} width={80} height={54} rx={6} fill="#6E3A22" stroke={LINE} strokeWidth={3} />
        <path d="M-40 12 H40 V30 Q0 46 -40 30Z" fill="#844A2C" stroke={LINE} strokeWidth={2.5} />
        <rect x={-7} y={30} width={14} height={12} rx={2} fill="#E3B84A" stroke={LINE} strokeWidth={2} />
      </g>
    );
  if (kind === "vvChuong")
    return (
      <g transform={`rotate(${Math.sin(f / 2.4) * 16})`}>
        <rect x={-4} y={-30} width={8} height={30} rx={4} fill="#8A5A2A" stroke={LINE} strokeWidth={2.2} />
        <circle cy={-32} r={6} fill="#E3B84A" stroke={LINE} strokeWidth={2} />
        <path d="M-8 2 Q-12 26 -23 38 L23 38 Q12 26 8 2Z" fill="#E3B84A" stroke={LINE} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M-4 8 Q-7 26 -13 34" stroke="#FFF0B8" strokeWidth={3} fill="none" />
        <circle cx={Math.sin(f / 2.4 + 1) * 5} cy={42} r={5} fill="#7A4A1E" stroke={LINE} strokeWidth={1.8} />
      </g>
    );
  if (kind === "vvDay")
    return (
      <g fill="none">
        {[0, 1, 2].map((i) => <React.Fragment key={i}><ellipse cx={0} cy={18 + i * 5} rx={22 - i * 2} ry={26} stroke={LINE} strokeWidth={9} /><ellipse cx={0} cy={18 + i * 5} rx={22 - i * 2} ry={26} stroke="#F6F2E6" strokeWidth={5.5} /></React.Fragment>)}
        <path d={`M16 40 Q${26 + lay} 90 ${12 + lay} 150`} stroke={LINE} strokeWidth={9} /><path d={`M16 40 Q${26 + lay} 90 ${12 + lay} 150`} stroke="#F6F2E6" strokeWidth={5.5} />
      </g>
    );
  if (kind === "vvTien")
    return (
      <g transform="translate(0 4)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i % 2 ? 3 : -2} ${-i * 12})`}>
            <path d="M-34 0 H34 V12 H-34Z" fill="#7FB8C8" stroke={LINE} strokeWidth={2.4} /><path d="M-34 4 H34 M-34 8 H34" stroke="#4A8296" strokeWidth={1.4} />
            <rect x={-8} y={-1} width={16} height={14} fill="#F2E2B0" stroke={LINE} strokeWidth={1.8} />
          </g>
        ))}
      </g>
    );
  if (kind === "vvBua")
    return (
      <g transform="rotate(-24)">
        <rect x={-4} y={-58} width={8} height={66} rx={3} fill="#B08450" stroke={LINE} strokeWidth={2.4} />
        <path d="M-24 -76 H16 L24 -68 L16 -54 H-24Z" fill="#8A949C" stroke={LINE} strokeWidth={2.6} strokeLinejoin="round" />
      </g>
    );
  // vvHop: hộp quạt bìa các tông, dán mẩu giấy "Cho mẹ"
  return (
    <g transform="translate(-30 4)">
      <path d="M-52 -50 H44 L58 -62 H-36Z" fill="#D8A868" stroke={LINE} strokeWidth={2.6} strokeLinejoin="round" />
      <path d="M44 -50 L58 -62 V26 L44 40Z" fill="#A8763E" stroke={LINE} strokeWidth={2.6} strokeLinejoin="round" />
      <rect x={-52} y={-50} width={96} height={90} fill="#C8935A" stroke={LINE} strokeWidth={3} />
      <rect x={-34} y={-22} width={60} height={34} fill="#FFF8E0" stroke={LINE} strokeWidth={2} transform="rotate(-3)" />
      <text x={-4} y={2} textAnchor="middle" fontFamily='"Be Vietnam Pro", sans-serif' fontWeight={800} fontSize={17} fill="#2A4A8A" transform="rotate(-3)">Cho mẹ</text>
    </g>
  );
};

const Ong: React.FC<{ d: string; c: string; w?: number }> = ({ d, c, w = 20 }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={LINE} strokeWidth={w + 6} /><path d={d} stroke={c} strokeWidth={w} /></g>
);

/** cánh tay vẽ riêng. lop "sau": nằm sau đầu (gãi gáy) · "truoc": đè lên thân, mặt */
export const VvTay: React.FC<{ kieu: "gaiGay" | "quatVat" | "omMieng"; lop: "sau" | "truoc"; f: number; ao: string; skin: string }> = ({ kieu, lop, f, ao, skin }) => {
  if (kieu === "gaiGay") {
    const g = Math.sin(f / 3.2) * (f % 70 < 46 ? 4 : 0.6); // gãi một chặp rồi nghỉ
    if (lop === "truoc") return <Ong d={`M138 150 L${183 + g * 0.4} 104`} c={ao} />;
    return (
      <g>
        <Ong d={`M${183 + g * 0.4} 104 L${158 + g} ${62 - g * 0.6}`} c={ao} w={18} />
        <circle cx={149 + g} cy={54 - g * 0.6} r={11} fill={skin} stroke={LINE} strokeWidth={2.5} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${144 + g + i * 5} ${48 - g * 0.6 - i * 2} l-9 ${-5 + i * 2}`} stroke={LINE} strokeWidth={8} strokeLinecap="round" />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M${144 + g + i * 5} ${48 - g * 0.6 - i * 2} l-9 ${-5 + i * 2}`} stroke={skin} strokeWidth={4.5} strokeLinecap="round" />)}
      </g>
    );
  }
  if (kieu === "quatVat") {
    if (lop === "sau") return null;
    const q = Math.sin(f / 4) * 13;
    const hx = 137 + q * 0.5, hy = 150 + q * 0.35;
    return (
      <g>
        <path d={`M98 256 Q${112 + q * 0.3} 214 ${hx - 12} ${hy} L${hx + 16} ${hy + 4} Q160 210 148 258Z`} fill={ao} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M112 246 Q124 206 ${hx - 4} ${hy + 10} M132 250 Q142 210 ${hx + 6} ${hy + 14}`} stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" />
        <Ong d={`M139 150 L172 196 L${hx + 8} ${hy + 4}`} c={ao} w={18} />
        <circle cx={hx} cy={hy} r={10.5} fill={skin} stroke={LINE} strokeWidth={2.5} />
        {[0, 1].map((i) => <path key={i} d={`M${72 - i * 12} ${112 - i * 14} q-10 ${4 + q * 0.2} -16 -4`} stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={3} fill="none" strokeLinecap="round" />)}
      </g>
    );
  }
  if (lop === "sau") return null;
  const r = Math.sin(f / 3) * 1.1;
  return (
    <g>
      {[-1, 1].map((k) => (
        <g key={k}>
          <Ong d={`M${100 + k * 39} 150 L${100 + k * 50} 198 L${100 + k * 17} ${132 + r}`} c={ao} w={18} />
          <path d={`M${100 + k * 19} ${128 + r} Q${100 + k * 20} ${108 + r} ${100 + k * 5} ${100 + r}`} stroke={LINE} strokeWidth={21} fill="none" strokeLinecap="round" />
          <path d={`M${100 + k * 19} ${128 + r} Q${100 + k * 20} ${108 + r} ${100 + k * 5} ${100 + r}`} stroke={skin} strokeWidth={15.5} fill="none" strokeLinecap="round" />
          <path d={`M${100 + k * 6} ${108 + r} l${k * 9} 5 M${100 + k * 9} ${116 + r} l${k * 8} 4`} stroke={LINE} strokeWidth={1.8} />
        </g>
      ))}
    </g>
  );
};

/** nét vẽ đè lên thân áo */
export const VvAo: React.FC<{ kieu: VvKieu; back?: boolean }> = ({ kieu, back }) => {
  if (kieu === "dongPhuc")
    return (
      <g>
        <path d="M57 150 Q100 166 143 150 L144 172 Q100 188 56 172Z" fill="#F4F4F0" stroke={LINE} strokeWidth={2} />
        {!back && <path d="M100 150 V262" stroke={LINE} strokeWidth={2.5} />}
        {!back && <path d="M84 130 L100 154 L116 130 L122 138 L103 166 L97 166 L78 138Z" fill="#F4F4F0" stroke={LINE} strokeWidth={2.2} strokeLinejoin="round" />}
        {!back && <rect x={116} y={190} width={20} height={14} rx={2} fill="none" stroke="#F4F4F0" strokeWidth={2} />}
      </g>
    );
  if (kieu === "congAn" && !back)
    return (
      <g>
        <path d="M82 131 L100 154 L118 131 L126 140 L106 168 L100 156 L94 168 L74 140Z" fill="#5E8E58" stroke={LINE} strokeWidth={2.2} strokeLinejoin="round" />
        <path d="M100 160 V256" stroke={LINE} strokeWidth={2} />
        {[68, 112].map((x) => <rect key={x} x={x} y={178} width={22} height={18} rx={2} fill="none" stroke={LINE} strokeWidth={2} />)}
        <rect x={53} y={240} width={94} height={10} fill="#3A2A1E" stroke={LINE} strokeWidth={2} />
      </g>
    );
  return null;
};

/** mũ, vẽ trong nhóm đầu */
export const VvMu: React.FC<{ kieu: VvKieu; back?: boolean }> = ({ kieu, back }) => {
  if (kieu === "muSup")
    return (
      <g>
        <path d="M50 72 Q48 24 100 22 Q152 24 150 72 Q100 56 50 72Z" fill="#2E333C" stroke={LINE} strokeWidth={3} />
        <path d="M100 22 Q92 40 92 60 M74 28 Q64 44 64 64 M126 28 Q136 44 136 64" stroke="#4A515C" strokeWidth={2.5} fill="none" />
        <circle cx={100} cy={22} r={5} fill="#4A515C" stroke={LINE} strokeWidth={2} />
        {!back && <path d="M46 70 Q100 48 154 70 Q160 84 146 88 Q100 70 54 88 Q40 84 46 70Z" fill="#23272E" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />}
        {!back && <path d="M54 88 Q100 70 146 88 Q142 96 100 84 Q58 96 54 88Z" fill="#000" opacity={0.28} />}
      </g>
    );
  if (kieu === "congAn")
    return (
      <g>
        <path d="M44 58 Q46 22 100 20 Q154 22 156 58 Q100 42 44 58Z" fill="#4E7A4A" stroke={LINE} strokeWidth={3} />
        <path d="M50 54 Q100 40 150 54 L150 68 Q100 54 50 68Z" fill="#8A2A22" stroke={LINE} strokeWidth={2.5} />
        {!back && <path d="M58 66 Q100 52 142 66 Q136 80 100 72 Q64 80 58 66Z" fill="#1E2228" stroke={LINE} strokeWidth={2.5} />}
      </g>
    );
  return null;
};
