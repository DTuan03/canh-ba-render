import React from "react";
import type { CharacterLook } from "./Character";
import story from "../story.json";

/**
 * NHÂN VẬT MẪU theo vai. Kịch bản có thể dùng thẳng các id này,
 * hoặc khai báo nhân vật riêng trong "cast" của story.json:
 *   "cast": { "khoa": { "base": "youngMan", "apron": "#8A6A4A" } }
 */
export const PRESETS: Record<string, CharacterLook & { label: string }> = {
  boy: { label: "Bé trai", hair: "short", hairColor: "#1F1A24", shirt: "#8DB8DE", pants: "#2F2A33" },
  girl: { label: "Bé gái", hair: "bun", hairColor: "#1F1A24", shirt: "#F2E27D", pants: "#3B3540", ribbon: "#D94C4C" },
  youngMan: { label: "Chàng trai", hair: "short", hairColor: "#1F1A24", shirt: "#E9E4D8", pants: "#2F2A33", trim: "#B8322C" },
  youngWoman: { label: "Cô gái", hair: "long", hairColor: "#1F1A24", shirt: "#E7A6B4", pants: "#3B3540" },
  father: { label: "Người cha", hair: "short", hairColor: "#1F1A24", shirt: "#3F5E8C", pants: "#6B6250" },
  mother: { label: "Người mẹ", hair: "bun", hairColor: "#1F1A24", shirt: "#B5605E", pants: "#2F2A33", headwear: "khanVan" },
  grandpa: { label: "Ông cụ (khăn đóng, râu)", hair: "bald", hairColor: "#000", shirt: "#2E3A55", pants: "#E9E4D8", beard: "#ECEAE6", headwear: "khanDong" },
  grandma: { label: "Bà cụ (tóc bạc búi)", hair: "greyBun", hairColor: "#C9C6C2", shirt: "#7A5A45", pants: "#2F2A33", prop: "basket" },
  master: { label: "Thầy / người lớn tuổi có râu", hair: "short", hairColor: "#9C9994", shirt: "#7A5A45", pants: "#3B3540", beard: "#D8D5CF", belt: "#B8322C" },
  farmer: { label: "Nông dân đội nón lá", hair: "short", hairColor: "#1F1A24", shirt: "#6E5A4E", pants: "#3B3540", headwear: "nonLa" },
  farmerWoman: { label: "Nữ nông dân đội nón lá", hair: "bun", hairColor: "#1F1A24", shirt: "#5D7C8F", pants: "#2F2A33", headwear: "nonLa", prop: "basket" },
  monk: { label: "Nhà sư", hair: "bald", hairColor: "#000", shirt: "#B8844A", pants: "#B8844A" },
  craftsman: { label: "Thợ thủ công (tạp dề)", hair: "short", hairColor: "#1F1A24", shirt: "#5D7C8F", pants: "#3B3540", apron: "#8A6A4A" },
  // Dân làng cho cảnh đám đông
  villagerA: { label: "Dân làng A", hair: "short", hairColor: "#1F1A24", shirt: "#3F5E8C", pants: "#6B6250" },
  villagerB: { label: "Dân làng B", hair: "bun", hairColor: "#1F1A24", shirt: "#B5605E", pants: "#2F2A33", headwear: "khanVan" },
  villagerC: { label: "Dân làng C", hair: "greyBun", hairColor: "#CFCBC6", shirt: "#6E5A4E", pants: "#2F2A33" },
  villagerD: { label: "Dân làng D", hair: "bun", hairColor: "#1F1A24", shirt: "#E3C770", pants: "#3B3540", ribbon: "#D94C4C" },
  villagerE: { label: "Dân làng E", hair: "long", hairColor: "#1F1A24", shirt: "#E7A6B4", pants: "#3B3540" },
};

/**
 * DÀN NHÂN VẬT "LÀNG ĐỒNG MÂY" — thế giới chung cho mọi chủ đề (xem docs/luu-tru/NHAN-VAT.md).
 * Dùng thẳng id trong kịch bản: "who": "baNhan".
 */
