import type { DoTap } from "./kieu";
import { LOP } from "./MuoiNguoiNguoi";

/** Áo mũ, đồ cầm tay của tập "Mười người, một cái ghế". Khóa bắt đầu bằng "muoiNguoi": áo đồng phục xe ôm (khô, ướt vai), áo the nâu cụ Lẫm, áo cánh nâu cô Quỳnh, áo nỉ, áo dạ, áo phông, áo hoa, vest, áo len + mũ len + khăn len (người bệnh và vợ), áo bông, sơ mi, ba màu áo mưa, áo dài trắng trình đồng, áo vải thợ mộc. */
export const DO: Record<string, DoTap> = Object.fromEntries(Object.entries(LOP).map(([k, v]) => [k, { tay: v.tay, than: v.than, dau: v.dau, truoc: v.truoc }])) as Record<string, DoTap>;
