import React from "react";
import { BanThanTruoc, type BanThanKieu } from "./BanThanNguoi";
import { BeCon, NamTien } from "./BeCon";
import { DoHoangBo } from "./HoangBoCheo";
import { BoMoi, ChenTay, DaoQuai, GuiSau, KhanCuAu } from "./ChauLucDo";
import { BotTay, ChanCao, Gui, QuaiGui, VanVai, type PhuKien } from "./PhuKienChauNam";
import { AmChe, CHE_THAT, ChenChe, CocNap, CocTrong, KhayChe } from "./DoChe";
import { interpolate, useCurrentFrame } from "remotion";
import { Character2 } from "./Character2";
import { CharacterK1 } from "./CharacterK1";
import { CharacterKD } from "./CharacterKD";
import { AoMua, AoMuaSau, AoRong, ChoiTre, DayChuyen, GiayDau, KhanLam, LongDaoNho, MatNhap, TayAoMua, TayAoRong, type QuanTranhKieu } from "./TrangPhucQuanTranh";
import { MamCoDau, MamCoSau, MamCoTay, MamCoThan, MamCoTruoc, type MamCoKieu } from "./MamCoNguoi";
import { AoGam, BoBot, KhanGam, MatLe, NonTay, TAY_GAP, TayGap, doBaCu } from "./NoiTrungDo";
import { AnhOmCuu } from "./KhongThayDo";
import { ChoiCam } from "./ChoiDot";
import { VvAo, VvMu, VvProp, VvTay, type VvDo, type VvKieu } from "./VotVongDo";
import { TapLop, TapTay } from "./tap9";
import { AoTranThu, GhetTay, HeoNho, KhanMoRiu, XoiNho } from "./HoangDoiDo";

export const EXPRESSIONS = {
  happy: "vui, cười",
  neutral: "bình thường",
  sad: "buồn",
  determined: "quyết tâm, nghiêm",
  surprised: "ngạc nhiên, hoảng",
  cry: "khóc (có nước mắt)",
  angry: "giận",
} as const;
export const POSES = {
  idle: "đứng yên",
  point: "chỉ tay",
  wave: "vẫy tay / giơ tay",
  hold: "hai tay trước người (cầm đạo cụ nếu có)",
  carve: "gõ vồ vào đục (thợ đang làm)",
  kneel: "quỳ",
  bow: "cúi chào, nhắm mắt",
  cheer: "giơ hai tay reo mừng, nhún nhảy",
  comb: "giơ tay chải tóc (dùng với back: true, ngồi quay lưng)",
  flail: "vùng vẫy hai tay (rơi, chìm dưới nước)",
  hug: "hai tay ôm vào trước ngực (ôm người, ôm mình)",
  scared: "hai tay che mặt vì sợ",
  sit: "ngồi bệt / ngồi trên phản (như quỳ nhưng tay buông)",
  dance: "múa quạt chậm, uyển chuyển (hầu đồng; KHÔNG dùng cho giá Mẫu)",
  spread: "dang ngang hai tay (đứng chắn cho ai)",
  ngoiOm: "ngồi, hai tay đỡ vật trước bụng (chén: trường chen)",
  bitTai: "quỳ, hai tay bịt chặt hai tai (ông Lường, tập Thác Bờ)",
  vanVe: "ngồi còng, hai tay vân vê vạt áo như bà cụ nhà quê (cô Lệ bị nhập)",
  doiDang: "đang ngồi thẳng thì lưng còng dần, tay vân vê vạt áo (đổi trong cảnh)",
  chiRang: "ngồi, hai ngón tay chỉ vào răng mình",
  omCo: "hai tay ôm cổ họng",
  apTuong: "đứng, một tay khum bên tai, nghe qua tường",
  ngheMay: "đứng hoặc quỳ, tay phải áp điện thoại vào tai (quyNghe: quỳ)",
  quyNghe: "quỳ, tay phải áp điện thoại vào tai",
  gaiGay: "một tay gãi gáy, cười ngượng (Tú, tập Vớt vong)",
  cheo: "chèo đò, hai tay đưa đôi mái chèo (giá Cô Bơ; prop \"cheo\")",
} as const;
export type Expression = keyof typeof EXPRESSIONS;
export type Pose = keyof typeof POSES;
export type HairStyle = "bun" | "short" | "greyBun" | "bald" | "long" | "braid" | "messy" | "haiBim"; // haiBim: bé gái tóc buộc hai bên (15/12/2026)

export type CharacterLook = {
  /** món riêng loạt "Mua thần bán thánh": khóa trong src/library/tap9/<Tập>Do.tsx (xem tap9/kieu.ts) */
  tap?: string;
  hair: HairStyle;
  hairColor: string;
  shirt: string;
  pants: string;
  trim?: string; // viền cổ / gấu áo
  belt?: string; // đai lưng
  apron?: string; // tạp dề thợ mộc
  beard?: string;
  headwear?: "khanDong" | "khanVan" | "nonLa" | "khanChau" | "crown" | "muQuan" | "hoaTien" | "khanTang" | "phuDien" | "muCoi" | "moQua" | "khanVanh" | "muBaoHo" | "muSao";
  ribbon?: string;
  prop?: `tap:${string}` | "fan" | "basket" | "chisel" | "incense" | "sword" | "lamp" | "dan" | "scroll" | "beads" | "ganh" | "ken" | "trong" | "can" | "phone" | "coLenh" | "boc" | "chongQuat" | "goi" | "tui" | "mamLe" | "cheo" | "giay" | "longDao" | "non" | "cheoMe" | "cheoDung" | "quatGiay" | "phongBi" | "chenXanh" | "chenVang" | "cocNap" | "khayChe" | "amDoc" | "cocTrong" | "trung" | "choiDot" | "choiDung" | "choiLat" | "choiLatDua" | VvDo | "none"; // trung = quả trứng trong giấy xi măng, mamLe = quỳ đội mâm lễ vàng qua đầu (dùng với pose kneel), coLenh = cờ lệnh vàng, boc = bọc chăn em bé, chongQuat = chồng quạt giấy, goi = gói bánh lá, tui = túi vải
  /** món cầm tay trái (dáng hold, point, sit, dance, wave…), vd kiếm lệnh khi tay phải cầm cờ lệnh */
  propL?: CharacterLook["prop"];
  /** vật ôm, đặt trước người (vẽ đè lên thân; 15/12/2026): be = em bé bọc tã · bia = tấm bia đá · tieu = tiểu sành phủ vải đỏ · anh = khung ảnh thờ · cheoGac = đôi chèo gác ngang gối (dùng với sit) · denCa = đèn lồng giấy hình con cá */
  om?: "be" | "bia" | "tieu" | "anh" | "anhCuu" | "cheoGac" | "denCa";
  /** chữ trên tấm bia khi om = "bia" */
  omChu?: string;
  /** trang phục vẽ đè của tập "Hai người cùng xưng là Quan" (15/12/2026): áo ngự lam thêu rồng, áo mưa rách chân đất, dây chuyền, chổi. Xem TrangPhucQuanTranh.tsx */
  quanTranh?: QuanTranhKieu;
  /** áo gấm tím, khăn vấn nhung, khuyên ngọc của cô Lệ (NoiTrungDo.tsx); lech = khăn tuột lệch sau khi ngã */
  gam?: boolean | "lech";
  /** tay trái bó bột, dây đeo trắng */
  boBot?: boolean;
  /** mắt lúc nhập: quan (lam sáng, uy) · ta (con ngươi dọc, nước rỉ khóe miệng) */
  nhap?: "quan" | "ta" | "taCuoi";
  /** ngủ: mắt nhắm (tập Không có thầy nào cả) */
  ngu?: boolean;
  /** ngoẹo cổ (độ) */
  ngoeo?: number;
  /** áo giá Ông Hoàng Đôi (15/12/2026): áo xanh, áo trấn thủ, khăn mỏ rìu, ghệt (HoangDoiDo.tsx); heo: tay cầm hèo; xoi: cầm nắm xôi; xoiGio: giơ cao nắm xôi bốc khói */
  hoangDoi?: "ao" | "heo" | "xoi" | "xoiGio";
  /** phục trang, đồ cầm tay tập "Mâm cỗ bẫy Thánh": quan áo tía (gươm, roi, mâm, chuôi gãy), lính, hoa nhài, móm (MamCoNguoi.tsx) */
  mamCo?: MamCoKieu;
  /** vật ôm trước người tập "Người bán thần sông": đấu phủ vải, đấu rỗng, đấu thóc, hũ sành, bọc vải, liềm, râu bạc (BanThanNguoi.tsx; dáng hold) */
  banThan?: BanThanKieu;
  /** nét riêng tập Vớt vong (15/12/2026): đồng phục, mũ sụp, công an xã, lấy vạt áo quạt mặt, ôm miệng (VotVongDo.tsx) */
  vv?: VvKieu;
  /** váy/áo dài phủ chân (áo ngự hầu đồng, áo tu, áo cổ trang) */
  robe?: string;
  /** dải lụa vắt vai, bay nhẹ (tiên, giá đồng) */
  sash?: string;
  /** màu khăn chầu / vương miện / mũ (mặc định theo loại) */
  hatColor?: string;
  glasses?: boolean;
  /** trẻ con: chân ngắn, đầu to */
  child?: boolean;
  /** màu bàn tay khác màu da (tay nhuộm xanh, tập Cô Tám) */
  tay?: string;
  /** màu áo đứa bé lả đang được bế (hiện ở dáng "hug", và "point": tay kia chìa nắm tiền; BeCon.tsx) */
  beCon?: string;
  /** chén men lam trong hai tay (dáng "hold", "ngoiOm"; "cheer" = giơ cao quá đầu): 0 = lành, 0..1 = đường nứt (ChauLucDo.tsx) */
  chen?: number;
  /** giá Chầu Lục: khăn củ ấu, vai gùi, dao dắt lưng; "moi" = thêm hai bó mồi lửa ở hai tay (ChauLucDo.tsx) */
  chauLuc?: boolean | "moi";
  /** phụ kiện: bot = tay còn bọt xà phòng, gui = đeo gùi nan, van = vác ván bóc (PhuKienChauNam.tsx) */
  phu?: PhuKien;
  /** nhấc chân cao như trèo qua vật vô hình (đứng, không mặc robe) */
  chanCao?: boolean;
  /** hồn ma: trong suốt, da xanh tái, lơ lửng, mờ dần ở chân */
  ghost?: boolean;
  /** áo hầu đồng: vân kiên (yếm vai) thêu, cổ giao lĩnh viền kim tuyến, hoa văn thêu, đai có tua, tay áo loe viền kim tuyến.
   *  Màu áo theo giá hầu (shirt/robe/belt/hatColor), ví dụ Cô Đôi Thượng Ngàn: áo xanh lá nhạt, khăn xanh, đai xanh. */
  hauDong?: boolean;
  /** màu kim tuyến, chỉ thêu (mặc định vàng) */
  thread?: string;
  /* ---- Đa dạng hóa nhân vật (07/12/2026): mọi trường đều tùy chọn, không có thì vẽ như cũ ---- */
  /** màu da (mặc định da sáng). Ví dụ da sạm nắng "#D9A87E", da ngăm "#B98462" */
  skin?: string;
  /** vóc người: thin = gầy (người và mặt hẹp lại), stout = đậm người (mặt, vai rộng ra) */
  build?: "thin" | "stout";
  /** lưng còng: người già cúi về trước */
  hunch?: boolean;
  /** nếp nhăn trán, rãnh má (người già, người khắc khổ) */
  wrinkles?: boolean;
  /** râu lún phún (màu) */
  stubble?: string;
  /** gò má cao, má hóp (người gầy, nghiện rượu) */
  gaunt?: boolean;
  /** tóc ướt bết, nhỏ nước */
  wet?: boolean;
  /** mặt trắng tái, môi tím, quầng mắt (người chết đuối hiện về; không trong suốt như ghost) */
  pale?: boolean;
  /** quầng thâm + bóng nửa mặt (chỉ kiểu "kd2"): người ốm, mất ngủ, bị ám. Người thường không đặt. */
  tham?: boolean;
  /** vòng vết bầm tím quanh cổ */
  bruise?: boolean;
  /** khăn mỏ quạ (phụ nữ Bắc Bộ): dùng headwear "moQua" */
  /** dây chun buộc bím tóc (màu) */
  tie?: string;
  /* ---- Kiểu vẽ 2 "búp bê" (Character2.tsx) ---- */
  /** "v2": đầu to tròn, đổ bóng mềm, mắt có tròng, áo chi tiết */
  style?: "v2" | "k1moi" | "k1cu" | "kd" | "kd2"; // "kd" = mặt dài kinh dị (CharacterKD, bị chê xấu, không dùng); "kd2" = kiểu 1 cũ bỏ má hồng, mắt có lòng trắng + con ngươi nhỏ; quầng thâm + bóng nửa mặt chỉ khi look.tham // không đặt = kiểu 1 CŨ như những video đầu (chốt lại 09/12/2026); "k1moi" = kiểu 1 mới (CharacterK1, 08/12)
  /** kiểu áo: canh (áo cánh), baBa (bà ba cúc giữa, túi), quanPhuc (quân phục: cổ bẻ, túi ngực, thắt lưng), len (áo len), soMi (sơ mi), the (áo the) */
  collar?: "canh" | "baBa" | "quanPhuc" | "len" | "soMi" | "the";
  /** hoa văn vải: hoa (hoa nhí), ke (kẻ ô), cham (chấm bi) */
  pattern?: "hoa" | "ke" | "cham";
  patternColor?: string;
  patternColor2?: string;
  /** mắt: glow = đỏ rực (ma dữ, chỉ dùng chỗ rợn nhất), dead = tròng to không ánh sáng,
   * hollow = hốc mắt đen trũng có đốm trắng nhỏ, vệt đen chảy xuống má (hồn ma chết đuối), closed = nhắm (xác) */
  eyes?: "glow" | "dead" | "hollow" | "closed";
  /** chết đuối (v2): da xám xanh, gân thâm, tóc ướt rủ che nửa mặt dính rong, áo loang bùn, chân bùn */
  drowned?: boolean;
  /** đồ bảo hộ y tế chống dịch (11/12/2026, chuyện y tế 2021): mũ trùm trắng, khẩu trang, kính chắn giọt bắn. Áo quần đặt shirt/pants trắng. */
  baoHo?: boolean;
  /** chân: dep (dép tổ ong, mặc định), bare (chân trần), shoe (giày) */
  feet?: "dep" | "bare" | "shoe";
};

