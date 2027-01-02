import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { AnhTho, BatHuong, CauDoi, CayDao, CongSat, DayNhay, DenDuong, GiayGap, Glow, HoaDao, L, Ng, Nghieng, S, Toi } from "./GiaoThuaChung";
import { BoAmChen, DenDauThuyTinh, HopMutLac } from "./GiaoThuaMon";

/* Cảnh trong nhà tập giao-thua-bo-ngoai-cong. */
type V = { v: string[] };
const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const San: React.FC<{ y: number; c: string; m: string }> = ({ y, c, m }) => (
  <g><rect x={-120} y={y} width={1320} height={2060 - y} fill={c} />{[-60, 140, 340, 540, 740, 940, 1140].map((x) => <path key={x} d={`M${x} ${y} L${(x - 540) * 2.2 + 540} 2060`} stroke={m} strokeWidth={4} />)}{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-120} x2={1200} y1={y + 50 + i * i * 22 + i * 50} y2={y + 50 + i * i * 22 + i * 50} stroke={m} strokeWidth={4} />)}<line x1={-120} x2={1200} y1={y} y2={y} stroke={L} strokeWidth={5} /></g>
);
/** BAN THỜ GIA TIÊN NHÀ TUYỂN (nhà mới): tủ thờ gỗ giữa, ảnh ông Thược, bát hương sứ lam, đèn dầu thủy tinh trái, lọ đào phải; cửa ra phía cổng ở mép phải. Mặt tủ y=1040, người đứng y≈1720.
 *  dem / ngay · tat (hương tắt) / chay (hương cháy, khói thẳng) · nghieng (ảnh nghiêng về phía cổng) · nghiengDong (đang nghiêng dần) · giay (tờ giấy dưới bát hương) · gio (mâm cơm giỗ) · muc (hộp mứt, ấm chén) · can (phóng gần) · boTan (bóng ông Thược mờ dần trước ban) */
