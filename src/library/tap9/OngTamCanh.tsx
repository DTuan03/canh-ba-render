import type { BgTap } from "./kieu";
import { CAN_BG } from "./OngTamCan";
import { DEN_BG } from "./OngTamDen";
import { NHA_BG } from "./OngTamNha";
import { RUONG_BG } from "./OngTamRuong";
import { SAN_BG } from "./OngTamSan";

/* Bối cảnh tập ong-tam-cay-ruong ("Ông Tám cày ruộng hầu Quan lớn", loạt Có căn). Khóa bắt đầu bằng "ongTam".
 * Người vẽ sẵn trong nền (OngTamNguoi.tsx), biến thể "noi" mở miệng theo giọng; đồ vật ở OngTamChung.tsx. */
export const CANH: Record<string, BgTap> = { ...RUONG_BG, ...SAN_BG, ...DEN_BG, ...NHA_BG, ...CAN_BG };
