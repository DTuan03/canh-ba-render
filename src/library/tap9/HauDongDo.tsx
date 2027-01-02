import React from "react";
import type { DoTap } from "./kieu";
import { LN, MIENG, Mic, R, vach } from "./HauDongChung";

/* Áo mũ, đồ cầm tay của tập "Hầu đồng bán vé cho khách du lịch". Khóa bắt đầu bằng "hauDong".
 * Đồ cầm tay: gốc (0,0) = bàn tay, trục thẳng đứng; đầu nhân vật tâm (100,84) bán kính 50. */
const GiayVo: React.FC = () => <g><path d="M-26 -6 Q-30 -34 -4 -40 Q24 -44 30 -16 Q36 12 8 18 Q-24 22 -26 -6Z" fill="#FBFAF4" stroke={LN} strokeWidth={3} /><path d="M-14 -24 l14 8 l-6 14 M8 -30 l6 20 M-18 2 l20 -4" stroke="#B8B4A8" strokeWidth={2} fill="none" /></g>;
const Tien: React.FC = () => <g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 3} ${-10 - i * 4}) rotate(${(i - 1) * 8})`}><R x={-30} y={-16} w={60} h={30} f={i % 2 ? "#7AC8A8" : "#E8A0C0"} k={2.5} r={3} /></g>)}</g>;
const So: React.FC = () => <g transform="rotate(-10)"><R x={-34} y={-60} w={68} h={84} f="#F4ECD4" k={3} r={3} />{vach(5).map((_, i) => <path key={i} d={`M-26 ${-46 + i * 14} H26`} stroke="#9AB4D8" strokeWidth={1.6} />)}<path d="M-34 -60 V24" stroke="#3A6AB8" strokeWidth={5} /></g>;
const Vun: React.FC = () => <g>{vach(7).map((_, i) => <path key={i} transform={`translate(${-20 + (i % 4) * 13} ${-24 + Math.floor(i / 4) * 16}) rotate(${i * 37})`} d="M-7 -5 L7 -6 L5 6 L-6 5Z" fill={i === 3 ? "#E8DCF8" : "#FFF8E8"} stroke={LN} strokeWidth={1.8} />)}</g>;
const BienNhan: React.FC = () => <g transform="rotate(-6)"><R x={-36} y={-78} w={72} h={90} f="#FBF8EE" k={3} />{vach(5).map((_, i) => <path key={i} d={`M-26 ${-62 + i * 13} h${44 - (i % 2) * 14}`} stroke="#4A4A70" strokeWidth={2} />)}<circle cx={14} cy={-6} r={13} fill="none" stroke="#D8282A" strokeWidth={3} /></g>;

export const DO: Record<string, DoTap> = {
  ...MIENG,
  hauDongMic: { tay: () => <g transform="translate(0 6) scale(0.34)"><Mic x={0} y={0} /></g> },
  hauDongGiayVo: { tay: () => <GiayVo /> },
  hauDongTien: { tay: () => <Tien /> },
  hauDongSo: { tay: () => <So /> },
  hauDongVun: { tay: () => <Vun /> },
  hauDongBienNhan: { tay: () => <BienNhan /> },
};