export const BanTho: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k); const dem = has("dem");
  const ng = has("nghiengDong") ? interpolate(f, [16, 46, 70, 78, 104, 150], [0, 13, 13, 0, 0, 13], kep) : has("nghieng") ? 13 : 0;
  const ban = (
    <g>
      <rect x={-120} y={-120} width={1320} height={1500} fill={dem ? "#7A3E3A" : "#F0D9A6"} />
      {[90, 990].map((x) => <rect key={x} x={x - 34} y={-120} width={68} height={1500} fill={dem ? "#5E2E2E" : "#DDBF84"} />)}
      <rect x={210} y={330} width={660} height={720} fill={dem ? "#97302A" : "#C0392E"} {...S} /><rect x={234} y={354} width={612} height={680} fill="none" stroke="#E8B84A" strokeWidth={6} />
      <path d="M170 330 H910 L880 262 H200Z" fill="#7A4428" {...S} /><path d="M330 262 Q540 190 750 262" fill="#7A4428" {...S} />
      {[300, 780].map((x) => <g key={x} fill="none" stroke="#E8B84A" strokeWidth={5} opacity={0.75}><circle cx={x} cy={440} r={34} /><path d={`M${x - 24} 440 h48 M${x} 416 v48`} /></g>)}
      <CauDoi x={96} y={400} chu={["UỐNG", "NƯỚC", "NHỚ", "NGUỒN"]} s={1.02} /><g>{has("cua") ? null : <CauDoi x={984} y={400} chu={["ĂN", "QUẢ", "NHỚ", "CÂY"]} s={1.02} />}</g>
      {/* tủ */}
      <g {...S}><rect x={150} y={1040} width={780} height={44} fill="#A8683E" /><rect x={186} y={1084} width={708} height={300} fill="#8A5030" />{[0, 1, 2].map((i) => <rect key={i} x={214 + i * 222} y={1112} width={206} height={230} fill="#9C5E38" />)}<rect x={330} y={890} width={420} height={36} fill="#A8683E" /><rect x={350} y={926} width={380} height={114} fill="#8A5030" /></g>
      <AnhTho x={540} y={890} s={1.36} nghieng={ng} />
      <DenDauThuyTinh x={250} y={1040} s={1.15} f={f} />
      {/* lọ đào */}
      <g><path d="M850 960 Q850 860 830 780 M848 900 Q890 830 900 770 M842 850 Q800 810 790 760" stroke="#6E4A3A" strokeWidth={9} fill="none" />{[[830, 770], [900, 762], [790, 752], [866, 830], [812, 815], [884, 800], [846, 730]].map(([a, b], i) => <HoaDao key={i} x={a} y={b} s={1.15} />)}<path d="M822 1040 Q800 980 832 950 H868 Q900 980 878 1040Z" fill="#F4F1E8" {...S} /><path d="M822 1000 h56" stroke="#3E68B0" strokeWidth={5} /></g>
      {has("gio") ? <g {...S}><ellipse cx={420} cy={1028} rx={150} ry={26} fill="#C99A3E" />{[[-90, "#F4F1E8", "#8FAE72"], [0, "#F4F1E8", "#D98A4A"], [90, "#F4F1E8", "#C9A04A"]].map(([a, b, c], i) => <g key={i}><path d={`M${420 + (a as number) - 40} 996 h80 q-8 34 -24 34 h-32 q-16 0 -24 -34Z`} fill={b as string} strokeWidth={3} /><ellipse cx={420 + (a as number)} cy={996} rx={40} ry={11} fill={c as string} strokeWidth={3} /></g>)}</g>
        : has("muc") && <g><HopMutLac x={420} y={1040} s={0.62} /><BoAmChen x={690} y={1032} s={0.62} f={f} khoi={false} /></g>}
      <BatHuong x={560} y={1040} s={0.92} chay={has("chay")} khoiTat={has("tat")} giay={has("giay")} />
      <San y={1380} c={dem ? "#7A4A3A" : "#C99A6E"} m={dem ? "#643A2E" : "#B08258"} />
      {dem && <Toi o={has("chay") ? 0.1 : 0.24} />}
      {dem && <Glow x={250} y={900} r={420} o={0.34} />}
      {dem && has("chay") && <Glow x={560} y={820} r={420} o={0.26} />}
    </g>
  );
  return (
    <g>
      {has("can") ? <g transform="translate(540 1000) scale(1.55) translate(-540 -860)">{ban}</g> : ban}
      {has("boTan") && <g opacity={interpolate(f, [16, 74], [0.9, 0], kep)}><Ng v="thuoc" x={470} y={1720} size={820} back /></g>}
      {has("muop") && <g><rect x={-120} y={-120} width={0} height={0} /></g>}
      {has("hoHang") && <g>
        <Ng v="tuyen" x={560} y={1690} size={720} e="sad" p="bow" seed={2} />
        <Nghieng v="duyen" x={140} y={1800} size={800} hong={[100, 316]} chan1={[172, 372]} chan2={[160, 376]} tay1={[176, 246]} lean={12} mieng="buon" dau={4} />
        <Nghieng v="nguoiB" x={960} y={1810} size={820} flip hong={[100, 316]} chan1={[172, 372]} chan2={[160, 376]} tay1={[182, 168]} lean={14} mieng="buon" />
      </g>}
    </g>
  );
};

/** PHÒNG KHÁCH NHÀ MỚI ngày Tết: tường xanh bạc hà, câu đối đỏ, cây đào, bàn gỗ thấp (mặt bàn y≈1330). Người vẽ sẵn sau bàn.
 *  xem = ông Phổ xem tuổi (Duyên, bé Mướp, Tuyển) · pho (cận ông Phổ) · tra = Tuyển rót trà mời Thỏa sáng mùng một · canThoa, canTuyen = cận người nói · noi = người của cảnh đang nói */