const SKIN = "#F3D7BE";

/** Mũ trùm bảo hộ + khẩu trang + kính chắn giọt bắn, vẽ đè lên đầu (tâm 100,84 bán kính 50) */
const BaoHo: React.FC<{ back: boolean }> = ({ back }) =>
  back ? (
    <g>
      <circle cx={100} cy={82} r={57} fill="#F4F6F8" stroke={LINE} strokeWidth={3} />
      <path d="M60 60 Q100 40 140 60" stroke="#C8D2DC" strokeWidth={3} fill="none" />
      <path d="M46 92 Q100 104 154 92" stroke="#2F6FB0" strokeWidth={5} fill="none" />
    </g>
  ) : (
    <g>
      <path d="M100 25 A57 57 0 1 1 99.9 25 Z M100 54 A36 38 0 1 0 100.1 54 Z" fillRule="evenodd" fill="#F4F6F8" stroke={LINE} strokeWidth={3} />
      <path d="M64 92 A36 38 0 0 1 136 92" stroke="#C8D2DC" strokeWidth={2.5} fill="none" />
      <path d="M66 99 Q100 91 134 99 L130 123 Q100 140 70 123Z" fill="#DCEAF4" stroke={LINE} strokeWidth={2.5} />
      <path d="M72 106 Q100 100 128 106 M73 114 Q100 110 127 114" stroke="#A8BCCC" strokeWidth={2} fill="none" />
      <path d="M66 101 L48 92 M134 101 L152 92" stroke="#E8EEF2" strokeWidth={3} />
      <rect x={50} y={42} width={100} height={98} rx={16} fill="#CFE8FF" opacity={0.2} stroke="#8FB8D8" strokeWidth={3} />
      <rect x={50} y={42} width={100} height={10} rx={5} fill="#2F6FB0" stroke={LINE} strokeWidth={2} />
      <path d="M60 60 L72 120" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} />
    </g>
  );
export const LINE = "#2B2233";

/* ---------- Khuôn mặt ---------- */

const Eyes: React.FC<{ expression: Expression; blink: number; closed: boolean }> = ({ expression, blink, closed }) => {
  if (expression === "happy" || closed) {
    return (
      <g stroke={LINE} strokeWidth={3.5} fill="none" strokeLinecap="round">
        <path d="M78 86 Q85 79 92 86" />
        <path d="M108 86 Q115 79 122 86" />
      </g>
    );
  }
  if (expression === "cry") {
    return (
      <g stroke={LINE} strokeWidth={3.5} fill="none" strokeLinecap="round">
        <path d="M78 84 Q85 90 92 84" />
        <path d="M108 84 Q115 90 122 84" />
      </g>
    );
  }
  const r = expression === "surprised" ? 6.5 : 4;
  return (
    <g fill={LINE}>
      <ellipse cx={85} cy={86} rx={r} ry={(r + 1) * blink} />
      <ellipse cx={115} cy={86} rx={r} ry={(r + 1) * blink} />
      {expression === "surprised" && (
        <g fill="#fff">
          <circle cx={87} cy={83} r={1.8} />
          <circle cx={117} cy={83} r={1.8} />
        </g>
      )}
    </g>
  );
};

/** Mắt kiểu "kd2": lòng trắng hơi đục, con ngươi nhỏ, mí trên dày; mở to khi hoảng */
const EyesKD2: React.FC<{ expression: Expression; blink: number }> = ({ expression, blink }) => {
  const wide = expression === "surprised";
  const h = (wide ? 8 : expression === "angry" || expression === "determined" ? 4.5 : 5.8) * blink;
  return (
    <g>
      {[85, 115].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy={86} rx={8.5} ry={Math.max(0.6, h)} fill="#EEE8DC" stroke={LINE} strokeWidth={2} />
          {blink > 0.5 && <circle cx={cx} cy={86} r={wide ? 2.4 : 3.2} fill="#1A1214" />}
          <path d={`M${cx - 9.5} ${86 - h * 0.4} Q${cx} ${86 - h - 2.5} ${cx + 9.5} ${86 - h * 0.4}`} stroke={LINE} strokeWidth={3.2} fill="none" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

export const Brows: React.FC<{ expression: Expression }> = ({ expression }) => {
  const paths: Partial<Record<Expression, [string, string]>> = {
    sad: ["M77 74 L91 69", "M123 74 L109 69"],
    cry: ["M77 74 L91 68", "M123 74 L109 68"],
    determined: ["M76 70 L92 76", "M124 70 L108 76"],
    angry: ["M75 68 L93 78", "M125 68 L107 78"],
    surprised: ["M77 66 Q85 60 93 66", "M107 66 Q115 60 123 66"],
  };
  const p = paths[expression];
  if (!p) return null;
  return (
    <g stroke={LINE} strokeWidth={3.5} strokeLinecap="round" fill="none">
      <path d={p[0]} />
      <path d={p[1]} />
    </g>
  );
};

export const Mouth: React.FC<{ expression: Expression; open: number; lip?: string }> = ({ expression, open, lip = LINE }) => {
  if (open > 0.05) {
    return <path d={`M90 105 Q100 ${106 + open * 12} 110 105 Z`} fill="#4A1E24" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />;
  }
  if (expression === "surprised") return <ellipse cx={100} cy={108} rx={6} ry={8} fill="#7A2E3A" stroke={LINE} strokeWidth={2.5} />;
  const d: Record<Expression, string> = {
    happy: "M89 104 Q100 115 111 104",
    neutral: "M93 106 L107 106",
    sad: "M90 110 Q100 102 110 110",
    cry: "M88 111 Q100 100 112 111",
    determined: "M92 107 L108 105",
    angry: "M90 109 Q100 104 110 109",
    surprised: "",
  };
  return <path d={d[expression]} stroke={lip} strokeWidth={lip === LINE ? 3 : 5} fill="none" strokeLinecap="round" />;
};

export const Tears: React.FC<{ frame: number }> = ({ frame }) => (
  <g fill="#7FC4F0" stroke={LINE} strokeWidth={1.5}>
    {[0, 1].map((k) => {
      const t = ((frame + k * 22) % 44) / 44;
      const y = 92 + t * 34;
      return (
        <g key={k} opacity={1 - t * 0.6}>
          <path d={`M80 ${y} q-4 7 0 9 q4 -2 0 -9Z`} />
          <path d={`M120 ${y} q-4 7 0 9 q4 -2 0 -9Z`} />
        </g>
      );
    })}
  </g>
);

export const Hair: React.FC<{ look: CharacterLook }> = ({ look }) => {
  const { hair, hairColor: color, ribbon } = look;
  if (hair === "bald") return null;
  if (hair === "short")
    return (
      <path
        d="M52 84 Q48 30 100 30 Q152 30 148 84 Q142 60 124 56 Q104 66 84 56 Q60 60 52 84Z"
        fill={color}
        stroke={LINE}
        strokeWidth={3}
      />
    );
  if (hair === "braid")
    // tóc rẽ ngôi, tết một bím thả sau gáy vắt ra vai phải (bé gái)
    return (
      <g>
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={i} cx={150 + i * 2} cy={104 + i * 20} rx={11 - i} ry={12} fill={color} stroke={LINE} strokeWidth={2.5} />
        ))}
        <rect x={150} y={196} width={14} height={8} rx={3} fill={look.tie ?? "#D94C4C"} stroke={LINE} strokeWidth={2} />
        <path d="M152 204 L148 222 L160 222 L164 204Z" fill={color} stroke={LINE} strokeWidth={2} />
        <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q138 58 104 54 L100 40 L96 54 Q62 58 52 86Z" fill={color} stroke={LINE} strokeWidth={3} />
      </g>
    );
  if (hair === "haiBim")
    // bé gái tóc rẽ ngôi, buộc hai chùm hai bên, dây chun màu
    return (
      <g>
        {[-1, 1].map((k) => (
          <g key={k} transform={`translate(${100 + k * 52} 78)`}>
            <path d={`M0 -8 Q${k * 34} -14 ${k * 30} 26 Q${k * 28} 54 ${k * 14} 62 Q${k * 4} 40 ${k * -2} 12Z`} fill={color} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
            <circle cx={k * 3} cy={0} r={8} fill={look.tie ?? "#F06A8A"} stroke={LINE} strokeWidth={2.5} />
          </g>
        ))}
        <path d="M52 84 Q48 34 100 34 Q152 34 148 84 Q138 56 104 52 L100 38 L96 52 Q62 56 52 84Z" fill={color} stroke={LINE} strokeWidth={3} />
      </g>
    );
  if (hair === "messy")
    // tóc ngắn rối, bờm xờm (đàn ông khắc khổ)
    return (
      <path
        d="M50 88 Q40 44 64 34 L60 22 L80 30 L84 14 L100 28 L112 12 L120 30 L138 18 L136 36 Q160 46 150 88 Q144 62 128 58 Q108 70 92 58 Q70 62 50 88Z"
        fill={color}
        stroke={LINE}
        strokeWidth={3}
        strokeLinejoin="round"
      />
    );
  if (hair === "long")
    return (
      <g>
        <path d="M50 84 Q44 170 60 230 L140 230 Q156 170 150 84Z" fill={color} stroke={LINE} strokeWidth={3} />
        <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={color} stroke={LINE} strokeWidth={3} />
      </g>
    );
  const grey = hair === "greyBun";
  return (
    <g>
      <circle cx={grey ? 100 : 128} cy={grey ? 30 : 34} r={grey ? 18 : 16} fill={color} stroke={LINE} strokeWidth={3} />
      {ribbon && <path d="M138 30 L158 16 L151 40Z" fill={ribbon} stroke={LINE} strokeWidth={2} />}
      <path d="M52 86 Q48 36 100 36 Q152 36 148 86 Q132 56 100 58 Q68 56 52 86Z" fill={color} stroke={LINE} strokeWidth={3} />
    </g>
  );
};

