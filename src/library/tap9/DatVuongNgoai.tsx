import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanDo, BienDatNen, BienLo, Chu, DenTuyp, DienThoai, Doi, Gach, HopDong, LuoiB40, ManSo, MayTinhBan, Nen, Oi, Quang, QuatTran, r01, SoDo, TEN, Troi, TuHoSo, TuiTien, useHas, XeMay, XeTai } from "./DatVuongChung";
import { GheNhua } from "./OngTheChung";
import { KH, L, len, Roi, useNoi, vach } from "./DatVuongNguoi";

/* NGOÀI: ĐỒI PHÂN LÔ Lương Sơn (dựng: đồi cỏ tranh nhìn xuống hồ, đất đỏ ủi đường, cọc bê tông, lưới B40, biển "LÔ 7", pa nô "ĐẤT NỀN VIEW HỒ", núi đá vôi xa)
 * · ỦY BAN XÃ (nhà hai tầng vàng, phòng địa chính: tủ hồ sơ, bản đồ treo, máy tính) · PHÒNG TIẾP DÂN công an · QUẦY NGÂN HÀNG (tự vẽ, không logo) · ĐƯỜNG QUÊ sáng sớm. */
/** đồi có lô 7 ở giữa: cọc, lưới, biển */
const DoiLo: React.FC<{ g: "ngay" | "som" | "dem" | "chieu" }> = ({ g }) => <g><Doi g={g} y0={880} />
  <LuoiB40 a={[-40, 1460]} b={[420, 1300]} h={150} n={4} /><LuoiB40 a={[660, 1300]} b={[1120, 1460]} h={150} n={4} /><LuoiB40 a={[120, 1900]} b={[-100, 1600]} h={220} n={2} /><LuoiB40 a={[960, 1900]} b={[1180, 1600]} h={220} n={2} />
  <BienDatNen x={820} y={1200} s={0.55} toi={g === "dem"} /><BienLo x={300} y={1560} s={0.9} r={-3} />{[[140, 1250, "6"], [620, 1220, "8"]].map(([x, y, so]) => <BienLo key={so as string} x={x as number} y={y as number} s={0.45} so={so as string} />)}
</g>;
/** phòng địa chính xã: tường vàng nhạt, bản đồ treo, tủ hồ sơ, cửa sổ; bàn làm việc (mặt bàn y 1520) vẽ ĐÈ lên người ngồi sau bàn */
const PhongXa: React.FC<{ children?: React.ReactNode; man?: React.ReactNode; mx?: number }> = ({ children, man, mx = 380 }) => { const f = useCurrentFrame(); return <g>
  <Nen c={["#C8B888", "#D8C898", "#E2D4A8"]} y={1400} /><path d="M-300 -300 H1380 V160 H-300Z" fill="#EAE6DA" /><path d="M-300 160 H1380" stroke={L} strokeWidth={10} /><DenTuyp x={540} y={190} k={0.4} />
  <rect x={60} y={360} width={460} height={340} fill="#F4F2EA" stroke={L} strokeWidth={6} /><g transform="translate(70 370)"><BanDo w={440} h={320} nhan={false} /></g><Chu x={290} y={340} s={24} a="middle" c="#3A3A44" b={800}>BẢN ĐỒ ĐỊA CHÍNH XÃ</Chu>
  <rect x={640} y={360} width={300} height={360} fill="#BCD8E8" stroke={L} strokeWidth={6} /><path d="M790 360 V720 M640 540 H940" stroke={L} strokeWidth={6} /><path d={`M650 370 Q${700 + Math.sin(f / 30) * 10} 520 660 710`} stroke="#F4F2EA" strokeWidth={30} opacity={0.6} fill="none" />
  <TuHoSo x={1060} y={1400} s={1.0} /><g transform="translate(-20 1400)"><TuHoSo x={0} y={0} s={0.9} /></g>
  <path d="M-300 1400 H1380 V2300 H-300Z" fill="#B8B4A8" />{vach(10).map((_, i) => <path key={i} d={`M${-600 + i * 220} 2300 L${200 + i * 70} 1400`} stroke="#9A968A" strokeWidth={4} />)}
  {children}
  {/* bàn làm việc */}<path d="M80 1520 H1000 L1040 1580 H40Z" fill="#8A5A3A" stroke={L} strokeWidth={7} /><path d="M40 1580 H1040 V1900 H40Z" fill="#6A4228" stroke={L} strokeWidth={7} /><path d="M540 1580 V1900" stroke={L} strokeWidth={4} />
  {vach(3).map((_, i) => <rect key={i} x={800 + i * 8} y={1460 - i * 22} width={180} height={22} fill={["#E8D8B0", "#D8C8A0", "#F0E4C4"][i]} stroke={L} strokeWidth={3} />)}
  <MayTinhBan x={mx} y={1530} s={0.95} r={-4}>{man}</MayTinhBan>
</g>; };
/** phòng tiếp công dân: tường xanh nhạt, biển chữ, ghế băng inox, bàn tiếp dân; cửa kính trái nhìn ra hành lang */
const TiepDan: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g>
  <Nen c={["#A8C0C4", "#B8CCD0", "#C8D8DA"]} y={1350} /><path d="M-300 -300 H1380 V170 H-300Z" fill="#E8E8E2" /><DenTuyp x={300} y={200} k={0.35} /><DenTuyp x={820} y={200} k={0.35} />
  <rect x={300} y={300} width={600} height={110} fill="#C8221A" stroke={L} strokeWidth={6} /><Chu x={600} y={372} s={44} a="middle" c="#F8E070" b={900}>PHÒNG TIẾP CÔNG DÂN</Chu>
  <rect x={-100} y={480} width={330} height={870} fill="#DCE8EC" stroke={L} strokeWidth={8} /><path d="M65 480 V1350" stroke={L} strokeWidth={6} />
  <path d="M-300 1350 H1380 V2300 H-300Z" fill="#C8C4B8" />{vach(10).map((_, i) => <path key={i} d={`M${-600 + i * 220} 2300 L${200 + i * 70} 1350`} stroke="#A8A498" strokeWidth={4} />)}
  {children}