export const PhongKhach: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k); const noi = has("noi");
  const nen = (
    <g>
      <rect x={-120} y={-120} width={1320} height={1420} fill="#BFD6BE" /><rect x={-120} y={1010} width={1320} height={290} fill="#A9C4AA" /><path d="M-120 1010 H1200" stroke={L} strokeWidth={4} />
      <g {...S}><rect x={390} y={330} width={300} height={360} fill="#E8F2EE" /><path d="M540 330 V690 M390 510 H690" /><path d="M360 306 H720 M380 306 q10 200 -20 400 q60 -10 70 -400 M700 306 q-10 200 20 400 q-60 -10 -70 -400" fill="#E8A8A0" /></g>
      <CauDoi x={250} y={330} chu={["XUÂN", "VỀ", "TRĂM", "NHÀ"]} s={1.05} /><CauDoi x={830} y={330} chu={["TẾT", "ĐẾN", "MỌI", "NGƯỜI"]} s={1.05} />
      <DayNhay x1={-20} y1={210} x2={1100} y2={210} v={36} n={17} sang={false} r={9} />
      <San y={1300} c="#D9B58A" m="#C09A70" />
      <CayDao x={985} y={1360} s={1.05} />
    </g>
  );
  const ban = (
    <g {...S}><path d="M190 1330 H890 L960 1420 H120Z" fill="#B8784A" /><path d="M120 1420 H960 V1466 H120Z" fill="#9A5E38" /><path d="M170 1466 V1660 M910 1466 V1660" strokeWidth={34} /><path d="M170 1466 V1660 M910 1466 V1660" stroke="#9A5E38" strokeWidth={24} /></g>
  );
  if (has("pho")) return <g>{nen}<Ng v="pho" x={540} y={1900} size={1240} e="neutral" p="hold" noiThuong={noi} /><g transform="translate(540 1420)" {...S}><path d="M-250 -10 Q-130 -60 0 -14 Q130 -60 250 -10 L262 150 Q130 100 0 146 Q-130 100 -262 150Z" fill="#F2E2B4" /><path d="M0 -14 V146" /><path d="M-210 24 q90 -30 170 -4 M-210 56 q90 -30 170 -4 M-210 88 q90 -30 170 -4 M50 20 q90 -26 170 4 M50 52 q90 -26 170 4 M50 84 q90 -26 170 4" stroke="#9A8A66" strokeWidth={5} fill="none" /></g></g>;
  if (has("canDuyen")) return <g>{nen}<Ng v="tuyen" x={820} y={1720} size={760} e="neutral" /><g transform={`translate(0 ${Math.max(0, Math.sin(f / 9)) * 16})`}><Ng v="duyen" x={370} y={2080} size={1300} e="neutral" p="idle" /></g></g>;
  if (has("canTuyen")) return <g>{nen}<g transform="translate(0 0)"><Nghieng v="tuyen" x={600} y={2150} size={1260} flip mieng="buon" lean={4} noi={noi} tay1={[150, 236]} /></g>{has("thoaBen") && <Nghieng v="thoa" x={120} y={2150} size={1220} mieng="buon" dau={5} />}</g>;
  if (has("canThoa")) return <g>{nen}<Nghieng v="thoa" x={420} y={2150} size={1260} mieng="buon" lean={5} noi={noi} tay1={[176, 216]} tay2={[190, 212]} dau={6} cam={<GiayGap x={14} y={-10} s={0.4} r={-6} />} /></g>;
  return (
    <g>
      {nen}
      {has("xem") && <g>
        <Ng v="pho" x={430} y={1560} size={780} e="neutral" p="hold" noiThuong={has("noiPho")} />
        <Ng v="duyen" x={720} y={1540} size={720} e="neutral" p="hold" />
      </g>}
      {has("tra") && <g><Nghieng v="thoa" x={200} y={1640} size={800} hong={[96, 310]} chan1={[178, 372]} chan2={[160, 374]} tay1={[186, 226]} lean={6} mieng="thang" /></g>}
      {ban}
      {has("xem") && <g>
        <g transform="translate(430 1356)" {...S} strokeWidth={4}><path d="M-110 -6 Q-56 -30 0 -8 Q56 -30 110 -6 L118 40 Q56 18 0 40 Q-56 18 -118 40Z" fill="#F2E2B4" /><path d="M0 -8 V40 M-90 10 q40 -12 76 0 M18 8 q40 -10 76 2" stroke="#9A8A66" fill="none" /></g>
        <HopMutLac x={740} y={1396} s={0.95} />
        <Ng v="muop" x={860} y={1700} size={520} e="happy" p="wave" flip />
        <Nghieng v="tuyen" x={130} y={1760} size={860} mieng="buon" noi={has("noiTuyen")} dau={4} />
      </g>}
      {has("tra") && <g><BoAmChen x={560} y={1386} s={1.5} f={f} /><Nghieng v="tuyen" x={890} y={1680} size={820} flip hong={[96, 310]} chan1={[178, 372]} chan2={[160, 374]} lean={14} tay1={[186, 236]} tay2={[180, 226]} mieng="thang" dau={8} /></g>}
    </g>
  );
};