/** Lớp thêu của áo hầu đồng (vẽ đè lên thân áo, váy). */
export const HauDongEmbroidery: React.FC<{ look: CharacterLook; legH: number; kneel: boolean; child: boolean; frame: number }> = ({ look, legH, kneel, child, frame }) => {
  const G = look.thread ?? "#E9B949";
  const G2 = "#FFF1B8";
  const hemY = 240 + legH;
  const sway = Math.sin(frame / 8) * 3;
  return (
    <g>
      {/* hoa văn thêu trên thân áo: mây cuộn, hoa sen nhỏ, kim sa */}
      {[
        [76, 190],
        [124, 196],
        [100, 236],
      ].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          <path d="M-12 0 q4 -10 12 -6 q8 -8 12 2 q-6 6 -12 2 q-6 6 -12 2Z" fill="none" stroke={G} strokeWidth={2} />
          <circle cx={0} cy={-2} r={2.5} fill={G2} />
        </g>
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={60 + ((i * 37) % 84)} cy={170 + ((i * 53) % 84)} r={1.8} fill={G2} opacity={0.9} />
      ))}
      {/* vân kiên: yếm vai bốn cánh viền kim tuyến */}
      <path d="M54 138 Q56 172 78 176 Q88 194 100 184 Q112 194 122 176 Q144 172 146 138 Q100 126 54 138Z" fill={look.shirt} stroke={G} strokeWidth={4} strokeLinejoin="round" />
      <path d="M64 146 Q74 166 86 168 M136 146 Q126 166 114 168 M92 172 Q100 180 108 172" stroke={G} strokeWidth={2} fill="none" />
      {[70, 84, 100, 116, 130].map((x, i) => <circle key={x} cx={x} cy={i === 2 ? 180 : 162 + Math.abs(2 - i) * 4} r={2.5} fill={G2} />)}
      {/* cổ giao lĩnh viền kim tuyến */}
      <path d="M84 130 L100 156 L116 130" fill="none" stroke={G} strokeWidth={5} strokeLinejoin="round" />
      {/* đai lưng thêu + hai dải tua rủ */}
      <rect x={54} y={208} width={92} height={16} rx={3} fill={look.belt ?? G} stroke={LINE} strokeWidth={2.5} />
      <path d="M58 216 L142 216" stroke={G} strokeWidth={2} strokeDasharray="5 4" />
      {[90, 110].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 224 Q${x - 2 + sway * (i ? -1 : 1)} 262 ${x + (i ? 4 : -4) + sway} 292`} stroke={look.belt ?? G} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d={`M${x + (i ? 4 : -4) + sway} 292 l-6 14 M${x + (i ? 4 : -4) + sway} 292 l0 16 M${x + (i ? 4 : -4) + sway} 292 l6 14`} stroke={G} strokeWidth={2.5} />
        </g>
      ))}
      {/* gấu áo / váy thêu sóng mây */}
      {!kneel && look.robe && (
        <g>
          <path d={`M${50 + (child ? 6 : 0)} ${hemY - 26} Q100 ${hemY - 18} ${150 - (child ? 6 : 0)} ${hemY - 26}`} stroke={G} strokeWidth={4} fill="none" />
          {[64, 84, 104, 124].map((x) => (
            <path key={x} d={`M${x} ${hemY - 12} q5 -7 10 0 q5 7 10 0`} stroke={G} strokeWidth={2} fill="none" />
          ))}
        </g>
      )}
    </g>
  );
};

export const Headwear: React.FC<{ kind?: CharacterLook["headwear"]; color?: string }> = ({ kind, color }) => {
  if (kind === "khanChau")
    // Khăn chầu hầu đồng: khăn vấn đỏ, dải kim tuyến, tua rủ
    return (
      <g>
        <path d="M46 78 Q42 22 100 18 Q158 22 154 78 Q100 56 46 78Z" fill={color ?? "#C0392B"} stroke={LINE} strokeWidth={3} />
        <path d="M50 64 Q100 42 150 64" stroke="#E9B949" strokeWidth={6} fill="none" />
        <path d="M60 46 Q100 28 140 46" stroke="#E9B949" strokeWidth={3} fill="none" strokeDasharray="6 6" />
        <circle cx={100} cy={40} r={9} fill="#E9B949" stroke={LINE} strokeWidth={2} />
        <path d="M150 70 Q166 100 156 130 M146 74 Q158 104 146 132" stroke="#E9B949" strokeWidth={3} fill="none" />
      </g>
    );
  if (kind === "crown")
    return (
      <g>
        <path d="M58 52 L64 14 L82 38 L100 6 L118 38 L136 14 L142 52Z" fill={color ?? "#E9B949"} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        <rect x={56} y={48} width={88} height={14} rx={4} fill={color ?? "#E9B949"} stroke={LINE} strokeWidth={3} />
        <circle cx={100} cy={55} r={5} fill="#C0392B" stroke={LINE} strokeWidth={1.5} />
      </g>
    );
  if (kind === "muQuan")
    // Mũ quan / mũ tướng: chóp đen, hai cánh hai bên
    return (
      <g>
        <rect x={18} y={44} width={40} height={12} rx={5} fill={color ?? "#26222B"} stroke={LINE} strokeWidth={2.5} />
        <rect x={142} y={44} width={40} height={12} rx={5} fill={color ?? "#26222B"} stroke={LINE} strokeWidth={2.5} />
        <path d="M50 72 Q46 24 100 20 Q154 24 150 72 Q100 54 50 72Z" fill={color ?? "#26222B"} stroke={LINE} strokeWidth={3} />
        <rect x={84} y={30} width={32} height={10} rx={3} fill="#E9B949" stroke={LINE} strokeWidth={2} />
      </g>
    );
  if (kind === "khanVanh") {
    // khăn vành dây (giá Cô Bơ): dây khăn quấn nhiều vòng thành vành dày quanh đầu, dải khăn thả sau vai, trâm bạc
    const c = color ?? "#F6F8FA";
    return (
      <g>
        <path d="M152 70 Q176 120 160 196 L146 192 Q158 124 140 78Z" fill={c} stroke={LINE} strokeWidth={2.5} />
        <path d="M38 74 Q22 6 100 0 Q178 6 162 74 Q146 46 100 44 Q54 46 38 74Z" fill={c} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${41 + i * 5} ${60 - i * 1} Q${38 + i * 9} ${14 + i * 9} 100 ${9 + i * 10} Q${162 - i * 9} ${14 + i * 9} ${159 - i * 5} ${60 - i}`} fill="none" stroke="#AFC3D2" strokeWidth={2.4} />)}
        {[60, 80, 120, 140].map((x) => <circle key={x} cx={x} cy={x === 80 || x === 120 ? 22 : 34} r={3} fill="#CFE6F5" stroke={LINE} strokeWidth={1} />)}
        <path d="M88 22 Q100 2 112 22 Q100 36 88 22Z" fill="#DCEBF5" stroke={LINE} strokeWidth={2} />
        <circle cx={100} cy={21} r={4.5} fill="#7FC4E8" stroke={LINE} strokeWidth={1.2} />
      </g>
    );
  }
  if (kind === "muBaoHo" || kind === "muSao") {
    // mũ bảo hộ công trường (muSao: có ngôi sao giấy dán trước trán; tập Ông Hoàng Chín)
    const c = color ?? "#F5BE22";
    return (
      <g>
        <path d="M42 62 Q38 -8 100 -12 Q162 -8 158 62Z" fill={c} stroke={LINE} strokeWidth={3} />
        <path d="M128 -4 Q158 14 157 60 L136 60 Q142 20 116 -10Z" fill="#B97E08" opacity={0.4} />
        <path d="M90 -13 Q100 -19 110 -13 L109 58 L91 58Z" fill={c} stroke="#C98E0E" strokeWidth={2.5} />
        <path d="M30 66 Q100 40 170 66 Q168 76 158 74 Q100 54 42 74 Q32 76 30 66Z" fill={c} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        {kind === "muSao" && <path d="M100 0 L106 17 L124 18 L110 29 L115 46 L100 36 L85 46 L90 29 L76 18 L94 17Z" fill="#F4F6FF" stroke={LINE} strokeWidth={2} strokeLinejoin="round" />}
      </g>
    );
  }
  if (kind === "hoaTien")
    return (
      <g>
        {[62, 82, 100, 118, 138].map((x, i) => (
          <circle key={x} cx={x} cy={44 - (i === 2 ? 10 : i % 2 ? 6 : 0)} r={9} fill={i % 2 ? "#F7B6C2" : "#FBE3A1"} stroke={LINE} strokeWidth={2} />
        ))}
      </g>
    );
  if (kind === "phuDien")
    // Khăn phủ diện (hầu đồng): khăn đỏ trùm kín đầu và mặt, rủ quá cằm, viền tua vàng
    return (
      <g>
        <path d="M40 92 Q34 8 100 4 Q166 8 160 92 L170 178 Q100 196 30 178Z" fill={color ?? "#B8322C"} stroke={LINE} strokeWidth={3} />
        <path d="M56 40 Q100 24 144 40" stroke="#D9473A" strokeWidth={4} fill="none" />
        <path d="M34 174 Q100 192 166 174" stroke="#E9B949" strokeWidth={5} fill="none" />
        {[44, 62, 80, 98, 116, 134, 152].map((x) => <line key={x} x1={x} y1={180 + (x === 98 ? 6 : 3)} x2={x} y2={196} stroke="#E9B949" strokeWidth={3} />)}
      </g>
    );
  if (kind === "muCoi")
    // Mũ cối bộ đội (bộ đội phục viên những năm 70): chỏm tròn, vành rộng, núm thông hơi
    return (
      <g>
        <ellipse cx={100} cy={70} rx={76} ry={14} fill={color ?? "#6B7446"} stroke={LINE} strokeWidth={3} />
        <path d="M44 70 Q42 8 100 6 Q158 8 156 70Z" fill={color ?? "#6B7446"} stroke={LINE} strokeWidth={3} />
        <path d="M56 50 Q100 38 144 50" stroke="#4E5634" strokeWidth={3} fill="none" />
        <circle cx={100} cy={8} r={6} fill="#4E5634" stroke={LINE} strokeWidth={2} />
      </g>
    );
  if (kind === "moQua")
    // khăn mỏ quạ: khăn vuông đen trùm đầu, chóp nhọn ở trán, hai vạt buộc dưới cằm
    return (
      <g>
        <path d="M44 96 Q36 30 100 22 Q164 30 156 96 L150 120 Q140 70 100 62 Q60 70 50 120Z" fill={color ?? "#2A2428"} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        <path d="M84 30 L100 8 L116 30Z" fill={color ?? "#2A2428"} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        <path d="M60 50 Q100 36 140 50" stroke="#4A4448" strokeWidth={2.5} fill="none" />
      </g>
    );
  if (kind === "khanTang")
    return (
      <g>
        <path d="M50 70 Q100 52 150 70 L150 82 Q100 64 50 82Z" fill="#F4F1EA" stroke={LINE} strokeWidth={2.5} />
        <path d="M148 76 Q166 110 158 150" stroke="#F4F1EA" strokeWidth={8} fill="none" />
      </g>
    );
  if (kind === "khanDong")
    return (
      <g>
        <path d="M48 76 Q46 26 100 24 Q154 26 152 76 Q100 58 48 76Z" fill={color?.startsWith("#F") ? color : "#26222B"} stroke={LINE} strokeWidth={3} />
        {/* chỉ nhận màu khăn trắng (giá Ông Hoàng Bơ); tập cũ có ghi hatColor mà vẫn vẽ đen thì giữ đen */}
        {[40, 50, 60].map((y) => (
          <path key={y} d={`M${56 - (60 - y) / 3} ${y + 12} Q100 ${y - 4} ${144 + (60 - y) / 3} ${y + 12}`} fill="none" stroke={color?.startsWith("#F") ? "#A9B4BE" : "#4A4452"} strokeWidth={2} />
        ))}
      </g>
    );
  if (kind === "nonLa")
    return (
      <g>
        <path d="M100 -6 L176 66 Q100 84 24 66Z" fill="#E1C68A" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        <path d="M62 34 Q100 44 138 34 M44 52 Q100 64 156 52" stroke="#C4A766" strokeWidth={2} fill="none" />
      </g>
    );
  if (kind === "khanVan")
    return (
      <path d="M50 74 Q48 30 100 28 Q152 30 150 74 Q130 60 100 60 Q70 60 50 74Z" fill="#5B3A2E" stroke={LINE} strokeWidth={3} />
    );
  return null;
};