export const UNIVERSE: Record<string, CharacterLook & { label: string }> = {
  // Gia đình trung tâm
  su: { label: "Su, 9 tuổi, cháu nội bà Nhàn (nhân vật chính)", child: true, hair: "short", hairColor: "#1F1A24", shirt: "#8DB8DE", pants: "#3B3540", prop: "lamp" },
  na: { label: "Na, 5 tuổi, em gái Su, nhìn thấy cõi âm", child: true, hair: "bun", hairColor: "#1F1A24", shirt: "#F2A7B8", pants: "#3B3540", ribbon: "#D94C4C" },
  baNhan: { label: "Bà Nhàn, thủ nhang đền Mẫu, từng hầu đồng 40 năm", hair: "greyBun", hairColor: "#CFCBC6", shirt: "#6E3B3B", pants: "#2F2A33", headwear: "khanVan", prop: "incense" },
  boLuc: { label: "Bố Lực, thợ mộc, không tin chuyện tâm linh", hair: "short", hairColor: "#1F1A24", shirt: "#5D7C8F", pants: "#3B3540", apron: "#8A6A4A", prop: "chisel" },
  meThao: { label: "Mẹ Thảo, bán hàng ở chợ phiên", hair: "bun", hairColor: "#1F1A24", shirt: "#B5605E", pants: "#2F2A33", headwear: "nonLa", prop: "basket" },
  // Người làng
  ongDo: { label: "Ông đồ Khang, giữ thần phả của đình", hair: "bald", hairColor: "#000", shirt: "#2E3A55", pants: "#2E3A55", robe: "#2E3A55", headwear: "khanDong", beard: "#D8D5CF", glasses: true, prop: "scroll" },
  suThay: { label: "Sư thầy Tịnh Minh, trụ trì chùa Vân", hair: "bald", hairColor: "#000", shirt: "#B8844A", pants: "#B8844A", robe: "#B8844A", prop: "beads" },
  coHanh: { label: "Cô Hạnh, có căn đồng, học việc ở đền Mẫu", hair: "long", hairColor: "#1F1A24", shirt: "#F4EEE2", pants: "#2F2A33", prop: "fan" },
  anhTung: { label: "Anh Tùng, cung văn hát chầu văn", hair: "short", hairColor: "#1F1A24", shirt: "#3B2F4A", pants: "#3B2F4A", robe: "#3B2F4A", headwear: "khanDong", prop: "dan" },
  bacTuDo: { label: "Bác Tư, lái đò bến sông", hair: "short", hairColor: "#5A5560", shirt: "#6E5A4E", pants: "#3B3540", headwear: "nonLa", beard: "#5A5560" },
  // Phản diện / nhân vật nhân quả
  thayHung: { label: "Thầy Hưng, thầy cúng giả, lừa người", hair: "short", hairColor: "#1F1A24", shirt: "#7A2E2E", pants: "#2F2A33", belt: "#E9B949", beard: "#1F1A24", prop: "incense" },
  baHoToan: { label: "Bá hộ Toàn, giàu và tham", hair: "short", hairColor: "#1F1A24", shirt: "#D9A441", pants: "#F4EEE2", belt: "#B8322C", beard: "#1F1A24" },
  baBaCan: { label: "Bà Ba Cân, bán hàng cân điêu ở chợ", hair: "bun", hairColor: "#1F1A24", shirt: "#8E5A7A", pants: "#2F2A33", headwear: "khanVan", prop: "basket" },
  // Trẻ con trong xóm
  tun: { label: "Thằng Tũn, 9 tuổi, bạn hàng xóm của Su, khoác lác", child: true, hair: "short", hairColor: "#2B2020", shirt: "#E3C770", pants: "#5B4A3A" },
  anhCo: { label: "Anh Cò, 13 tuổi, anh trai Tũn, hay bày trò", child: true, hair: "short", hairColor: "#1F1A24", shirt: "#6E8B5A", pants: "#3B3540" },
  // Hồi ức (thời trẻ / lúc còn sống)
  luaSong: { label: "Cô Lụa lúc còn sống (1966), áo cánh trắng", hair: "long", hairColor: "#1F1A24", shirt: "#F4F1EA", pants: "#2F2A33" },
  baNhanTre: { label: "Bà Nhàn thời trẻ (1966)", hair: "bun", hairColor: "#1F1A24", shirt: "#6E3B3B", pants: "#2F2A33", headwear: "khanVan" },
  lucNho: { label: "Bố Lực lúc 10 tuổi (1966)", child: true, hair: "short", hairColor: "#1F1A24", shirt: "#B9A98C", pants: "#5B4A3A" },
  // Cõi tâm linh
  maLua: { label: "Cô Lụa, hồn ma ở bến sông", ghost: true, hair: "long", hairColor: "#2B2A33", shirt: "#EDEFF2", pants: "#EDEFF2", robe: "#E3E8EE" },
  ongDia: { label: "Ông Địa (thổ công làng), chỉ trẻ con nhìn thấy", child: true, hair: "bald", hairColor: "#000", shirt: "#E3B23C", pants: "#C0453A", robe: "#C0453A", beard: "#F4F1EA", sash: "#C0453A", prop: "fan" },
};

