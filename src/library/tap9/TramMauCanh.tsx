import React from "react";
import type { BgTap } from "./kieu";
import { AN_BG } from "./TramMauAn";
import { BEN_BG } from "./TramMauBen";
import { CAN_BG } from "./TramMauCan";
import { DIEN_BG } from "./TramMauDien";
import { NHA_BG } from "./TramMauNha";
import { QUANG_BG } from "./TramMauQuang";
import { SONG_BG } from "./TramMauSong";
import { XOM_BG } from "./TramMauXom";

/* Đẩy máy lại gần một chỗ trong cảnh để hai cảnh liền nhau không cùng một góc:
 * thêm vào biến thể một chữ "gan<Trái|Giữa|Phải|Dưới>" (vd "sau giat cauNoi ganTrai"). */
const GAN: Record<string, [number, number, number, string]> = {
  ganTrai: [320, 1300, 1.5, "đẩy máy lại gần nửa trái (người đứng x≈320)"],
  ganGiua: [540, 1300, 1.5, "đẩy máy lại gần giữa cảnh"],
  ganPhai: [800, 1300, 1.5, "đẩy máy lại gần nửa phải (người đứng x≈800)"],
  ganDuoi: [600, 1500, 1.35, "đẩy máy lại gần phần dưới (người ngồi ở bến)"],
};
const ganLai = (bg: BgTap): BgTap => ({
  ...bg,
  variants: { ...bg.variants, ...Object.fromEntries(Object.entries(GAN).map(([k, v]) => [k, v[3]])) },
  render: (v) => {
    const t = (v ?? "").split(" "), k = t.find((x) => x in GAN);
    if (!k) return bg.render(v);
    const [x, y, s] = GAN[k];
    return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>{bg.render(t.filter((x) => x !== k).join(" "))}</g>;
  },
});

/** Bối cảnh, ảnh cận của tập "Khúc trầm Mẫu trôi về". Khóa bắt đầu bằng "tramMau". */
export const CANH: Record<string, BgTap> = Object.fromEntries(
  Object.entries({ ...BEN_BG, ...AN_BG, ...SONG_BG, ...QUANG_BG, ...XOM_BG, ...NHA_BG, ...DIEN_BG, ...CAN_BG }).map(([k, b]) => [k, ganLai(b)]),
);