/* ---------- Đạo cụ ---------- */

export const Prop: React.FC<{ prop: CharacterLook["prop"] }> = ({ prop }) => {
  const vvF = useCurrentFrame();
  if (prop?.startsWith("tap:")) return <TapTay prop={prop} f={vvF} />;
  if (prop?.startsWith("vv")) return <VvProp kind={prop as VvDo} f={vvF} />;
  const f = vvF; // không gọi hook sau return sớm: đổi đồ cầm giữa hai cảnh làm khung xem của tool lỗi
  if (prop === "coLenh") {
    // Cờ lệnh: cờ vuông vàng viền răng cưa đỏ, cán sơn son đầu vàng (giá Chầu Đệ Tứ, 15/12/2026)
    const w = Math.sin(f / 7) * 6;
    const w2 = Math.sin(f / 7 + 1.2) * 8;
    return (
      <g transform="translate(0 2)">
        <rect x={-4} y={-168} width={8} height={206} rx={3} fill="#9A2018" stroke={LINE} strokeWidth={2} />
        <path d="M0 -190 L8 -172 L0 -164 L-8 -172Z" fill="#F6D060" stroke={LINE} strokeWidth={2} />
        <path d={`M4 -162 Q40 ${-170 + w} 72 ${-160 + w2} L106 ${-150 + w2} L92 ${-132 + w2} L108 ${-114 + w2} L90 ${-98 + w2} L102 ${-80 + w2} L70 ${-78 + w2} Q38 ${-86 + w} 4 -78Z`} fill="#B8281E" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
        <path d={`M4 -154 Q40 ${-162 + w} 80 ${-148 + w2} L82 ${-92 + w2} Q38 ${-94 + w} 4 -86Z`} fill="#F4C430" stroke="#8A5A10" strokeWidth={1.5} />
        <circle cx={42} cy={-121 + w} r={17} fill="#B8281E" />
        <path d={`M42 ${-133 + w} l3.5 8 l8.5 0.8 l-6.4 5.6 l2 8.4 l-7.6 -4.6 l-7.6 4.6 l2 -8.4 l-6.4 -5.6 l8.5 -0.8Z`} fill="#FFE08A" />
      </g>
    );
  }
  if (prop === "boc")
    // bọc chăn bông có em bé (chỉ thấy chóp đầu quấn khăn)
    return (
      <g transform="translate(2 -22) rotate(-8)">
        <path d="M-56 6 Q-58 -26 -18 -28 L44 -20 Q66 -10 60 12 Q50 32 4 30 Q-46 30 -56 6Z" fill="#E8DCC0" stroke={LINE} strokeWidth={3} />
        <path d="M-20 -26 Q-4 2 -14 28 M14 -24 Q26 4 16 30 M-54 2 Q0 18 60 6" stroke="#B8A880" strokeWidth={2.5} fill="none" />
        <circle cx={-38} cy={-4} r={15} fill="#F3CDB4" stroke={LINE} strokeWidth={2.5} />
        <path d="M-54 -6 Q-50 -26 -32 -22 Q-20 -16 -24 4 Q-34 -14 -54 -6Z" fill="#F4E8C8" stroke={LINE} strokeWidth={2.5} />
        <path d="M-46 -2 q3 3 6 0 M-36 -2 q3 3 6 0" stroke={LINE} strokeWidth={1.8} fill="none" />
      </g>
    );
  if (prop === "chongQuat")
    // chồng quạt giấy gấp, chiếc trên cùng xòe
    return (
      <g transform="translate(0 -12)">
        <path d="M0 -22 L-44 -64 Q0 -92 44 -64Z" fill="#F8E4B0" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
        {[-30, -15, 0, 15, 30].map((x) => <line key={x} x1={0} y1={-22} x2={x} y2={-72 + Math.abs(x) * 0.18} stroke="#B86A3A" strokeWidth={2} />)}
        <path d="M-34 -62 Q0 -82 34 -62" stroke="#D8503A" strokeWidth={4} fill="none" />
        {["#D8503A", "#E8B030", "#4A9A7A", "#C86A8A"].map((c, i) => (
          <rect key={c} x={-46 + (i % 2) * 4} y={-22 + i * 9} width={90} height={10} rx={4} fill={c} stroke={LINE} strokeWidth={2} />
        ))}
      </g>
    );
  if (prop === "mamLe")
    // mâm đồng chất vàng mã, quả, tờ sớ (vẽ phía trên đầu, tay giơ đỡ)
    return (
      <g>
        {[[-52, -16], [-18, -16], [16, -16], [50, -16], [-36, -40], [-2, -40], [32, -40], [-18, -64], [16, -64]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M-17 10 L17 10 L13 -10 L-13 -10Z" fill={i % 2 ? "#F4C430" : "#FFDC62"} stroke={LINE} strokeWidth={2.2} strokeLinejoin="round" />
            <path d="M-8 1 H8" stroke="#C8322A" strokeWidth={3} />
          </g>
        ))}
        {/* ngựa giấy đỏ đứng trên đỉnh (cùng kiểu con ngựa ở cận chauTuMamLe, chauTuNgua) */}
        <g transform="translate(-4 -112) scale(0.42)">
          <path d="M-110 90 L-100 0 Q-130 -40 -90 -60 H40 L76 -150 Q130 -176 160 -118 L190 -84 L160 -62 L122 -78 L100 10 L104 90 H74 L66 20 H-62 L-76 90Z" fill="#E0382A" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
          <path d="M76 -150 Q40 -120 34 -60 M-96 -50 Q-160 -30 -150 50" stroke="#FFD850" strokeWidth={15} fill="none" strokeLinecap="round" />
          <path d="M-40 -66 H24 V-16 H-40Z" fill="#FFD850" stroke={LINE} strokeWidth={5} /><circle cx={130} cy={-118} r={9} fill={LINE} />
        </g>
        <path d="M-92 -6 H92 L70 12 H-70Z" fill="#D89A28" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        <ellipse cx={0} cy={-6} rx={92} ry={9} fill="#F4C850" stroke={LINE} strokeWidth={2.5} />
      </g>
    );
  if (prop === "goi")
    return (
      <g transform="translate(0 2)">
        <path d="M-32 -22 L30 -26 L36 18 L-28 22Z" fill="#5E8A4A" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M0 -24 L4 20 M-30 0 L34 -4 M0 -24 q-12 -16 -18 -6 q4 8 18 6 q12 -16 18 -6 q-4 8 -18 6" stroke="#E8D8A0" strokeWidth={3} fill="none" />
      </g>
    );
  if (prop === "tui")
    return (
      <g transform="translate(0 4)">
        <path d="M-16 4 Q0 -26 16 4" stroke="#6A4A3A" strokeWidth={5} fill="none" />
        <path d="M-40 2 L40 2 L48 66 Q0 78 -48 66Z" fill="#9A6A5A" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M-42 24 L42 24" stroke="#6A4A3A" strokeWidth={3} />
      </g>
    );
  if (prop === "cheoMe" || prop === "cheoDung" || prop === "quatGiay" || prop === "phongBi") return <DoHoangBo kind={prop} line={LINE} />; // HoangBoCheo.tsx
  if (prop === "fan")
    return (
      <g transform="translate(0 8)">
        <path d="M0 0 L-26 -30 Q0 -44 26 -30Z" fill="#F2A7B8" stroke={LINE} strokeWidth={2.5} />
      </g>
    );
  if (prop === "cheo")
    // mái chèo sơn trắng (một tay một chiếc; tay trái vẽ thêm trong Character1)
    return (
      <g transform="translate(0 -6)">
        <rect x={-4} y={-104} width={8} height={176} rx={4} fill="#EEF3F6" stroke={LINE} strokeWidth={2.2} />
        <rect x={-9} y={-110} width={18} height={9} rx={4} fill="#A9C3D4" stroke={LINE} strokeWidth={2} />
        <path d="M-4 66 Q-16 84 -14 126 Q0 144 14 126 Q16 84 4 66Z" fill="#F8FBFC" stroke={LINE} strokeWidth={2.4} />
        <path d="M0 74 L0 130 M-10 94 Q0 100 10 94" stroke="#A9C3D4" strokeWidth={2} fill="none" />
        <path d="M-4 -40 h8 M-4 -30 h8 M-4 40 h8" stroke="#8FB4CC" strokeWidth={3} />
      </g>
    );
  if (prop === "trung")
    // quả trứng luộc trong mẩu giấy xi măng (tập Ông Hoàng Chín)
    return (
      <g transform="translate(0 -2)">
        <path d="M-25 8 L-20 -12 L0 -4 L19 -14 L26 6 L10 18 L-12 18Z" fill="#B79A6C" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M0 -32 C11 -32 15 -16 15 -8 C15 2 8 6 0 6 C-8 6 -15 2 -15 -8 C-15 -16 -11 -32 0 -32Z" fill="#F3DCC0" stroke={LINE} strokeWidth={2.5} />
      </g>
    );
  if (prop === "incense")
    return (
      <g transform="translate(0 -4)">
        {[-6, 0, 6].map((x) => (
          <line key={x} x1={x * 0.4} y1={8} x2={x} y2={-60} stroke="#B8322C" strokeWidth={3} />
        ))}
        {[-6, 0, 6].map((x) => (
          <circle key={`e${x}`} cx={x} cy={-61} r={2.5} fill="#F6B53C" />
        ))}
      </g>
    );
  if (prop === "sword")
    return (
      <g transform="translate(0 4) rotate(160)">
        <rect x={-3} y={0} width={6} height={18} fill="#6E4A31" stroke={LINE} strokeWidth={2} />
        <rect x={-12} y={16} width={24} height={6} rx={2} fill="#E9B949" stroke={LINE} strokeWidth={2} />
        <path d="M-5 22 L5 22 L4 92 L0 102 L-4 92Z" fill="#D5DCE3" stroke={LINE} strokeWidth={2} />
      </g>
    );
  // đồ chè (tập Cô Tám, DoChe.tsx)
  if (prop === "chenXanh") return <ChenChe y={4} />;
  if (prop === "chenVang") return <ChenChe y={4} c={CHE_THAT} />;
  if (prop === "cocNap") return <CocNap y={24} s={0.6} />;
  if (prop === "amDoc") return <AmChe x={-8} y={-18} s={0.9} r={-118} />; // ấm dốc ngược
  if (prop === "cocTrong") return <CocTrong y={-3} />;
  if (prop === "khayChe") return <KhayChe y={2} />;
  if (prop === "phone")
    // điện thoại thông minh, màn hình sáng xanh (thêm 14/12/2026, tập "Thầy trên mạng bảo tôi có căn")
    return (
      <g transform="translate(0 -6)">
        <circle cx={0} cy={-14} r={34} fill="#9AD0FF" opacity={0.22} />
        <rect x={-11} y={-34} width={22} height={40} rx={4} fill="#1A1C22" stroke={LINE} strokeWidth={2} />
        <rect x={-8} y={-30} width={16} height={31} rx={2} fill="#BFE4FF" />
      </g>
    );
  if (prop === "non") return <NonTay />;
  if (prop === "choiDot" || prop === "choiDung" || prop === "choiLat" || prop === "choiLatDua") return <ChoiCam yen={prop === "choiDung" || prop === "choiLat"} lat={prop.startsWith("choiLat")} />; // ChoiDot.tsx: choiDot = đưa nhịp quét, choiDung = cầm yên, choiLat = chổi đã buộc lạt
  if (prop === "giay") return <GiayDau />;
  if (prop === "longDao") return <LongDaoNho />;
  if (prop === "lamp")
    return (
      <g transform="translate(0 2)">
        <circle cx={0} cy={-6} r={26} fill="#FFC979" opacity={0.25} />
        <path d="M-14 18 L14 18 L10 0 L-10 0Z" fill="#B88A3E" stroke={LINE} strokeWidth={2} />
        <path d="M-10 0 Q-14 -22 0 -28 Q14 -22 10 0Z" fill="#F6E7C8" stroke={LINE} strokeWidth={2} />
        <path d="M0 -20 Q5 -10 0 -6 Q-5 -10 0 -20Z" fill="#F6B53C" />
      </g>
    );
  if (prop === "dan")
    // Đàn nguyệt của cung văn
    return (
      <g transform="translate(-10 4) rotate(-35)">
        <rect x={-4} y={-70} width={8} height={70} fill="#8A5A36" stroke={LINE} strokeWidth={2} />
        <circle cx={0} cy={20} r={24} fill="#C98B4E" stroke={LINE} strokeWidth={2.5} />
        <circle cx={0} cy={20} r={6} fill="#5A3B27" />
      </g>
    );
  if (prop === "scroll")
    return (
      <g transform="translate(0 6)">
        <rect x={-22} y={-4} width={44} height={30} fill="#F4EAD2" stroke={LINE} strokeWidth={2} />
        <rect x={-26} y={-8} width={52} height={6} rx={3} fill="#8A5A36" stroke={LINE} strokeWidth={2} />
        <rect x={-26} y={24} width={52} height={6} rx={3} fill="#8A5A36" stroke={LINE} strokeWidth={2} />
        <path d="M-12 6 h10 M-12 14 h16 M4 6 h8" stroke="#2B2233" strokeWidth={2} />
      </g>
    );
  if (prop === "beads")
    return (
      <g transform="translate(0 6)">
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return <circle key={i} cx={Math.cos(a) * 12} cy={10 + Math.sin(a) * 16} r={3.5} fill="#7A4E36" stroke={LINE} strokeWidth={1} />;
        })}
      </g>
    );
  if (prop === "ganh")
    // Đòn gánh tre trên vai, hai thùng dầu hỏa sắt tây treo quang
    return (
      <g transform="translate(-40 -96)">
        <path d="M-70 0 Q0 -10 70 0" stroke="#B89A5A" strokeWidth={8} fill="none" strokeLinecap="round" />
        {[-62, 62].map((x) => (
          <g key={x}>
            <path d={`M${x} 0 L${x - 14} 60 M${x} 0 L${x + 14} 60`} stroke="#6A5A3A" strokeWidth={2.5} />
            <rect x={x - 20} y={60} width={40} height={52} rx={4} fill="#8A8E90" stroke={LINE} strokeWidth={2.5} />
            <rect x={x - 20} y={70} width={40} height={6} fill="#6A6E70" />
            <ellipse cx={x} cy={60} rx={20} ry={5} fill="#5A5E60" stroke={LINE} strokeWidth={2} />
          </g>
        ))}
      </g>
    );
  if (prop === "ken")
    // Kèn bầu (phường bát âm)
    return (
      <g transform="translate(0 -6) rotate(-60)">
        <rect x={-3} y={-60} width={6} height={50} fill="#7A4E2E" stroke={LINE} strokeWidth={2} />
        <path d="M-4 -10 L4 -10 L16 22 L-16 22Z" fill="#C9A045" stroke={LINE} strokeWidth={2} />
        <circle cx={0} cy={-62} r={4} fill="#C9A045" stroke={LINE} strokeWidth={1.5} />
      </g>
    );
  if (prop === "trong")
    // Trống đeo hông, dùi
    return (
      <g transform="translate(0 14)">
        <ellipse cx={0} cy={0} rx={30} ry={10} fill="#E6D2A8" stroke={LINE} strokeWidth={2.5} />
        <path d="M-30 0 L-30 30 Q0 42 30 30 L30 0" fill="#A8382C" stroke={LINE} strokeWidth={2.5} />
        <line x1={10} y1={-4} x2={36} y2={-34} stroke="#6A4A2E" strokeWidth={4} />
      </g>
    );
  if (prop === "can")
    // Cần câu ếch tre và giỏ ếch
    return (
      <g transform="translate(0 4)">
        <path d="M0 0 Q30 -90 90 -150" stroke="#9A8450" strokeWidth={4} fill="none" />
        <path d="M90 -150 Q100 -90 96 -40" stroke="#D8D0B8" strokeWidth={1.5} fill="none" />
        <path d="M-30 30 Q-30 10 -14 6 L14 6 Q30 10 30 30 Q0 50 -30 30Z" fill="#B08A4E" stroke={LINE} strokeWidth={2.5} />
        <path d="M-24 20 h48 M-26 28 h52" stroke="#8A6A3A" strokeWidth={2} />
      </g>
    );
  if (prop === "basket")
    return (
      <g transform="translate(0 10)">
        <path d="M-24 0 L24 0 L18 26 L-18 26Z" fill="#C99A5B" stroke={LINE} strokeWidth={2.5} />
        <path d="M-18 0 Q0 -26 18 0" fill="none" stroke={LINE} strokeWidth={2.5} />
      </g>
    );
  return null;
};