</g>;
const QuayNH: React.FC<{ children?: React.ReactNode; sau?: React.ReactNode }> = ({ children, sau }) => { const f = useCurrentFrame(); return <g>
  <Nen c={["#D8DCE0", "#E2E6EA", "#ECEEF0"]} y={1300} /><path d="M-300 -300 H1380 V180 H-300Z" fill="#F2F2EE" /><DenTuyp x={540} y={210} k={0.35} />
  <rect x={160} y={260} width={760} height={110} fill="#1E4A7A" stroke={L} strokeWidth={6} /><Chu x={540} y={332} s={46} a="middle" c="#FFF" b={800}>QUẦY GIAO DỊCH</Chu>
  <g transform="translate(900 470)"><rect x={-110} y={-50} width={220} height={100} fill="#141418" stroke={L} strokeWidth={5} /><Chu x={0} y={22} s={56} a="middle" c="#FF3A2A" b={900}>{String(1024 + Math.floor(f / 90))}</Chu></g>
  {sau}
  {/* quầy + kính */}<path d="M-300 1200 H1380 V1300 H-300Z" fill="#E8E4D8" stroke={L} strokeWidth={6} /><path d="M-300 1300 H1380 V1700 H-300Z" fill="#8A6A4A" stroke={L} strokeWidth={6} /><rect x={-300} y={560} width={1680} height={640} fill="#DCEEF4" opacity={0.25} stroke={L} strokeWidth={6} />{[180, 900].map((x) => <path key={x} d={`M${x} 560 V1200`} stroke={L} strokeWidth={6} />)}<path d="M380 1200 Q540 1150 700 1200Z" fill="#141418" />
  <path d="M-300 1700 H1380 V2300 H-300Z" fill="#C8C4BA" />
  {children}
</g>; };
/** đường quê sáng sớm: cánh đồng, hàng tre, cột điện */
const Duong: React.FC<{ g?: "som" | "toi" }> = ({ g = "som" }) => { const f = useCurrentFrame(), toi = g === "toi"; return <g><Troi g={toi ? "toi" : "som"} y={1100} mx={toi ? 200 : 800} my={300} />
  <path d="M-300 1000 Q300 960 1380 990 V1200 H-300Z" fill={toi ? "#2A3A30" : "#6E9A5A"} />{vach(9).map((_, i) => <path key={i} d={`M${-200 + i * 160} 1000 q-10 -90 -30 -150 M${-180 + i * 160} 1000 q10 -110 30 -170`} stroke={toi ? "#1A2A20" : "#3E6A3A"} strokeWidth={10} fill="none" />)}
  {[100, 700].map((x) => <g key={x}><path d={`M${x} 1100 V600`} stroke={L} strokeWidth={14} /><path d={`M${x - 50} 640 H${x + 50}`} stroke={L} strokeWidth={8} /></g>)}<path d="M-300 650 Q400 700 1380 640" stroke={L} strokeWidth={3} fill="none" />
  <path d="M-300 1200 H1380 V2300 H-300Z" fill={toi ? "#3A4A3A" : "#8AB06A"} /><path d="M-300 1700 L1380 1500 V1800 L-300 2000Z" fill={toi ? "#3A3A40" : "#7A7A80"} stroke={L} strokeWidth={6} /><path d="M-300 1850 L1380 1650" stroke="#E8E4D8" strokeWidth={6} strokeDasharray="60 50" strokeDashoffset={-f * 6} />
  {toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0818" opacity={0.25} />}</g>; };

const NgoaiCanh: React.FC<{ variant?: string; bg: string }> = ({ variant, bg }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi(bg, variant);
  const Z = (x: number, y: number, s: number, c: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s})`}>{c}</g>;
  if (bg === "Doi") return <g>
    {/* 2 · quả đồi cỏ tranh nhìn xuống hồ, lưới B40 rào từng ô, biển "LÔ 7" (thẻ địa danh) */}
    {has("lo7") && <g><DoiLo g="chieu" /><Oi k={0.35} /></g>}
    {/* 2b · ông Tiềm đứng bên biển LÔ 7, chống nạnh nhìn xuống hồ (quay lưng) */}
    {has("dung") && <g>{Z(-260, -560, 1.5, <DoiLo g="chieu" />)}<Roi who="bo" x={620} y={2100} s={2.8} lung t={[470, 1820]} p={[770, 1820]} /><Oi k={0.4} /></g>}
    {/* 26 · sáng hôm sau, đồi vắng trong sương: cọc, lưới, biển đứng trơ */}
    {has("vang") && <g><DoiLo g="som" /><rect x={-300} y={600} width={1680} height={1200} fill="#E8ECEE" opacity={0.3} />{vach(4).map((_, i) => <ellipse key={i} cx={((r01(i, 2) * 1300 + f * (0.6 + i * 0.2)) % 1600) - 300} cy={1000 + i * 180} rx={500} ry={60} fill="#F4F6F6" opacity={0.35} />)}<Oi k={0.35} /></g>}
    {/* lời mời: đồi đêm, biển LÔ 7 trong gió */}
    {has("moi") && <g><DoiLo g="dem" /><Oi k={0.55} /></g>}
  </g>;
  if (bg === "Xa") return <g>
    {/* 13b · chiều, sân ủy ban xã: nhà hai tầng vàng, biển chữ, cột cờ; Thuyên dắt xe máy vào */}
    {has("ngoai") && (() => { const x = len(f, 0, 120, 1000, 760); return <g><Troi g="chieu" y={1200} mx={200} my={260} /><rect x={80} y={380} width={920} height={860} fill="#F0D878" stroke={L} strokeWidth={8} /><rect x={80} y={760} width={920} height={20} fill="#E0C060" />{vach(4).map((_, i) => <g key={i}><rect x={140 + i * 220} y={460} width={140} height={200} fill="#8AB0C8" stroke={L} strokeWidth={5} /><rect x={140 + i * 220} y={860} width={140} height={240} fill="#8AB0C8" stroke={L} strokeWidth={5} /></g>)}<rect x={200} y={300} width={680} height={90} fill="#C8221A" stroke={L} strokeWidth={6} /><Chu x={540} y={362} s={40} a="middle" c="#F8E070" b={900}>ỦY BAN NHÂN DÂN XÃ</Chu>
      <path d="M-300 1240 H1380 V2300 H-300Z" fill="#B8B4A8" /><path d="M-80 1500 V600" stroke={L} strokeWidth={10} /><path d="M-76 610 H60 V700 H-76Z" fill="#D8281E" stroke={L} strokeWidth={3} transform={`skewY(${Math.sin(f / 10) * 3})`} />{vach(4).map((_, i) => <XeMay key={i} x={260 + i * 140} y={1380} s={0.45} mau={["#2A5AA8", "#8A2A2A", "#3A3A3A", "#C8C4BC"][i]} />)}
      <XeMay x={x - 80} y={1800} s={0.8} mau="#C8C4BC" flip /><Roi who="thuyenAo" x={x + 70} y={1820} s={1.7} flip e="sad" mieng="sad" nhin={-5} t={[x - 110, 1540]} /><Oi k={0.35} /></g>; })()}
    {/* 14 · phòng địa chính: chị cán bộ (kính trễ) gõ máy, quay màn hình cho Thuyên xem; Thuyên ngồi trước bàn (quay lưng) */}
    {has("phong") && <g><PhongXa man={<BanDo w={352} h={210} />} mx={420}><Roi who="canBo" x={720} y={1720} s={1.6} e="neutral" mieng="neutral" nhin={-6} t={[560, 1440]} /></PhongXa><Roi who="thuyenAo" x={240} y={2280} s={2.6} lung /><Oi k={0.35} /></g>}
    {/* 14c · cận chị cán bộ nói, mệt, đều đều; tay chỉ nhẹ màn hình */}
    {has("can") && <g>{Z(-768, -1456, 1.9, <PhongXa man={<BanDo w={352} h={210} />} mx={300}><Roi who="canBo" x={720} y={1720} s={1.6} e="sad" mieng="sad" o={noi * 0.6} nhin={-4} /></PhongXa>)}<Oi k={0.45} /></g>}
    {/* 15 · Thuyên giơ điện thoại phóng to ảnh sổ đỏ cạnh màn hình máy tính; chị cán bộ so rồi gật */}
    {has("so") && <g><PhongXa man={<BanDo w={352} h={210} />} mx={480}><Roi who="canBo" x={780} y={1720} s={1.6} e="neutral" mieng="neutral" nhin={-6} dau={Math.sin(f / 12) * 4} /></PhongXa><Roi who="thuyenAo" x={200} y={2280} s={2.6} lung p={[330, 1360]} gp={1} /><DienThoai x={300} y={1300} s={0.6} r={-6} sang={0.4}><ManSo phong={len(f, 20, 110, 0, 1)} /></DienThoai><Oi k={0.4} /></g>}
    {/* 16 · chị cán bộ thở dài, đẩy tờ hợp đồng lại phía Thuyên; ghế nhựa trống bên bàn */}
    {has("day") && (() => { const u = len(f, 10, 60, 0, 1); return <g><PhongXa man={<BanDo w={352} h={210} />} mx={760}><Roi who="canBo" x={540} y={1720} s={1.7} e="sad" mieng="sad" o={noi * 0.6} nhin={0} t={[420 - u * 40, 1500]} /></PhongXa><HopDong x={420 - u * 60} y={1530 + u * 40} s={0.45} r={-80} /><g transform="translate(940 2000) scale(0.9)"><GheNhua x={0} y={0} s={1} c="#2E6AB0" /></g><Oi k={0.4} /></g>; })()}
    {/* 16b · hồi tưởng (màu cũ): hôm qua, một bà tóc bạc (quay lưng, áo len tím than) ngồi ghế nhựa trước bàn địa chính, cúi đầu khóc, tay chấm khăn */}
    {has("khoc") && <g><PhongXa man={<BanDo w={352} h={210} />} mx={760}><Roi who="canBo" x={540} y={1720} s={1.7} e="sad" mieng="sad" nhin={-4} /></PhongXa><g transform="translate(360 2120) scale(1.1)"><GheNhua x={0} y={0} s={1} c="#2E6AB0" /></g><Roi who="truc" x={360} y={2120} s={2.6} ngoi lung dau={8} cui={14} t={[250, 1560]} p={[470, 1560]} gt={1} gp={-1} tSau pSau /><rect x={-300} y={-300} width={1680} height={2600} fill="#B8905A" opacity={0.38} /><rect x={-300} y={-300} width={1680} height={2600} fill="none" stroke="#F8E8C8" strokeWidth={160} opacity={0.6} /><Oi k={0.4} /></g>}
    {/* 16b · Thuyên vội đứng dậy, cầm điện thoại, mặt lo; chị cán bộ nhìn theo */}
    {has("dung") && <g>{Z(-200, -300, 1.3, <PhongXa man={<BanDo w={352} h={210} />} mx={420}><Roi who="canBo" x={760} y={1720} s={1.6} e="sad" mieng="neutral" nhin={-6} /></PhongXa>)}<Roi who="thuyenAo" x={360} y={2160} s={2.8} e="sad" mieng="sad" tham nhin={-3} p={[520, 1460]} gp={1} /><g transform="translate(525 1440)"><rect x={-24} y={-44} width={48} height={88} rx={8} fill="#1E1E26" stroke={L} strokeWidth={3} /><rect x={-19} y={-37} width={38} height={72} fill="#CDE6FF" /></g><Oi k={0.45} /></g>}
  </g>;
  if (bg === "CongAn") return <g>
    {/* 26b · phòng tiếp dân: mười hai nhà ngồi ghế băng chờ nộp đơn; một người áp điện thoại "không liên lạc được" */}
    {has("don") && <g><TiepDan><path d="M260 1640 H1100 V1660 H260Z" fill="#B8C0C8" stroke={L} strokeWidth={5} />{["k1", "k3", "k5", "k2", "k7"].map((w, i) => <Roi key={i} who={w} x={340 + i * 170} y={1660} s={1.35} ngoi e={i === 2 ? "sad" : "neutral"} mieng="sad" nhin={-3} p={i === 1 ? [ 560, 1300] : undefined} gp={1} />)}<g transform="translate(565 1290)"><rect x={-18} y={-34} width={36} height={66} rx={6} fill="#1E1E26" stroke={L} strokeWidth={3} /></g><g transform="translate(600 1180)"><rect x={-150} y={-44} width={300} height={70} rx={20} fill="#FFF" stroke={L} strokeWidth={3} /><Chu x={0} y={2} s={24} a="middle" c="#3A3A44" b={700}>Không liên lạc được…</Chu></g></TiepDan><Roi who="boAo" x={200} y={2200} s={2.6} lung t={[100, 1800]} /><HopDong x={160} y={1830} s={0.4} r={-10} /><Oi k={0.35} /></g>}
    {/* 26c · Mạc ngồi bàn tiếp dân ký giấy nhận nợ, cán bộ công an đối diện; ngoài cửa kính thầy Nhạ ngồi ghế dài */}
    {has("ky") && <g><TiepDan><Roi who="nha" x={70} y={1300} s={0.95} ngoi e="sad" mieng="sad" mat="xuong" /><Roi who="ca" x={760} y={1560} s={1.4} flip e="neutral" mieng="neutral" nhin={-6} /><path d="M380 1500 H1000 L1030 1550 H350Z" fill="#8A6A4A" stroke={L} strokeWidth={6} /><path d="M350 1550 H1030 V1800 H350Z" fill="#6A4A30" stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <rect key={i} x={560 + i * 10} y={1480 - i * 8} width={160} height={12} fill="#F4F2EA" stroke={L} strokeWidth={2} />)}</TiepDan>
      <Roi who="mac" x={420} y={2240} s={2.7} lung p={[560, 1520]} gp={1} t={[300, 1600]} /><Oi k={0.4} /></g>}
  </g>;
  if (bg === "NganHang") return <g>
    {/* 11b · quầy ngân hàng: ông Tiềm đẩy cuốn sổ đỏ căn nhà qua khe kính; nhân viên nhận */}
    {has("vay") && <g><QuayNH sau={<Roi who="nv" x={560} y={1480} s={1.5} e="neutral" mieng="neutral" nhin={-2} t={[500, 1200]} />}><SoDo x={500} y={1240} s={0.45} r={-80} /><Roi who="bo" x={480} y={2240} s={2.7} lung p={[540, 1300]} gp={1} /><Oi k={0.35} /></QuayNH></g>}
    {/* 28 · ông Tiềm đẩy túi tiền vào quầy, nhận lại cuốn sổ đỏ, ôm vào ngực */}
    {has("tra") && (() => { const u = len(f, 30, 90, 0, 1); return <g><QuayNH sau={<Roi who="nv" x={560} y={1480} s={1.5} e="neutral" mieng="neutral" nhin={-2} t={[460, 1200]} />}><TuiTien x={600} y={1250} s={0.55} r={-6} /><Roi who="bo" x={460} y={2200} s={2.7} e="sad" mieng="sad" mat="xuong" t={[380, 1820 - u * 60]} p={[540, 1820 - u * 60]} gt={1} gp={-1} /><SoDo x={460} y={1800 - u * 60} s={0.5} r={-6} /><Oi k={0.35} /></QuayNH></g>; })()}
  </g>;
  if (bg === "Duong") return <g>
    {/* 28b · sáng sớm, xe tải cũ chở cát chạy trên đường quê; ông Tiềm cầm lái (thấy qua kính cabin) */}
    {has("xetai") && <g><Duong g="som" /><g transform={`translate(${len(f, 0, 300, 360, 520)} 1720)`}><XeTai x={0} y={0} s={0.85} chay lich={false} mau="#6A8AA8" /><path d="M-400 -330 Q-260 -440 -60 -420 Q120 -440 150 -330Z" transform="scale(0.85)" fill="#D8B878" stroke={L} strokeWidth={5} /><g transform="scale(0.85)"><circle cx={370} cy={-320} r={30} fill="#B98058" stroke={L} strokeWidth={4} /><path d="M342 -330 Q370 -362 398 -330" fill="#9A968E" stroke={L} strokeWidth={3} /><path d="M330 -280 Q370 -300 410 -280 V-262 H330Z" fill="#6A7A8A" /></g></g><Quang x={800} y={300} r={700} k={0.3} c="#FFE0B0" /><Oi k={0.35} /></g>}
  </g>;
  return null;
};
const mk = (bg: string, label: string, variants: Record<string, string>, outdoor = false): BgTap => ({ label, variants, outdoor, render: (v) => <NgoaiCanh bg={bg} variant={v} /> });
export const NGOAI_BG: Record<string, BgTap> = {
  datVuongDoi: mk("Doi", "Đồi phân lô đất đỏ nhìn xuống hồ (tập Thầy phán đất ấy vượng): cỏ tranh, lưới B40, cọc, biển LÔ 7, pa nô ĐẤT NỀN VIEW HỒ, núi đá vôi xa", { lo7: "chiều, lô 7", dung: "bố đứng bên biển lô 7", vang: "sáng sương, đồi vắng", moi: "đêm (lời mời)" }, true),
  datVuongXa: mk("Xa", "Ủy ban xã và phòng địa chính (tập Thầy phán đất ấy vượng): bản đồ treo, tủ hồ sơ, máy tính quay màn hình bản đồ một thửa; người vẽ sẵn", { noi: "người chính mở miệng theo giọng cảnh", ngoai: "sân ủy ban, con dắt xe vào", phong: "cán bộ quay màn hình", can: "cận cán bộ (nói)", so: "so ảnh sổ trên điện thoại", day: "cán bộ đẩy hợp đồng (nói)", khoc: "hồi tưởng bà tóc bạc khóc ở xã", dung: "con đứng dậy lo" }),
  datVuongCongAn: mk("CongAn", "Phòng tiếp công dân (tập Thầy phán đất ấy vượng): ghế băng, bàn tiếp dân, cửa kính", { don: "mười hai nhà chờ nộp đơn", ky: "Mạc ký giấy nhận nợ" }),
  datVuongNganHang: mk("NganHang", "Quầy giao dịch ngân hàng tự vẽ (tập Thầy phán đất ấy vượng): kính, số thứ tự đỏ, nhân viên vest", { vay: "bố đẩy sổ đỏ vay tiền", tra: "bố trả tiền nhận lại sổ" }),
  datVuongDuong: mk("Duong", "Đường quê sáng sớm (tập Thầy phán đất ấy vượng): đồng, tre, cột điện; xe tải cũ chở cát", { xetai: "bố lái xe tải chở cát" }, true),
};