/**
 * TRANG PHỤC NHẬP VAI: mặc lên bất kỳ nhân vật nào (giữ nguyên khuôn mặt, tóc).
 * Dùng cho sự tích (người làng "đóng vai" trong lời kể), hầu đồng, đám tang, hồn ma.
 *   trong cảnh:  { "who": "su", "costume": "tuong", ... }
 *   trong cast:  "giong": { "base": "su", "costume": "tuong" }
 */
export const COSTUMES: Record<string, Partial<CharacterLook> & { label: string }> = {
  vua: { label: "Vua", headwear: "crown", shirt: "#E3B23C", robe: "#E3B23C", trim: "#C0392B", belt: "#C0392B" },
  hoangHau: { label: "Hoàng hậu", headwear: "crown", shirt: "#C0392B", robe: "#C0392B", trim: "#E9B949", sash: "#E9B949" },
  congChua: { label: "Công chúa", headwear: "hoaTien", shirt: "#F7B6C2", robe: "#F7B6C2", trim: "#E9B949", sash: "#FBE3A1" },
  tienNu: { label: "Tiên nữ", headwear: "hoaTien", shirt: "#F4F1EA", robe: "#DDEBF2", sash: "#F7B6C2" },
  tuong: { label: "Tướng / tráng sĩ", headwear: "muQuan", hatColor: "#8E3B2E", shirt: "#8E3B2E", pants: "#2F2A33", belt: "#E9B949", prop: "sword" },
  quanVan: { label: "Quan văn", headwear: "muQuan", shirt: "#2E3A55", robe: "#2E3A55", trim: "#E9B949", prop: "scroll" },
  thanNui: { label: "Thần núi", headwear: "crown", hatColor: "#5E8A57", shirt: "#5E8A57", robe: "#4E7A4A", sash: "#A7B98A" },
  thanNuoc: { label: "Thần nước", headwear: "crown", hatColor: "#3F7FA8", shirt: "#3F7FA8", robe: "#2E5E80", sash: "#A9D0DE" },
  nongDanCo: { label: "Dân thường thời xưa", headwear: "khanVan", shirt: "#7A5A45", pants: "#3B3540" },
  // Hầu đồng: khăn chầu áo ngự theo màu giá
  giaDongDo: { label: "Áo ngự đỏ (thanh đồng hầu giá áo đỏ; KHÔNG dùng để vẽ Mẫu)", headwear: "khanChau", hatColor: "#C0392B", shirt: "#C0392B", robe: "#C0392B", trim: "#E9B949", sash: "#E9B949", prop: "fan" },
  giaDongXanh: { label: "Áo ngự xanh (thanh đồng hầu giá áo xanh; KHÔNG dùng để vẽ Mẫu)", headwear: "khanChau", hatColor: "#3E7A4E", shirt: "#3E7A4E", robe: "#3E7A4E", trim: "#E9B949", sash: "#E9B949", prop: "fan" },
  giaDongTrang: { label: "Áo ngự trắng (thanh đồng hầu giá áo trắng; KHÔNG dùng để vẽ Mẫu)", headwear: "khanChau", hatColor: "#EDEFF2", shirt: "#EDEFF2", robe: "#EDEFF2", trim: "#E9B949", sash: "#7FB0D0", prop: "fan" },
  giaDongLam: { label: "Áo lam, khăn xếp lam (thanh đồng hầu giá Ông Hoàng Bảy; nguồn: Tiền Phong, luatminhkhue.vn)", headwear: "khanChau", hatColor: "#2F5BA8", shirt: "#2F5BA8", robe: "#2F5BA8", trim: "#E9B949", sash: "#E9B949", prop: "none" },
  giaDongVang: { label: "Áo ngự vàng (thanh đồng hầu giá áo vàng; muốn gắn tên giá phải có nguồn)", headwear: "khanChau", hatColor: "#E3B23C", shirt: "#E3B23C", robe: "#E3B23C", trim: "#C0392B", sash: "#C0392B", prop: "sword" },
  aoTang: { label: "Đồ tang", headwear: "khanTang", shirt: "#F4F1EA", pants: "#F4F1EA" },
  hon: { label: "Hồn ma (trong suốt, lơ lửng)", ghost: true },
};

