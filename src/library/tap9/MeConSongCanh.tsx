import type { BgTap } from "./kieu";
import { CAN } from "./MeConSongCan";
import { DEN } from "./MeConSongDen";
import { NHA } from "./MeConSongNha";
import { SAN } from "./MeConSongSan";
import { TRAI } from "./MeConSongTrai";

/** Bối cảnh, ảnh cận của tập "Mẹ còn sống, tôi đã lập bàn thờ mẹ" (`me-con-song`). Khóa bắt đầu bằng "meConSong":
 *  Nha (gian thờ) · Mat (cận mặt) · Trai (trại dưỡng lão) · Den (đền Mẫu) · San (sân, cổng, đường) · Can (ảnh cận) · Bep. Người vẽ sẵn trong nền. */
export const CANH: Record<string, BgTap> = { ...NHA, ...TRAI, ...DEN, ...SAN, ...CAN };
