import React from "react";
import type { BgTap } from "./kieu";
import { CAN_BG } from "./QuyenTienCan";
import { Oi } from "./QuyenTienChung";
import { CDien, DIEN_BG } from "./QuyenTienDien";
import { NGOAI_BG } from "./QuyenTienNgoai";
import { Ng } from "./QuyenTienNguoi";

/* Bối cảnh, ảnh cận của tập "Đền quyên tám trăm triệu cứu lũ". Khóa bắt đầu bằng "quyenTien".
 * Điện (thẳng, ngang, cận ban): QuyenTienDien.tsx · sân, văn phòng, kho, nhà Lộc, bãi đê, đèo, cabin, điểm trường, xã, cổng: QuyenTienNgoai.tsx
 * ảnh cận: QuyenTienCan.tsx · đồ chung: QuyenTienChung.tsx · người: QuyenTienNguoi.tsx */
/** BÌA: đêm tiệc, giá Quan Đệ Tam áo trắng chỉ về Lộc áo đỏ nép cột, người giơ điện thoại kín hai bên; mọi thứ quan trọng trên y≈1130 */
const CBia: React.FC = () => <g><g transform="translate(540 0) scale(0.92) translate(-540 -330)"><CDien variant="dam dt hau" /></g>
  <Ng who="quan" x={400} y={1150} size={760} e="determined" p="point" seed={3} /><Ng who="locDo" x={880} y={1130} size={640} e="sad" p="idle" flip seed={5} /><Oi k={0.3} /></g>;
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NGOAI_BG, ...CAN_BG, quyenTienBia: { label: "Bìa: đêm tiệc, giá Quan Đệ Tam áo trắng chỉ về Lộc áo đỏ nép cột (vẽ sẵn)", render: () => <CBia /> } };
