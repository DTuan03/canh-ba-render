import type { BgTap } from "./kieu";
import { BEN } from "./QuayMuiBen";
import { BIEN } from "./QuayMuiBien";
import { BOONG } from "./QuayMuiBoong";
import { CAN } from "./QuayMuiCan";
import { DEN } from "./QuayMuiDen";
import { LAI } from "./QuayMuiLai";
import { NGOAI } from "./QuayMuiNgoai";

/** Bối cảnh, ảnh cận của tập "Con tàu cứ quay mũi về chỗ cũ" (`tau-quay-mui`, loạt Về đền, 25/12/2026). Khóa bắt đầu bằng "quayMui".
 *  Người vẽ sẵn trong nền (QuayMuiNguoi.tsx), đồ vật QuayMuiChung.tsx. Script dựng: scripts/build-tau-quay-mui.py */
export const CANH: Record<string, BgTap> = { ...BIEN, ...BOONG, ...LAI, ...NGOAI, ...BEN, ...DEN, ...CAN };
