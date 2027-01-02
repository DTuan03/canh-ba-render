import type { BgTap } from "./kieu";
import { CAN } from "./LonDatCan";
import { DEN } from "./LonDatDen";
import { NGOAI } from "./LonDatNgoai";
import { DAY, TRO } from "./LonDatTro";
import { XUONG } from "./LonDatXuong";

/* Tập "Lợn đất mở phủ" (lon-dat-mo-phu-p1…p5): gom bối cảnh. Người ở LonDatNguoi.tsx, đồ ở LonDatChung.tsx. */
export const CANH: Record<string, BgTap> = { lonDatTro: TRO, lonDatDay: DAY, lonDatXuong: XUONG, lonDatNgoai: NGOAI, lonDatDen: DEN, lonDatCan: CAN };