/** BÀN ĂN ĐÊM: Duyên bấm máy tính, Tuyển ngồi đối diện, tờ giấy gấp tư trên bàn, bóng đèn treo thấp. noiD / noiT = ai đang nói · can = phóng gần Duyên · con = bé Mướp ngủ trên phản sau lưng */
export const BanDem: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k); const lac = Math.sin(f / 34) * 2.4;
  if (has("con")) return (
    <g><rect x={-120} y={-120} width={1320} height={2160} fill="#3E3A4E" /><rect x={600} y={320} width={300} height={340} fill="#241E34" {...S} /><path d="M750 320 V660 M600 490 H900" {...S} /><circle cx={820} cy={410} r={0} />
      <rect x={-120} y={1240} width={1320} height={820} fill="#54424A" /><g {...S}><rect x={70} y={1220} width={940} height={90} rx={14} fill="#8A5A3A" /><rect x={90} y={1150} width={900} height={84} rx={26} fill="#F1E8DA" /><rect x={120} y={1060} width={260} height={120} rx={46} fill="#FFFFFF" /></g>
      <g transform="translate(262 1070) rotate(-86) scale(2.1) translate(-100 -84)"><circle cx={100} cy={84} r={50} fill="#F3D7BE" stroke={L} strokeWidth={3} /><path d="M50 84 Q46 34 100 30 Q154 34 150 84 Q140 52 100 52 Q60 52 50 84Z" fill="#2A2026" stroke={L} strokeWidth={3} /><g transform={""}><path d="M76 92 q8 6 16 0 M108 92 q8 6 16 0" stroke={L} strokeWidth={3} fill="none" /><path d="M94 112 q6 4 12 0" stroke={L} strokeWidth={3} fill="none" /></g><circle cx={76} cy={102} r={7} fill="#F0A898" opacity={0.7} /><circle cx={124} cy={102} r={7} fill="#F0A898" opacity={0.7} /></g>
      <g transform={`translate(0 ${Math.sin(f / 20) * 5})`}><path d="M352 1190 Q380 1010 560 1000 Q820 990 1000 1090 V1236 H352Z" fill="#E2788E" {...S} />{[[470, 1090], [600, 1070], [740, 1080], [880, 1120], [540, 1170], [690, 1165], [830, 1185]].map(([a, b], i) => <HoaDao key={i} x={a} y={b} s={1.5} />)}</g>
      <path d="M-120 -120 H200 L90 1240 H-120Z" fill="#FFCF74" opacity={0.13} /></g>
  );
  const than = (
    <g>
      <rect x={-120} y={-120} width={1320} height={1420} fill="#5A5468" /><rect x={-120} y={1290} width={1320} height={780} fill="#5E4646" /><line x1={-120} x2={1200} y1={1290} y2={1290} stroke={L} strokeWidth={5} />
      <g {...S}><rect x={90} y={420} width={230} height={300} fill="#2A2238" /><path d="M205 420 V720 M90 570 H320" /><rect x={760} y={470} width={260} height={24} fill="#8A5A3A" /><rect x={790} y={396} width={60} height={74} fill="#C9573F" /><rect x={864} y={410} width={50} height={60} fill="#E0B044" /><circle cx={966} cy={440} r={28} fill="#BFD6BE" /></g>
      <g transform={`rotate(${lac} 540 -120)`}><path d="M540 -120 V640" stroke={L} strokeWidth={8} /><path d="M430 730 Q450 640 540 632 Q630 640 650 730Z" fill="#3E7A62" {...S} /><circle cx={540} cy={740} r={34} fill="#FFEDB0" {...S} strokeWidth={4} /><path d="M440 734 L120 1500 H960 L640 734Z" fill="#FFD27A" opacity={0.2} /><Glow x={540} y={750} r={240} o={0.4} /></g>
      <Nghieng v="duyen" x={230} y={1660} size={800} hong={[96, 306]} chan1={[178, 372]} chan2={[160, 374]} lean={9} tay1={[214, 224 + Math.abs(Math.sin(f / 5)) * 8]} tay2={[204, 230]} dau={has("noiD") ? 2 : 12} mieng="buon" noi={has("noiD")} />
      <Nghieng v="tuyen" x={850} y={1660} size={820} flip hong={[96, 306]} chan1={[178, 372]} chan2={[160, 374]} lean={13} tay1={has("noiT") ? [186, 224] : [166, 176]} tay2={[196, 232]} dau={has("noiT") ? 0 : 14} mieng="buon" noi={has("noiT")} />
      <g {...S}><path d="M250 1340 H830 L880 1410 H200Z" fill="#A8683E" /><path d="M200 1410 H880 V1450 H200Z" fill="#8A5030" /><path d="M260 1450 V1700 M820 1450 V1700" strokeWidth={34} /><path d="M260 1450 V1700 M820 1450 V1700" stroke="#8A5030" strokeWidth={24} /><g transform="translate(410 1366) rotate(-6)"><rect x={-46} y={-30} width={92} height={64} rx={8} fill="#3E4656" /><rect x={-38} y={-24} width={76} height={18} fill="#BFD6BE" strokeWidth={2} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-36 + (i % 3) * 26} y={0 + Math.floor(i / 3) * 14} width={20} height={10} rx={2} fill="#E8E4DA" strokeWidth={1.6} />)}</g></g>
      <GiayGap x={600} y={1376} s={0.72} r={4} />
      <Toi o={0.1} />
    </g>
  );
  return has("can") ? <g transform="translate(640 1130) scale(1.6) translate(-760 -1130)">{than}</g> : than;
};

