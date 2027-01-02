import React from "react";
import { Mu, Nguoi } from "./Nguoi";
import { Meo } from "./Nguoi";
import { Chu, MuNgua, San, Tuong } from "./Vat";

/** Ảnh đại diện kênh kiến thức (vuông, chữ nhật tròn hay hình tròn đều lọt mặt). Không ghi tên kênh. */
export const KtAvatar: React.FC = () => (
  <svg viewBox="0 0 1000 1000" width="100%" height="100%"><rect width={1000} height={1000} fill="#F2A93B" /><g stroke="#F8C46C" strokeWidth={70}>{[...Array(12)].map((_, i) => <path key={i} d={`M500 520 L${500 + Math.cos((i * Math.PI) / 6) * 1000} ${520 + Math.sin((i * Math.PI) / 6) * 1000}`} />)}</g>
    <Nguoi ai="tu" x={470} y={1700} s={2.35} mat={{ mat: "hip", mieng: "nhech", may: 0.6, nhin: [0.8, 0.2] }} mu={<Mu quai="deo" bong={0.3} />} tayT={[-100, -190]} tayP={[100, -190]} />
    <Meo x={790} y={985} s={1.35} mat="liec" /></svg>
);
/** Ảnh bìa Facebook 1640×624: phần quan trọng nằm giữa để điện thoại cắt hai bên vẫn đủ. */
export const KtBia: React.FC = () => (
  <svg viewBox="0 0 1640 624" width="100%" height="100%"><rect width={1640} height={624} fill="#AEE0F2" /><g transform="translate(-60 -440) scale(1.64 0.86)"><San tuong={false} /></g>
    <Nguoi ai="sau" x={450} y={735} s={0.98} mat={{ mat: "to", mieng: "ngac", may: 1.2, nhin: [1, 0.3] }} tayT={[-120, -380]} tayP={[120, -380]} />
    <g transform="translate(140 395)"><Tuong x={0} w={560} y={0} day={260} /></g>
    <Nguoi ai="tu" flip x={1190} y={700} s={0.86} mat={{ mat: "hip", mieng: "thang", may: 0.6 }} mu={<Mu quai="deo" />} />
    <g transform="translate(900 520) scale(0.5)"><MuNgua khau nong={62}><Meo x={0} y={-4} s={1.08} dang="nam" mat="ngu" /></MuNgua></g>
    <Chu x={850} y={112} s={74} c="#FFE27A" vien="#2B2233">TƯỞNG DẠI MÀ HÓA KHÔN</Chu></svg>
);