/** Vật ôm, đặt trước người (trường om). Tọa độ theo khung nhân vật 200x400. */
const OmTruoc: React.FC<{ om: NonNullable<CharacterLook["om"]>; chu?: string }> = ({ om, chu }) => {
  if (om === "be")
    return (
      <g transform="translate(100 196) rotate(-14)">
        <path d="M-50 4 Q-46 -26 0 -24 Q52 -22 56 6 Q50 34 0 32 Q-46 32 -50 4Z" fill="#F0D8C0" stroke={LINE} strokeWidth={3} />
        <path d="M-12 -22 Q-2 6 -14 32 M18 -22 Q28 6 18 30" stroke="#D0A888" strokeWidth={3} fill="none" />
        <circle cx={-40} cy={-4} r={19} fill="#F6DCC8" stroke={LINE} strokeWidth={2.5} />
        <path d="M-58 -10 Q-52 -28 -34 -23 Q-24 -18 -22 -8 Q-40 -20 -58 -10Z" fill="#2A2028" />
        <path d="M-50 -2 q4 4 7 0 M-38 -3 q4 4 7 0" stroke={LINE} strokeWidth={2} fill="none" />
      </g>
    );
  if (om === "bia")
    return (
      <g transform="translate(100 206)">
        <path d="M-46 60 L-46 -34 Q0 -76 46 -34 L46 60Z" fill="#B8BCB8" stroke={LINE} strokeWidth={3} />
        <path d="M-36 52 L-36 -28 Q0 -60 36 -28 L36 52Z" fill="none" stroke="#7E8680" strokeWidth={2} />
        {(chu ?? "ĐOÀN").split("|").map((t, i) => <text key={i} x={-9} y={-18 + i * 24} textAnchor="middle" fontSize={i === 0 ? 19 : 15} fontWeight={800} fill="#8A1E1A" fontFamily="'Be Vietnam Pro', serif">{t}</text>)}
      </g>
    );
  if (om === "tieu")
    return (
      <g transform="translate(100 214)">
        <path d="M-54 -22 L54 -22 L46 40 L-46 40Z" fill="#8A4A30" stroke={LINE} strokeWidth={3} />
        <path d="M-64 -30 Q0 -56 64 -30 L60 14 Q44 2 30 18 Q14 4 0 20 Q-16 4 -30 18 Q-46 2 -60 14Z" fill="#C0281E" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        <path d="M-46 -32 Q0 -46 46 -32" stroke="#E86A50" strokeWidth={4} fill="none" />
      </g>
    );
  if (om === "anhCuu") return <AnhOmCuu />;
  if (om === "anh")
    return (
      <g transform="translate(100 206)">
        <rect x={-38} y={-46} width={76} height={94} rx={3} fill="#3A2418" stroke={LINE} strokeWidth={3} />
        <rect x={-29} y={-37} width={58} height={76} fill="#D8D4C8" />
        <path d="M-25 39 Q-22 10 0 8 Q22 10 25 39Z" fill="#5A6470" />
        <circle cx={0} cy={-8} r={17} fill="#C8B8A4" />
        <path d="M-18 -8 Q-20 -28 0 -28 Q20 -28 18 -8 Q10 -18 0 -17 Q-10 -18 -18 -8Z" fill="#2A2428" />
      </g>
    );
  if (om === "denCa")
    return (
      <g transform="translate(100 214)">
        <circle r={74} fill="#FFC060" opacity={0.28} />
        <path d="M-54 8 Q-30 -28 12 -26 Q46 -22 52 8 Q46 38 12 42 Q-30 44 -54 8Z" fill="#E8604A" stroke={LINE} strokeWidth={3} />
        <path d="M-50 8 L-84 -18 Q-72 8 -84 36Z" fill="#F0A040" stroke={LINE} strokeWidth={3} /><path d="M0 -26 Q10 -46 28 -42 L24 -22Z" fill="#F0A040" stroke={LINE} strokeWidth={2.5} />
        {[-30, -12, 6].map((x) => <path key={x} d={`M${x} -12 Q${x + 13} 8 ${x} 28`} stroke="#FFD890" strokeWidth={3} fill="none" />)}
        <circle cx={32} cy={2} r={7} fill="#FFF" stroke={LINE} strokeWidth={2} /><circle cx={33} cy={3} r={3} fill={LINE} />
      </g>
    );
  // cheoGac: đôi mái chèo gác ngang gối
  return (
    <g>
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(100 ${236 + k * 16}) rotate(${k ? 93 : 86}) ${k ? "scale(1 -1)" : ""}`}>
          <rect x={-4} y={-118} width={8} height={196} rx={4} fill="#EEF3F6" stroke={LINE} strokeWidth={2.2} />
          <path d="M-4 70 Q-15 86 -13 124 Q0 140 13 124 Q15 86 4 70Z" fill="#F8FBFC" stroke={LINE} strokeWidth={2.4} />
          <path d="M0 78 L0 126" stroke="#A9C3D4" strokeWidth={2} />
        </g>
      ))}
    </g>
  );
};

/** Cái vồ gỗ (tay phải khi chạm). */
export const Mallet = () => (
  <g transform="translate(0 6)">
    <rect x={-3} y={-4} width={6} height={30} fill="#A07448" stroke={LINE} strokeWidth={2} />
    <rect x={-16} y={22} width={32} height={20} rx={4} fill="#8A5A36" stroke={LINE} strokeWidth={2.5} />
  </g>
);

/** Cái đục (tay trái khi chạm / khi cầm). */
export const Chisel = () => (
  <g transform="translate(0 4) rotate(20)">
    <rect x={-5} y={0} width={10} height={22} rx={3} fill="#A07448" stroke={LINE} strokeWidth={2} />
    <path d="M-3 22 L3 22 L3 44 L0 50 L-3 44Z" fill="#B9C2CC" stroke={LINE} strokeWidth={2} />
  </g>
);

/* ---------- Nhân vật ---------- */

/**
 * Nhân vật "rối giấy": mọi nhân vật dùng chung một khung người,
 * chỉ đổi tóc / khăn / màu áo / biểu cảm / tư thế / đạo cụ.
 */
export const Character: React.FC<{
  look: CharacterLook;
  expression: Expression;
  pose: Pose;
  seed?: number;
  flip?: boolean;
  talk?: boolean;
  /** nhìn từ sau lưng: không thấy mặt, tóc phủ kín đầu (tóc dài xõa xuống lưng) */
  back?: boolean;
}> = (props) => (props.look.style === "v2" ? <Character2 {...props} /> : props.look.style === "k1moi" ? <CharacterK1 {...props} /> : props.look.style === "kd" ? <CharacterKD {...props} /> : <Character1 {...props} />);

const Character1: React.FC<{
  look: CharacterLook;
  expression: Expression;
  pose: Pose;
  seed?: number;
  flip?: boolean;
  talk?: boolean;
  back?: boolean;
}> = ({ look, expression, pose, seed = 0, flip, talk, back }) => {
  const frame = useCurrentFrame() + seed * 17;

  const bob =
    pose === "cheer" ? -Math.abs(Math.sin(frame / 6)) * 10 : pose === "dance" ? Math.sin(frame / 12) * 6 : pose === "flail" ? Math.sin(frame / 4) * 9 : Math.sin(frame / 9) * 2.2;
  const cycle = frame % 105;
  const blink = cycle < 4 ? interpolate(cycle, [0, 2, 4], [1, 0.12, 1]) : 1;
  const mouthOpen = talk ? Math.max(0, Math.sin(frame / 2.6)) * (0.6 + 0.4 * Math.sin(frame / 7)) : 0;

  // Góc tay (độ). Tay phải: âm = giơ ra ngoài. Tay trái: dương = giơ ra ngoài.
  const sway = Math.sin(frame / 16) * 3;
  const carveHit = (frame % 18) / 18; // nhịp gõ vồ
  const carveAngle = carveHit < 0.7 ? interpolate(carveHit, [0, 0.7], [-40, -110]) : interpolate(carveHit, [0.7, 1], [-110, -40]);
  const doiMam = look.prop === "mamLe" && pose === "kneel"; // đội mâm lễ qua đầu
  const right = doiMam ? -158 :
    {
      idle: 8 + sway,
      point: -62 + Math.sin(frame / 14) * 4,
      wave: -125 + Math.sin(frame / 4) * 18,
      hold: 28 + sway,
      carve: carveAngle,
      kneel: 24 + sway,
      bow: 30,
      cheer: look.chen != null ? -158 + sway * 0.5 : -150 + Math.sin(frame / 6) * 10,
      comb: -158 + Math.sin(frame / 7) * 14,
      flail: -135 + Math.sin(frame / 3) * 38,
      hug: 52 + sway,
      scared: 142 + Math.sin(frame / 3) * 3,
      sit: 14 + sway,
      dance: -110 + Math.sin(frame / 12) * 45,
      spread: -92 + sway,
      ngoiOm: 30 + sway * 0.4,
      bitTai: 0, vanVe: 0, doiDang: 0, chiRang: 0, omCo: 0, apTuong: 0,
      ngheMay: 0, quyNghe: 0, gaiGay: 0,
      cheo: -46 + Math.sin(frame / 15) * 20,
    }[pose] ?? 8;
  const left = doiMam ? 158 :
    {
      idle: -6 + sway,
      point: -6 + sway,
      wave: -6 + sway,
      hold: -28 + sway,
      carve: -34,
      kneel: -24 - sway,
      bow: -30,
      cheer: look.chen != null ? 158 - sway * 0.5 : 150 - Math.sin(frame / 6) * 10,
      comb: -22 + sway,
      flail: 135 - Math.sin(frame / 3 + 1.3) * 38,
      hug: -52 - sway,
      scared: -142 - Math.sin(frame / 3) * 3,
      sit: -14 - sway,
      dance: 70 + Math.sin(frame / 12 + 1.2) * 35,
      spread: 92 - sway,
      ngoiOm: -30 + sway * 0.4,
      bitTai: 0, vanVe: 0, doiDang: 0, chiRang: 0, omCo: 0, apTuong: 0, ngheMay: -6 + sway, quyNghe: -20 - sway, gaiGay: -6 + sway,
      cheo: 46 + Math.sin(frame / 15) * 20,
    }[pose] ?? -6;

  const kneel = pose === "kneel" || pose === "sit" || pose === "comb" || pose === "bitTai" || pose === "ngoiOm" || pose === "vanVe" || pose === "doiDang" || pose === "chiRang" || pose === "quyNghe";
  const tayGap = (TAY_GAP as readonly string[]).includes(pose);
  const canh = frame - seed * 17;
  const cong = doBaCu(pose, canh);
  const ngheMay = pose === "ngheMay" || pose === "quyNghe";
  const bow = pose === "bow";
  const child = !!look.child;
  const legH = kneel ? 46 : child ? 80 : 122;
  const bodyShift = kneel ? 76 : child ? 42 : 0;
  const ghost = !!look.ghost;
  // Nét "người bị ám" (09/12/2026): CHỈ người/cảnh có tham mới bỏ má hồng, mắt lòng trắng, quầng thâm, bóng nửa mặt; người thường giữ kiểu cũ
  const kd2 = !!look.tham;
  const skin = ghost ? "#D6E2EA" : look.pale ? "#E2E6E2" : look.skin ?? SKIN;
  const floatY = ghost ? -26 + Math.sin(frame / 14) * 8 : 0;
  const headTilt = (bow ? 14 : expression === "cry" ? 6 : 0) + cong * 17;

  const rightProp =
    pose === "carve" ? <Mallet /> : pose !== "idle" && pose !== "kneel" && pose !== "bitTai" && look.prop && look.prop !== "chisel" ? <g transform={look.prop === "cheo" && pose === "cheo" ? `rotate(${Math.sin(frame / 15) * 9})` : undefined}><Prop prop={look.prop} /></g> : null;
  const leftProp = look.prop === "cheo" && (pose === "cheo" || pose === "hold") ? <g transform={pose === "cheo" ? `rotate(${Math.sin(frame / 15) * 9})` : undefined}><Prop prop="cheo" /></g> : pose === "carve" || (pose === "hold" && look.prop === "chisel") ? <Chisel /> : pose !== "idle" && pose !== "kneel" && pose !== "bitTai" && look.propL ? <Prop prop={look.propL} /> : null;

  const vvTay = pose === "gaiGay" ? "gaiGay" : look.vv === "quatVat" || look.vv === "omMieng" ? look.vv : null;
  const qt = look.quanTranh;
  const aoRong = qt === "aoRong" || qt === "aoRongRach";
  const uot = false; // tay áo nhỏ nước: bỏ theo lời duyệt thay 15/12/2026
  const upright = ["chenXanh", "chenVang", "cocNap", "khayChe", "amDoc", "cocTrong", "giay", "longDao", "phone", "incense", "lamp", "fan", "scroll", "beads", "basket", "ganh", "trong", "can", "cheo", "coLenh", "boc", "chongQuat", "goi", "tui", "cheoDung", "quatGiay", "phongBi", "trung", "non", "choiDot", "choiDung", "choiLat", "choiLatDua"].includes(look.prop ?? "") && pose !== "carve" || !!look.prop?.startsWith("vv") || !!look.prop?.startsWith("tap:");
  const arm = (side: "l" | "r", angle: number, child: React.ReactNode) => {
    const x = side === "l" ? 50 : 130;
    const pivotX = side === "l" ? 62 : 138;
    return (
      <g transform={`rotate(${angle} ${pivotX} 146)`}>
        {aoRong ? <TayAoRong x={x} uot={uot} frame={frame} /> : qt === "aoMua" ? <TayAoMua x={x} skin={skin} quan={look.nhap === "quan"} /> : <rect x={x} y={140} width={20} height={100} rx={9} fill={look.shirt} stroke={LINE} strokeWidth={3} />}
        {look.trim && <rect x={x} y={222} width={20} height={8} fill={look.trim} stroke={LINE} strokeWidth={2} />}
        {look.hoangDoi && <GhetTay x={x} />}
        {look.hauDong && (
          <g>
            <path d={`M${x - 6} 214 L${x + 26} 214 L${x + 30} 238 L${x - 10} 238Z`} fill={look.shirt} stroke={LINE} strokeWidth={2.5} />
            <path d={`M${x - 8} 230 L${x + 28} 230`} stroke={look.thread ?? "#E9B949"} strokeWidth={5} />
            <path d={`M${x - 2} 222 q6 -5 12 0 q6 5 12 0`} stroke={look.thread ?? "#E9B949"} strokeWidth={2} fill="none" />
          </g>
        )}
        <circle cx={x + 10} cy={244} r={10} fill={look.tay ?? skin} stroke={LINE} strokeWidth={2.5} />
        {look.phu === "bot" && <g transform={`translate(${x + 10} 246) rotate(${-angle})`}><BotTay f={frame} /></g>}
        {look.hoangDoi === "heo" && <g transform={`translate(${x + 10} 248)`}><HeoNho /></g>}
        {side === "r" && look.mamCo && <g transform={`translate(${x + 10} 248) rotate(${-angle})`}><MamCoTay k={look.mamCo} frame={frame} /></g>}
        {side === "r" && look.hoangDoi?.startsWith("xoi") && <g transform={`translate(${x + 10} 250) rotate(${-angle})`}><XoiNho nong={look.hoangDoi === "xoiGio"} /></g>}
        {child && (
          // Đạo cụ cầm dựng đứng (hương, đèn, quạt…) xoay ngược lại để luôn thẳng; vồ, đục, kiếm, đàn xoay theo tay
          <g transform={`translate(${x + 10} 250) rotate(${upright ? -angle : 0})`}>{child}</g>
        )}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 200 400" width="100%" height="100%" style={{ overflow: "visible" }}>
      {ghost && (
        <defs>
          <linearGradient id={`ghostFade${seed}`} gradientUnits="userSpaceOnUse" x1="0" y1="230" x2="0" y2="360">
            <stop offset="0%" stopColor="#fff" stopOpacity={1} />
            <stop offset="100%" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
          <mask id={`ghostMask${seed}`}>
            <rect x={-100} y={-100} width={400} height={600} fill={`url(#ghostFade${seed})`} />
          </mask>
        </defs>
      )}
      <g
        transform={`${flip ? "translate(200 0) scale(-1 1) " : ""}${look.build ? `translate(100 0) scale(${look.build === "thin" ? 0.84 : 1.17} 1) translate(-100 0)` : ""}`.trim() || undefined}
        opacity={ghost ? 0.62 : 1}
        mask={ghost ? `url(#ghostMask${seed})` : undefined}
      >
        {!ghost && <ellipse cx={100} cy={384} rx={kneel ? 62 : 46} ry={8} fill="rgba(0,0,0,0.18)" />}
        <g transform={`translate(0 ${bob + bodyShift + floatY})${look.hunch && !kneel ? " rotate(6 100 380)" : ""}`}>
          {qt === "aoMua" && <AoMuaSau frame={frame} bay={look.nhap === "quan"} kneel={kneel} />}
          {/* Chân */}
          {kneel ? (
            <g>
              {/* đế giày lộ ra phía sau khi quỳ */}
              <ellipse cx={46} cy={300} rx={18} ry={9} fill={look.feet === "bare" ? look.skin ?? "#F2D3B8" : "#5B3A29"} stroke={LINE} strokeWidth={2.5} />
              <ellipse cx={154} cy={300} rx={18} ry={9} fill={look.feet === "bare" ? look.skin ?? "#F2D3B8" : "#5B3A29"} stroke={LINE} strokeWidth={2.5} />
              <path d="M54 246 Q100 238 146 246 L158 296 Q100 314 42 296Z" fill={look.pants} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
              <path d="M100 252 L100 300" stroke={LINE} strokeWidth={2.5} />
            </g>
          ) : look.robe ? (
            <g>
              <rect x={70} y={242 + legH - 10} width={28} height={12} rx={6} fill={look.feet === "bare" ? look.skin ?? "#F2D3B8" : "#5B3A29"} stroke={LINE} strokeWidth={2.5} />
              <rect x={102} y={242 + legH - 10} width={28} height={12} rx={6} fill={look.feet === "bare" ? look.skin ?? "#F2D3B8" : "#5B3A29"} stroke={LINE} strokeWidth={2.5} />
            </g>
          ) : (
            <g>
              <rect x={72} y={248} width={24} height={legH} rx={4} fill={look.pants} stroke={LINE} strokeWidth={3} />
              {look.chanCao ? <ChanCao pants={look.pants} f={frame} /> : <rect x={104} y={248} width={24} height={legH} rx={4} fill={look.pants} stroke={LINE} strokeWidth={3} />}
              <rect x={66} y={242 + legH} width={32} height={12} rx={6} fill={look.feet === "bare" ? look.skin ?? "#F2D3B8" : "#5B3A29"} stroke={LINE} strokeWidth={2.5} />
              {!look.chanCao && <rect x={102} y={242 + legH} width={32} height={12} rx={6} fill={look.feet === "bare" ? look.skin ?? "#F2D3B8" : "#5B3A29"} stroke={LINE} strokeWidth={2.5} />}
            </g>
          )}

          {look.mamCo && <MamCoSau k={look.mamCo} />}
          {look.phu === "gui" && !back && <Gui />}
          {look.hair === "long" && <Hair look={look} />}
          {look.chauLuc && !back && <GuiSau />}
          {vvTay === "gaiGay" && <VvTay kieu="gaiGay" lop="sau" f={frame} ao={look.shirt} skin={skin} />}
          {pose !== "bitTai" && !tayGap && !look.boBot && vvTay !== "omMieng" && arm("l", left, look.chauLuc === "moi" ? <BoMoi /> : leftProp)}

          {/* Váy / áo dài phủ chân */}
          {look.robe && (
            <g>
              <path
                d={kneel ? "M52 240 L148 240 L162 300 Q100 314 38 300Z" : `M54 240 L146 240 L${160 + (child ? -6 : 0)} ${240 + legH} Q100 ${248 + legH} ${40 + (child ? 6 : 0)} ${240 + legH}Z`}
                fill={look.robe}
                stroke={LINE}
                strokeWidth={3}
                strokeLinejoin="round"
              />
              {look.trim && !kneel && (
                <path d={`M${44 + (child ? 6 : 0)} ${228 + legH} L${156 + (child ? -6 : 0)} ${228 + legH} L${160 + (child ? -6 : 0)} ${240 + legH} Q100 ${248 + legH} ${40 + (child ? 6 : 0)} ${240 + legH}Z`} fill={look.trim} stroke={LINE} strokeWidth={2} />
              )}
            </g>
          )}
          {/* Thân áo */}
          <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
          {/* bóng đổ nhẹ bên phải thân áo cho có khối */}
          <path d="M122 132 Q136 134 142 136 L148 262 L126 262Z" fill="#000" opacity={0.08} />
          {look.apron && <path d="M70 168 L130 168 L136 258 L64 258Z" fill={look.apron} stroke={LINE} strokeWidth={2.5} />}
          {look.trim && !look.robe && <path d="M52 250 L148 250 L148 262 L52 262Z" fill={look.trim} stroke={LINE} strokeWidth={2} />}
          {look.sash && (
            <g>
              <path d="M58 142 Q100 176 142 142" stroke={look.sash} strokeWidth={10} fill="none" strokeLinecap="round" />
              <path
                d={`M58 146 Q${34 + Math.sin(frame / 10) * 8} 210 ${40 + Math.sin(frame / 12) * 14} 290`}
                stroke={look.sash}
                strokeWidth={8}
                fill="none"
                strokeLinecap="round"
              />
              <path
                d={`M142 146 Q${166 - Math.sin(frame / 11) * 8} 210 ${160 - Math.sin(frame / 13) * 14} 290`}
                stroke={look.sash}
                strokeWidth={8}
                fill="none"
                strokeLinecap="round"
              />
            </g>
          )}
          <path d="M86 131 L100 152 L114 131" fill="none" stroke={LINE} strokeWidth={2.5} />
          {look.belt && (
            <g>
              <rect x={54} y={212} width={92} height={12} fill={look.belt} stroke={LINE} strokeWidth={2.5} />
              <path d="M112 224 L106 256 L118 252 L122 224Z" fill={look.belt} stroke={LINE} strokeWidth={2} />
            </g>
          )}
          {look.vv && <VvAo kieu={look.vv} back={back} />}
          {look.tap && <TapLop tap={look.tap} lop="than" f={frame} back={back} />}
          {aoRong && <AoRong kneel={kneel} frame={frame} rach={qt === "aoRongRach"} uot={uot} id={`ar${seed}${flip ? "f" : ""}${uot ? "u" : ""}${kneel ? "k" : ""}`} />}
          {qt === "aoMua" && <AoMua kneel={kneel} legH={legH} skin={skin} frame={frame} quan={look.nhap === "quan"} />}
          {qt === "dayChuyen" && !back && <DayChuyen />}
          {look.mamCo && <MamCoThan k={look.mamCo} kneel={kneel} />}
          {look.hoangDoi && <AoTranThu kneel={kneel} legH={legH} frame={frame} back={back} />}
          {look.hauDong && <HauDongEmbroidery look={look} legH={legH} kneel={kneel} child={child} frame={frame} />}
          {look.gam && <AoGam kneel={kneel} legH={legH} back={back} />}
          {look.chauLuc && !back && <DaoQuai />}
          {look.chauLuc && back && <GuiSau />}

          {look.phu === "gui" && (back ? <Gui sau /> : <QuaiGui />)}
          {look.phu === "van" && <VanVai />}

          {/* Đầu */}
          <g transform={`translate(0 ${headTilt})${look.ngoeo ? ` rotate(${look.ngoeo + Math.sin(frame / 19) * 2} 100 132)` : ""}`}>
            <rect x={92} y={118} width={16} height={18} fill={skin} stroke={LINE} strokeWidth={2.5} />
            {look.bruise && (
              <g>
                <rect x={92} y={122} width={16} height={10} fill="#6A3A6E" opacity={0.75} />
                {[94, 99, 104].map((x) => <ellipse key={x} cx={x + 2} cy={126} rx={2.4} ry={4} fill="#4A2050" opacity={0.8} />)}
              </g>
            )}
            <circle cx={100} cy={84} r={50} fill={skin} stroke={LINE} strokeWidth={3} />
            <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />
            {back && (
              <g>
                <circle cx={100} cy={84} r={51} fill={look.hairColor} stroke={LINE} strokeWidth={3} />
                {look.hair === "long" && (
                  <path
                    d={`M54 92 Q46 200 ${58 + Math.sin(frame / 20) * 3} 330 L${142 + Math.sin(frame / 22) * 3} 330 Q154 200 146 92Z`}
                    fill={look.hairColor}
                    stroke={LINE}
                    strokeWidth={3}
                  />
                )}
                {(look.hair === "bun" || look.hair === "greyBun") && <circle cx={100} cy={40} r={17} fill={look.hairColor} stroke={LINE} strokeWidth={3} />}
              </g>
            )}
            {!back && !ghost && !look.pale && !kd2 && <circle cx={73} cy={101} r={9} fill="#E9A3A0" opacity={look.skin ? 0.45 : 0.8} />}
            {!back && !ghost && !look.pale && !kd2 && <circle cx={127} cy={101} r={9} fill="#E9A3A0" opacity={look.skin ? 0.45 : 0.8} />}
            {!back && ghost && <path d="M76 96 q9 6 18 0 M106 96 q9 6 18 0" stroke="#9FB2C2" strokeWidth={3} fill="none" />}
            {!back && look.hair !== "long" && <Hair look={look} />}
            {!back && look.hair === "long" && (
              <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={LINE} strokeWidth={3} />
            )}
            <Headwear kind={look.headwear} color={look.hatColor} />
            {look.vv && <VvMu kieu={look.vv} back={back} />}
            {look.tap && <TapLop tap={look.tap} lop="dau" f={frame} back={back} />}
            {look.chauLuc && <KhanCuAu />}
            {look.gam && <KhanGam back={back} lech={look.gam === "lech"} />}
            {look.gam && !back && <MatLe nhap={cong > 0} />}
            {aoRong && <KhanLam />}
            {look.hoangDoi && <KhanMoRiu frame={frame} back={back} />}
            {look.wet && (
              <g>
                {[0, 1, 2, 3].map((k) => {
                  const t = ((frame + k * 13) % 40) / 40;
                  const x = [58, 142, 66, 134][k];
                  const y0 = back || look.hair === "long" ? 220 : 110;
                  return <path key={k} d={`M${x} ${y0 + t * 140} q-4 8 0 11 q4 -3 0 -11Z`} fill="#9FC4DA" stroke={LINE} strokeWidth={1.2} opacity={1 - t} />;
                })}
                <path d="M60 60 Q80 46 98 50" stroke="#8090A0" strokeWidth={3} fill="none" opacity={0.5} />
              </g>
            )}
            {!back && look.glasses && (
              <g stroke={LINE} strokeWidth={2.5} fill="rgba(255,255,255,0.25)">
                <circle cx={85} cy={87} r={11} />
                <circle cx={115} cy={87} r={11} />
                <path d="M96 87 L104 87" />
              </g>
            )}
            {!back && look.gaunt && (
              <g stroke={LINE} strokeWidth={2.2} fill="none" opacity={0.55} strokeLinecap="round">
                <path d="M66 98 Q70 112 78 118" />
                <path d="M134 98 Q130 112 122 118" />
              </g>
            )}
            {!back && look.wrinkles && (
              <g stroke={LINE} strokeWidth={2} fill="none" opacity={0.5} strokeLinecap="round">
                <path d="M78 56 Q100 50 122 56" />
                <path d="M82 64 Q100 59 118 64" />
                <path d="M86 96 Q84 108 90 116" />
                <path d="M114 96 Q116 108 110 116" />
                <path d="M70 84 l-6 -3 M130 84 l6 -3" />
              </g>
            )}
            {!back && look.pale && (
              <g fill="#7A8090" opacity={0.35}>
                <ellipse cx={85} cy={94} rx={12} ry={5} />
                <ellipse cx={115} cy={94} rx={12} ry={5} />
              </g>
            )}
            {!back && look.stubble && (
              <g fill={look.stubble} opacity={0.7}>
                {Array.from({ length: 34 }).map((_, i) => {
                  const a = Math.PI * (0.12 + (i / 33) * 0.76);
                  const rr = 38 + (i % 3) * 5;
                  return <circle key={i} cx={100 + Math.cos(a) * rr * (i % 2 ? 1 : -1) * 0.9} cy={92 + Math.sin(a) * rr * 0.75} r={1.6} />;
                })}
              </g>
            )}
            {!back && !look.nhap && <Brows expression={expression} />}
            {!back && kd2 && <path d="M136 50 A50 50 0 0 1 112 133 Q130 100 128 70 Q126 56 136 50Z" fill="#2A1A24" opacity={0.14} />}
            {!back && kd2 && (
              <g fill="#5A3A48" opacity={0.22}>
                <ellipse cx={85} cy={95} rx={11} ry={4.5} />
                <ellipse cx={115} cy={95} rx={11} ry={4.5} />
              </g>
            )}
            {!back && look.nhap && <MatNhap kind={look.nhap} frame={frame} />}
            {!back && look.ngu && <path d="M77 86 Q85 92 93 86 M107 86 Q115 92 123 86" stroke={LINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
            {!back && !look.nhap && !look.ngu && (kd2 && !bow && expression !== "happy" && expression !== "cry" ? <EyesKD2 expression={expression} blink={blink} /> : <Eyes expression={expression} blink={blink} closed={bow} />)}
            {!back && look.beard && (
              <path d="M78 112 Q100 162 122 112 Q112 122 100 120 Q88 122 78 112Z" fill={look.beard} stroke={LINE} strokeWidth={2.5} />
            )}
            {!back && <Mouth expression={expression} open={mouthOpen} lip={look.pale ? "#6A4A86" : LINE} />}
            {!back && expression === "cry" && <Tears frame={frame} />}
            {look.mamCo && <MamCoDau k={look.mamCo} frame={frame} back={back} open={mouthOpen} />}
            {look.baoHo && <BaoHo back={!!back} />}
            {/* khăn phủ diện trùm kín mặt: vẽ đè lên mắt, miệng */}
            {look.headwear === "phuDien" && <Headwear kind="phuDien" color={look.hatColor} />}
            {expression === "angry" && (
              <path d="M136 50 l8 -8 M140 56 l12 -4 M134 44 l2 -11" stroke="#C0392B" strokeWidth={3} strokeLinecap="round" />
            )}
          </g>

          {look.mamCo && !back && <MamCoTruoc k={look.mamCo} />}
          {look.tap && !back && <TapLop tap={look.tap} lop="truoc" f={frame} />}
          {look.banThan && !back && <BanThanTruoc k={look.banThan} />}
          {look.om && !back && <OmTruoc om={look.om} chu={look.omChu} />}
          {look.beCon && (pose === "hug" || pose === "point") && <BeCon ao={look.beCon} line={LINE} />}
          {look.chen != null && !back && (pose === "hold" || pose === "ngoiOm" || pose === "cheer") && <ChenTay muc={look.chen} gio={pose === "cheer"} />}
          {vvTay && <VvTay kieu={vvTay} lop="truoc" f={frame} ao={look.shirt} skin={skin} />}
          {ngheMay && (
            <g strokeLinejoin="round" strokeLinecap="round" fill="none">
              <path d="M138 148 L176 190 L156 112" stroke={LINE} strokeWidth={25} /><path d="M138 148 L176 190 L156 112" stroke={look.shirt} strokeWidth={19} />
              <rect x={145} y={62} width={17} height={52} rx={5} fill="#1A1C22" stroke={LINE} strokeWidth={2.5} transform="rotate(8 153 88)" />
              <path d="M157 110 L155 92" stroke={LINE} strokeWidth={24} /><path d="M157 110 L155 92" stroke={skin} strokeWidth={18.5} />
              <path d="M147 84 h15 M147 92 h15" stroke={LINE} strokeWidth={1.8} />
            </g>
          )}
          {pose !== "bitTai" && !tayGap && !ngheMay && !vvTay && arm("r", look.hoangDoi === "xoiGio" ? -138 + sway : right, look.chauLuc === "moi" ? <BoMoi i={1} /> : qt === "choi" ? <ChoiTre /> : rightProp ?? (look.beCon && pose === "point" ? <NamTien line={LINE} /> : null))}
          {pose === "bitTai" && [-1, 1].map((k) => {
            const r = Math.sin(frame / 2.5) * 1.6; // tay run
            const d = `M${100 + k * 38} 148 L${100 + k * 78} ${168 + r} L${100 + k * 56} ${96 + r}`;
            return (
              <g key={k} strokeLinejoin="round" strokeLinecap="round" fill="none">
                <path d={d} stroke={LINE} strokeWidth={25} /><path d={d} stroke={look.shirt} strokeWidth={19} />
                <path d={`M${100 + k * 58} ${104 + r} L${100 + k * 51} ${82 + r}`} stroke={LINE} strokeWidth={25} /><path d={`M${100 + k * 58} ${104 + r} L${100 + k * 51} ${82 + r}`} stroke={skin} strokeWidth={19} />
                <path d={`M${100 + k * 46} ${74 + r} v12 M${100 + k * 52} ${72 + r} v12`} stroke={LINE} strokeWidth={1.8} />
              </g>
            );
          })}
          {tayGap && <TayGap pose={pose} shirt={look.shirt} skin={look.tay ?? skin} trim={look.trim} frame={canh} phone={look.prop === "phone"} />}
          {look.boBot && !back && <BoBot />}
          {doiMam && <g transform="translate(100 34)"><Prop prop="mamLe" /></g>}
        </g>
      </g>
    </svg>
  );
};