export const withCostume = (look: CharacterLook, costume?: string): CharacterLook => {
  if (!costume) return look;
  const c = COSTUMES[costume];
  if (!c) throw new Error(`Không có trang phục "${costume}"`);
  const { label: _l, ...rest } = c;
  if (costume === "hon") return { ...look, ...rest }; // hồn ma: giữ nguyên quần áo, chỉ trong suốt
  // Trang phục mới thay luôn đồ nghề của vai thường (tạp dề, đai, viền, đạo cụ); giữ khuôn mặt, tóc, râu, kính
  return { ...look, apron: undefined, belt: undefined, trim: undefined, sash: undefined, robe: undefined, prop: "none", ...rest };
};

type CastEntry = Partial<CharacterLook> & { base?: string; costume?: string; voice?: unknown };
const storyCast = ((story as unknown as { cast?: Record<string, CastEntry> }).cast ?? {}) as Record<string, CastEntry>;
/** null trong kịch bản = bỏ thuộc tính đó (ví dụ "apron": null để cởi tạp dề). */
const dropNulls = (o: object) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v === null ? undefined : v]));
const BASES: Record<string, CharacterLook> = { ...PRESETS, ...UNIVERSE };

/** Nhân vật dùng được trong kịch bản = mẫu theo vai + dàn Làng Đồng Mây + nhân vật riêng của truyện. */
/** Kiểu vẽ cả truyện: không đặt = kiểu 1 cũ (mặc định từ 09/12/2026); "k1moi" = kiểu 1 mới. Vai nào đặt style riêng thì giữ của vai. */
const STORY_STYLE = (story as unknown as { charStyle?: CharacterLook["style"] }).charStyle;

/** Dựng bảng nhân vật từ "cast" của một truyện (dùng cho video, và cho tool dựng xem trước với dàn vai riêng). */
export const castFrom = (sc: Record<string, CastEntry>, style?: CharacterLook["style"]): Record<string, CharacterLook> => {
  const all: Record<string, CharacterLook> = {
    ...BASES,
    ...Object.fromEntries(
      Object.entries(sc).map(([id, { base, costume, voice: _v, ...over }]) => [
        id,
        withCostume({ ...(BASES[base ?? id] ?? BASES.youngMan), ...dropNulls(over) } as CharacterLook, costume),
      ]),
    ),
  };
  return style ? Object.fromEntries(Object.entries(all).map(([k, l]) => [k, l.style ? l : { ...l, style }])) : all;
};

export const CAST: Record<string, CharacterLook> = castFrom(storyCast, STORY_STYLE);
/** Tool dựng (tool/) bọc cảnh trong CastContext để xem trước với dàn vai đang sửa; video thường dùng CAST. */
export const CastContext = React.createContext<Record<string, CharacterLook>>(CAST);