/** NHÀ CŨ cấp bốn, mùng một mấy năm trước: ông Thược rót trà, ông Ngãi ngồi đối diện, hộp mứt lạc, bộ ấm chén trên chõng tre; ban thờ nhỏ phía sau */
export const NhaCu: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const thap = v.includes("thap");
  return (
    <g>
      <rect x={-120} y={-120} width={1320} height={1420} fill="#EBCB8C" /><rect x={-120} y={1296} width={1320} height={780} fill="#B07A54" /><line x1={-120} x2={1200} y1={1296} y2={1296} stroke={L} strokeWidth={5} />
      <g {...S}>{[-10, 1012].map((x) => <rect key={x} x={x} y={-120} width={78} height={1420} fill="#8A5434" />)}<path d="M-120 60 H1200 V130 H-120Z" fill="#8A5434" /><rect x={310} y={620} width={460} height={40} fill="#8A5030" /><rect x={330} y={300} width={420} height={320} fill="#C0392E" /><rect x={350} y={318} width={380} height={300} fill="none" stroke="#E8B84A" /></g>
      <BatHuong x={540} y={620} s={0.8} chay so={3} /><g {...S}><path d="M400 620 v-70 h36 v70Z M644 620 v-70 h36 v70Z" fill="#F4F1E8" /></g><HoaDao x={418} y={530} s={2} /><HoaDao x={662} y={530} s={2} /><HoaDao x={440} y={512} s={1.5} /><HoaDao x={640} y={512} s={1.5} />
      <CauDoi x={206} y={330} chu={["PHÚC", "LỘC", "AN", "KHANG"]} s={0.95} /><CauDoi x={874} y={330} chu={["XUÂN", "VUI", "ĐOÀN", "TỤ"]} s={0.95} />
      {thap ? <Ng v="ngai" x={540} y={1720} size={860} back p="hold" them={{ prop: "incense" }} /> : (
        <g>
          <Nghieng v="ngai" x={220} y={1680} size={820} hong={[92, 308]} chan1={[176, 372]} chan2={[158, 374]} lean={7} tay1={[178, 212]} tay2={[172, 222]} mieng="cuoi" cam={<g transform="translate(6 -12)" {...S} strokeWidth={3}><path d="M-16 -16 h32 q-2 24 -10 24 h-12 q-8 0 -10 -24Z" fill="#FBF8F0" /></g>} />
          <Nghieng v="thuoc" x={860} y={1680} size={820} flip hong={[92, 308]} chan1={[176, 372]} chan2={[158, 374]} lean={9} tay1={[196, 196]} tay2={[176, 232]} mieng="cuoi" cam={<g transform="rotate(14) scale(.95)" {...S} strokeWidth={3}><path d="M-6 -16 Q-6 -54 30 -54 Q66 -54 66 -16 Q62 8 30 8 Q-2 8 -6 -16Z" fill="#F4EEE0" /><path d="M66 -30 l26 -18 l6 8 l-26 28Z" fill="#F4EEE0" /><path d="M14 -24 q8 -10 16 0 t16 0" stroke="#4A78B8" fill="none" /></g>} />
          <g {...S}><path d="M330 1376 H750 L790 1440 H290Z" fill="#D9B26A" /><path d="M290 1440 H790 V1474 H290Z" fill="#B88A44" />{[320, 760].map((x) => <path key={x} d={`M${x} 1474 V1650`} strokeWidth={26} />)}</g>
          <HopMutLac x={440} y={1420} s={0.86} /><BoAmChen x={640} y={1416} s={0.95} f={f} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${600 + i * 9} ${1290 - ((f * 2 + i * 14) % 40)} v14`} stroke="#D9A44A" strokeWidth={0} />)}
        </g>
      )}
    </g>
  );
};
/** ĐÊM TANG ông Thược: ông Ngãi ngồi cạnh quan tài, tay đặt lên nắp; nến, ảnh; Tuyển (khăn trắng) đứng sau. Không ghê, không thấy người mất */
export const Tang: React.FC<V> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-120} y={-120} width={1320} height={1460} fill="#4E4652" /><g {...S}><path d="M-120 -120 H1200 V150 q-80 80 -165 0 q-82 80 -165 0 q-82 80 -165 0 q-82 80 -165 0 q-82 80 -165 0 q-82 80 -165 0 q-82 80 -165 0 q-82 60 -165 0Z" fill="#F1EDE4" /></g>
      <rect x={-120} y={1330} width={1320} height={740} fill="#5E4A46" /><line x1={-120} x2={1200} y1={1330} y2={1330} stroke={L} strokeWidth={5} />
      <AnhTho x={760} y={800} s={1.2} /><g {...S}><rect x={600} y={800} width={320} height={30} fill="#F1EDE4" /><path d="M610 830 h300 l20 180 h-340Z" fill="#E2DCD0" /></g>
      <BatHuong x={640} y={802} s={0.5} chay so={3} />
      <Ng v="tuyen" x={300} y={1420} size={660} e="cry" p="hug" them={{ headwear: "khanTang", hatColor: "#F6F1E4" }} />
      <g {...S}><path d="M430 1110 L470 1060 H1080 L1120 1110 V1330 H430Z" fill="#A8332A" /><path d="M430 1110 H1120" /><rect x={466} y={1144} width={620} height={150} fill="none" stroke="#E8B84A" /><path d="M700 1220 q36 -44 72 0 q-36 44 -72 0Z" fill="#E8B84A" />{[500, 1040].map((x) => <g key={x}><rect x={x - 12} y={990} width={24} height={72} fill="#F6EFD8" /><path d={`M${x} ${956 + Math.sin(f / 3 + x) * 4} q14 20 0 32 q-14 -12 0 -32Z`} fill="#F6B53C" strokeWidth={3} /></g>)}</g>
      <Glow x={770} y={960} r={560} o={0.24} />
      <Nghieng v="ngai" x={350} y={1720} size={820} hong={[96, 306]} chan1={[176, 372]} chan2={[158, 374]} lean={16} dau={16} tay1={[206, 96]} tay2={[196, 232]} mieng="buon" nham />
      <g {...S}><path d="M260 1590 h170 v26 h-170Z M280 1616 v110 M410 1616 v110" fill="#8A5434" strokeWidth={10} /></g>
    </g>
  );
};
/** XƯỞNG MỘC của Tuyển: lo = Tuyển ngồi ôm đầu giữa đống ván ế · khach = đang có khách, Duyên đứng cạnh · xeTai = chiếc xe tải bị lái đi, Tuyển đứng nhìn */
export const Xuong: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k); const noi = has("noi"); void noi;
  const di = interpolate(f, [26, 150], [0, 1], { ...kep, easing: (t) => t * t });
  return (
    <g>
      <rect x={-120} y={-120} width={1320} height={1420} fill={has("lo") ? "#B9AE98" : "#E2CFA4"} />
      <g {...S}><path d="M-120 -120 H1200 V210 L540 330 L-120 210Z" fill="#8E9AA0" />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-90 + i * 98} -120 V${i < 7 ? 222 + i * 16 : 330 - (i - 7) * 16}`} stroke="#76828A" strokeWidth={4} />)}<rect x={-60} y={330} width={36} height={970} fill="#76828A" /><rect x={1100} y={330} width={36} height={970} fill="#76828A" /></g>
      <rect x={-120} y={1290} width={1320} height={780} fill="#C2A272" /><line x1={-120} x2={1200} y1={1290} y2={1290} stroke={L} strokeWidth={5} />
      {has("xeTai") ? (
        <g><g {...S}><rect x={330} y={430} width={760} height={870} fill="#F7E9C8" /><path d="M330 1100 Q700 1040 1090 1100 V1300 H330Z" fill="#A9BE80" /></g>
          <g transform={`translate(${720 - di * 60} ${1330 - di * 210}) scale(${1.5 - di * 0.95})`} {...S}><rect x={-190} y={-290} width={380} height={230} fill="#5C86A8" /><path d="M-190 -230 H190 M-190 -170 H190 M-190 -110 H190" strokeWidth={4} /><rect x={-200} y={-66} width={400} height={34} fill="#4A5A6A" /><rect x={-184} y={-60} width={44} height={20} fill="#E8483A" /><rect x={140} y={-60} width={44} height={20} fill="#E8483A" /><rect x={-60} y={-60} width={120} height={24} fill="#F4F1E8" /><rect x={-160} y={-34} width={64} height={52} rx={12} fill="#2A2630" /><rect x={96} y={-34} width={64} height={52} rx={12} fill="#2A2630" /></g>
          <Ng v="tuyen" x={260} y={1760} size={860} back /></g>
      ) : (
        <g>
          <g {...S}>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={620 + (i % 2) * 26} y={1240 - i * 46} width={440} height={44} fill={["#D9A566", "#C98E50"][i % 2]} />)}<path d="M90 1300 L140 700 L190 700 L170 1300Z" fill="#D9A566" /><path d="M200 1300 L230 640 L286 640 L276 1300Z" fill="#C98E50" /><path d="M700 1000 V690 M860 1000 V690 M690 810 H870 M690 690 H870 V650 H690Z" fill="#B8784A" strokeWidth={14} /></g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${120 + i * 120} ${1420 + (i % 3) * 110} q20 -26 40 0 q-14 12 -26 2`} fill="none" stroke="#E8C48A" strokeWidth={8} />)}
          {has("lo") && <Nghieng v="tuyen" x={420} y={1650} size={860} hong={[92, 306]} chan1={[176, 372]} chan2={[156, 374]} lean={24} dau={26} tay1={[196, 158]} tay2={[190, 166]} mieng="buon" nham />}
          {has("lo") && <g {...S}><rect x={290} y={1470} width={230} height={150} fill="#B8784A" /></g>}
          {has("khach") && <g><g {...S}><rect x={390} y={1330} width={440} height={34} fill="#D9A566" /><path d="M430 1364 V1600 M790 1364 V1600" strokeWidth={24} /></g><Nghieng v="tuyen" x={330} y={1650} size={780} lean={16} tay1={[196 + Math.sin(f / 7) * 16, 226]} tay2={[180 + Math.sin(f / 7) * 16, 226]} dau={12} mieng="thang" /><g {...S}><rect x={490 + Math.sin(f / 7) * 30} y={1290} width={110} height={40} rx={8} fill="#8A5030" /></g><Nghieng v="duyen" x={110} y={1660} size={740} mieng="buon" dau={2} tay1={[170, 200]} noi={false} /><Nghieng v="nguoiA" x={910} y={1650} size={800} flip mieng="cuoi" tay1={[170, 196]} /></g>}
        </g>
      )}
      {has("lo") && <Toi o={0.2} />}
    </g>
  );
};
/** NHÌN TỪ TRONG NHÀ qua khung cửa ra sân đêm: bé Mướp đứng ở bậc cửa (quay lại nói, tay chỉ ra ngoài). bo = ông Thược nhỏ xíu ngoài song cổng · noi = Mướp nói */
export const CuaNha: React.FC<V> = ({ v }) => {
  const has = (k: string) => v.includes(k);
  return (
    <g>
      <rect x={-120} y={-120} width={1320} height={2160} fill="#5E3036" />
      <g transform="translate(540 1330)">
        <clipPath id="gtKhungCua"><rect x={-330} y={-960} width={660} height={960} /></clipPath>
        <g clipPath="url(#gtKhungCua)"><rect x={-330} y={-960} width={660} height={760} fill="#3E2038" /><rect x={-330} y={-960} width={660} height={300} fill="#2A1730" /><rect x={-330} y={-420} width={660} height={220} fill="#54384A" />
          <DenDuong x={215} y={-300} cao={460} flip dat={60} />
          {has("bo") && <Nghieng v="thuoc" x={-4} y={-232} size={290} flip bongDat={false} />}
          <g {...S}><rect x={-330} y={-420} width={140} height={210} fill="#7A5E58" /><rect x={190} y={-420} width={140} height={210} fill="#7A5E58" /></g>
          <CongSat x={0} y={-206} rong={330} cao={280} toi khoa n={4} />
          <rect x={-330} y={-206} width={660} height={210} fill="#7A5650" /><path d="M-150 -206 H150 L230 0 H-230Z" fill="#FFBE4C" opacity={0.2} /><DayNhay x1={-340} y1={-900} x2={340} y2={-900} v={50} n={12} r={12} /></g>
        <g {...S}><path d="M-330 0 V-960 H330 V0" fill="none" strokeWidth={42} /><path d="M-330 0 V-960 H330 V0" fill="none" stroke="#8A4E32" strokeWidth={32} /><path d="M-346 -970 L-470 -1010 V60 L-346 0Z M346 -970 L470 -1010 V60 L346 0Z" fill="#7A4430" /></g>
      </g>
      <CauDoi x={26} y={470} chu={["VẠN", "SỰ", "NHƯ", "Ý"]} s={1} /><CauDoi x={1054} y={470} chu={["AN", "KHANG", "ĐỦ", "ĐẦY"]} s={1} />
      <San y={1330} c="#7A4A3A" m="#643A2E" /><path d="M210 1330 H870 L1010 1700 H70Z" fill="#FFBE4C" opacity={0.16} />
      <Ng v="muop" x={330} y={1560} size={620} e="surprised" p="point" noiThuong={has("noi")} />
    </g>
  );
};
