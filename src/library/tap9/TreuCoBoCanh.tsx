import type { BgTap } from "./kieu";
import { CAN } from "./TreuCoBoCan";
import { DIEN } from "./TreuCoBoDien";
import { NHA } from "./TreuCoBoNha";
import { SONG } from "./TreuCoBoSong";

/** Bối cảnh, ảnh cận của tập "Trêu Cô Bơ một câu" (`treu-co-bo`). Khóa bắt đầu bằng "treuCoBo".
 *  Người vẽ sẵn trong nền (TreuCoBoNguoi.tsx). Script dựng: scripts/build-treu-co-bo.py */
export const CANH: Record<string, BgTap> = { ...SONG, ...NHA, ...DIEN, ...CAN };
