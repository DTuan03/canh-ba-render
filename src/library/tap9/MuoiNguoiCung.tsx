import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BatNhangKhan, CungCua, DaiToi, DenDau, DienThoai, Ghe, GheTruoc, Gian, MuBaoHiem, Mua, NenDo, Oi, PhongBiDay, Quang, ToGiayThay, useHas } from "./MuoiNguoiChung";
import { KhanPhu, L, len, Roi, useNoi, vach, type P2 } from "./MuoiNguoiNguoi";

/* TRONG CUNG đền chân đồi (dựng): gian cung nhìn thẳng ban thờ (Gian) và nhìn ngược ra cửa (CungCua). CÁI GHẾ gỗ mộc phủ vải bạc màu cạnh cung bên trái, thấy ở mọi cảnh.
 * Cụ Lẫm ngồi xếp bằng trên chiếu bên trái (x≈420, chân y≈1560), người xin quỳ bên phải (x≈760, y≈1600). Cận mặt: người ngồi y≈1930·s3, người đứng y≈2300·s3.2. */
/** ba nén hương cầm tay: gốc = bàn tay */
const BaNen: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}>{[-8, 0, 8].map((c, i) => <g key={c}><path d={`M${c} 10 L${c * 1.4} -120`} stroke="#B8282A" strokeWidth={4} /><circle cx={c * 1.4} cy={-122} r={4} fill="#FF7A3A" /><path d={`M${c * 1.4} -128 q${Math.sin(f / 13 + i) * 12} -40 ${Math.sin(f / 19 + i) * 6} -90`} stroke="#E8ECF0" strokeWidth={3} fill="none" opacity={0.4} /></g>)}</g>; };
/** giọt nước mắt ứa ở khóe mắt (cho người mắt mở): gốc = khóe mắt */
const Giot: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), t = (f % 90) / 90; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 ${t * 40} q-6 -10 0 -18 q6 8 0 18`} fill="#CFE6FF" stroke="#8AB8E8" strokeWidth={1.5} opacity={0.9} /><path d={`M0 0 V${t * 40}`} stroke="#CFE6FF" strokeWidth={3} opacity={0.6} /></g>; };

const CungBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Cung", variant);
  /** hai người: cụ Lẫm xếp bằng trái, người xin quỳ phải; ghe = trạng thái ghế; them = vẽ thêm giữa hai người */
  const Hai = ({ who, e = "sad", mat = "mo", nhin = -6, o = 0, cui = 0, dau = 0, t, p, lamE = "neutral", lamNhin = 6, lamMat = "mo", lamT, lamP, ghe = "phu" as const, them, ngay, x2 = 790, s2 = 1.62, quy = true, xep2 = false }: { who: string; e?: "sad" | "neutral" | "happy" | "surprised" | "angry"; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; cui?: number; dau?: number; t?: P2; p?: P2; lamE?: "neutral" | "happy" | "sad"; lamNhin?: number; lamMat?: "mo" | "xuong" | "cuoi"; lamT?: P2; lamP?: P2; ghe?: "phu" | "lat" | "khong" | "an"; them?: React.ReactNode; ngay?: boolean; x2?: number; s2?: number; quy?: boolean; xep2?: boolean }) => <g>
    <Gian ghe={ghe} ngay={ngay} />
    <Roi who="lam" x={390} y={1660} s={1.58} xep e={lamE} mieng={lamE === "happy" ? "happy" : "neutral"} mat={lamMat} nhin={lamNhin} t={lamT} p={lamP} />
    {them}
    <Roi who={who} x={x2} y={quy ? 1720 : 1760} s={s2} quy={quy} xep={xep2} e={e} mieng={e === "happy" ? "happy" : e === "angry" ? "angry" : "sad"} mat={mat} nhin={nhin} o={o} cui={cui} dau={dau} t={t} p={p} />
    <Oi k={ngay ? 0.3 : 0.5} />
  </g>;
  /** cận cụ Lẫm ngồi (mặt ở y≈1300) */
  const CanLam = ({ e = "neutral", mat = "mo", nhin = 0, dau = 0, cui = 0, giot }: { e?: "neutral" | "happy" | "sad"; mat?: "mo" | "xuong" | "cuoi" | "nham"; nhin?: number; dau?: number; cui?: number; giot?: boolean }) => <g>
    <g transform="translate(-100 -900) scale(1.75)"><Gian ghe="phu" /></g>
    <Roi who="lam" x={540} y={1930} s={3} xep e={e} mieng={e === "happy" ? "happy" : "neutral"} mat={mat} nhin={nhin} dau={dau} cui={cui} />
    {giot && <Giot x={540 - 40 + nhin} y={1312} s={1.2} />}
    <Quang x={100} y={900} r={700} k={0.35} c="#FFB060" /><Oi k={0.5} />
  </g>;
  /** cận người quỳ/ngồi (mặt ở y≈1300): who, nói o */
  const CanNg = ({ who, e = "sad", mat = "mo", nhin = 0, o = 0, dau = 0, cui = 0, xep, flipBg, x = 540 }: { who: string; e?: "sad" | "neutral" | "surprised" | "angry" | "happy"; mat?: "mo" | "nham" | "khoc" | "to" | "xuong" | "cuoi"; nhin?: number; o?: number; dau?: number; cui?: number; xep?: boolean; flipBg?: boolean; x?: number }) => <g>
    <g transform={flipBg ? "translate(1700 -900) scale(-1.75 1.75)" : "translate(-100 -900) scale(1.75)"}><Gian ghe="phu" /></g>
    <Roi who={who} x={x} y={xep ? 1930 : 1972} s={3} xep={xep} quy={!xep} e={e} mieng={e === "happy" ? "happy" : e === "angry" ? "angry" : "sad"} mat={mat} nhin={nhin} o={o} dau={dau} cui={cui} />
    <Quang x={1000} y={900} r={700} k={0.35} c="#FFB060" /><Oi k={0.5} />
  </g>;
  const lac = Math.sin(f / 5) * 7;                   // lắc đầu
  const gat = Math.max(0, Math.sin(f / 7)) * 9;       // gật đầu
  const nenVut = f < 24 ? 1 : f < 44 ? len(f, 24, 44, 1, 2.1) : f < 96 ? 2.1 : len(f, 96, 130, 2.1, 1);   // điềm 2: nến vụt sáng gấp đôi rồi nhỏ lại
  return (
    <g>
      {/* 1 + bìa · đêm mưa, cung nến đỏ: cụ Lẫm xếp bằng đẩy phong bì dày về phía ông chủ thầu đang quỳ; cái ghế phủ vải cạnh cung bên trái */}
      {(has("mo") || has("bia")) && (() => { const b = has("bia"), dy = b ? -560 : 0; return <g>
        <g transform={`translate(0 ${dy})`}>
          <Gian ghe="phu" />
          <Roi who="lam" x={380} y={1660} s={1.58} xep e="neutral" mieng="neutral" mat="mo" nhin={6} p={[596, 1600]} gp={1} dai={66} />
          <PhongBiDay x={628} y={1590} s={0.82} r={-6} />
          <Roi who="lam" x={380} y={1660} s={1.58} xep chiTay p={[596, 1600]} gp={1} dai={66} />
          <Roi who="thau" x={800} y={1720} s={1.62} quy e="sad" mieng="sad" mat="xuong" nhin={-6} cui={6} t={[690, 1620]} />
          <Oi k={0.5} />
        </g>
        {b && <DaiToi y={1060} h={900} k={0.55} />}</g>; })()}
      {/* 2c · nhìn từ ban thờ ra cửa: cụ ngồi quay lưng bên phải, cái ghế bên trái, ngoài cửa là hiên có chín người đợi dưới mưa */}
      {has("cho") && <g><CungCua mua xe />
        {[[400, 1250, "gaiMua", 0.5, 0], [470, 1250, "thauMua", 0.54, 0], [540, 1250, "meMua", 0.5, 0], [600, 1250, "cauMua", 0.5, 0], [670, 1250, "benhMua", 0.5, 0], [720, 1250, "voMua", 0.48, 0], [440, 1255, "chi", 0.52, 1], [640, 1258, "baCuMua", 0.5, 1]].map(([x, y, w, s, ng], i) => <Roi key={i} who={w as string} x={x as number} y={y as number} s={s as number} ngoi={ng === 1} e="neutral" mieng="neutral" mat="mo" nhin={0} />)}
        <Ghe x={170} y={1960} s={0.98} vai="phu" />
        <Roi who="lam" x={840} y={2080} s={1.9} xep lung />
        <Oi k={0.55} /></g>}
      {/* 2c · cụ ngồi một mình trên chiếu, chiếu trước mặt trống, nhìn ra cửa: "tôi tiếp từng người" */}
      {has("tiep") && <g><Gian ghe="phu" gheSang={0.15} /><Roi who="lam" x={430} y={1660} s={1.58} xep e="neutral" mieng="neutral" mat="mo" nhin={7} dau={2} /><Oi k={0.5} /></g>}
      {/* 4c · ban ngày, nắng xiên qua cửa: gian cung vắng, cái ghế phủ vải cạnh cung */}
      {has("ngay") && <g><Gian ngay ghe="phu" /><Oi k={0.3} /></g>}
      {/* 7 · cô gái thất tình quỳ, mắt sưng, nói; nhìn sang cái ghế */}
      {has("gai") && <Hai who="gai" e="sad" mat={has("noi") ? "mo" : "xuong"} nhin={has("noi") ? -6 : -9} o={has("noi") ? noi : 0} dau={has("noi") ? 0 : -6} />}
      {/* 7b, 8c, 10c, 11c, 15d, 19c · cận cụ Lẫm hỏi, bảo: nghiêm mà hiền */}
      {has("lam1") && <CanLam e="neutral" nhin={6} />}
      {has("lam2") && <CanLam e="neutral" nhin={4} dau={-3} />}
      {has("lam3") && <CanLam e="neutral" nhin={7} dau={3} />}
      {has("lam4") && <CanLam e="sad" nhin={5} cui={4} />}
      {has("lam5") && <CanLam e="neutral" nhin={-7} dau={-5} />}
      {has("lam6") && <CanLam e="neutral" nhin={6} mat="mo" />}
      {has("lam7") && <CanLam e="neutral" nhin={8} dau={4} mat="mo" />}
      {has("lam8") && <CanLam e="neutral" nhin={-6} dau={-4} mat="mo" />}
      {/* 5b · ban ngày, cận cụ ngồi trên chiếu: "tôi chỉ bảo người ta có nên ngồi hay không" */}
      {has("lamNgay") && <g><g transform="translate(-100 -900) scale(1.75)"><Gian ngay ghe="phu" /></g><Roi who="lam" x={540} y={1930} s={3} xep e="neutral" mieng="neutral" mat="mo" nhin={-5} /><Oi k={0.3} /></g>}
      {/* 7c · cận cô gái lắc đầu, mắt sưng */}
      {has("gaiLac") && <CanNg who="gai" e="sad" mat="mo" nhin={-4} dau={lac} />}
      {/* 7e · cận cô gái nghẹn hỏi "thế con phải làm gì" */}
      {has("gai2") && <CanNg who="gai" e="sad" mat="khoc" nhin={-5} o={has("noi") ? noi : 0} cui={3} />}
      {/* 7f · cô gái đứng dậy, nhìn cái ghế một lúc rồi ra; cụ ngồi */}
      {has("gaiRa") && <g><Gian ghe="phu" gheSang={0.25} /><Roi who="lam" x={390} y={1660} s={1.58} xep e="neutral" mieng="neutral" mat="mo" nhin={8} /><Roi who="gai" x={720} y={1800} s={1.7} e="sad" mieng="sad" mat="mo" nhin={-9} dau={-7} /><Oi k={0.5} /></g>}
      {/* 8 · ông chủ thầu quỳ, phong bì dày đặt trước mặt, nói */}
      {has("thau") && <Hai who="thau" e="sad" mat="mo" nhin={-6} o={has("noi") ? noi : 0} t={[700, 1630]} them={<PhongBiDay x={640} y={1610} s={0.8} r={-6} />} />}
      {/* 8d · ông chủ thầu cúi đầu, cụ nhìn */}
      {has("thauCui") && <Hai who="thau" e="sad" mat="xuong" nhin={0} cui={14} dau={6} lamNhin={7} them={<PhongBiDay x={640} y={1510} s={0.7} r={-6} />} />}
      {/* 9 · cậu trai thu lu, mẹ bên cạnh chỉ tay vào con; cụ nhìn cậu, không nhìn mẹ */}
      {has("cauMe") && <g><Gian ghe="phu" />
        <Roi who="lam" x={370} y={1660} s={1.58} xep e="neutral" mieng="neutral" mat="mo" nhin={7} />
        <Roi who="cau" x={690} y={1660} s={1.45} quy e="sad" mieng="sad" mat="xuong" cui={16} dau={4} />
        <Roi who="me" x={960} y={1700} s={1.5} quy e="neutral" mieng="neutral" mat="mo" nhin={-8} t={[810, 1500]} gt={-1} dai={66} />
        <Oi k={0.5} /></g>}
      {/* 9b · cận bà mẹ nói liên tục, tay chỉ vào con (con ở mép trái, cúi) */}
      {has("meNoi") && <g><g transform="translate(-100 -900) scale(1.75)"><Gian ghe="phu" /></g>
        <Roi who="cau" x={170} y={2040} s={2.6} quy e="sad" mieng="sad" mat="xuong" cui={20} />
        <Roi who="me" x={640} y={1972} s={3} quy e="neutral" mieng="neutral" mat="mo" nhin={-8} dau={-4} t={[330, 1700]} gt={-1} dai={70} />
        <Quang x={1000} y={900} r={700} k={0.35} c="#FFB060" /><Oi k={0.5} /></g>}
      {/* 9c · cận cậu trai lắc đầu */}
      {has("cauLac") && <CanNg who="cau" e="sad" mat="mo" nhin={0} dau={lac} cui={6} flipBg />}
      {/* 9d · cụ bảo mẹ cậu: cụ nhìn sang mẹ, cậu ở giữa */}
      {has("lamMe") && <g><Gian ghe="phu" />
        <Roi who="lam" x={360} y={1680} s={1.6} xep e="neutral" mieng="neutral" mat="mo" nhin={9} dau={5} />
        <Roi who="cau" x={690} y={1600} s={1.3} quy e="sad" mieng="sad" mat="xuong" cui={10} />
        <Roi who="me" x={930} y={1740} s={1.6} quy e="sad" mieng="sad" mat="mo" nhin={-8} />
        <Oi k={0.5} /></g>}
      {/* 10 · chị bán hàng online quỳ giơ điện thoại cho cụ xem clip */}
      {has("chi") && <Hai who="chi" e="neutral" mat="mo" nhin={-6} p={[630, 1440]} lamNhin={8} lamMat="mo" them={<g><DienThoai x={612} y={1360} s={0.42} r={-24} man="clip" /></g>} />}
      {/* 11 · người bệnh gầy quỳ cầm tập giấy, vợ đỡ lưng, nói */}
      {has("benh") && <g><Gian ghe="phu" />
        <Roi who="lam" x={360} y={1660} s={1.58} xep e="sad" mieng="neutral" mat="mo" nhin={7} />
        <Roi who="vo" x={960} y={1740} s={1.55} quy e="sad" mieng="sad" mat="xuong" nhin={-6} t={[830, 1500]} gt={-1} dai={64} />
        <Roi who="benh" x={720} y={1680} s={1.55} quy e="sad" mieng="sad" mat="mo" nhin={-6} o={has("noi") ? noi : 0} tham t={[636, 1540]} p={[724, 1540]} />
        <g transform="translate(680 1540) rotate(-8) scale(0.46)"><rect x={-240} y={-320} width={480} height={640} fill="#F8F6F0" stroke={L} strokeWidth={6} /><rect x={-200} y={-250} width={400} height={30} fill="#2A3A6A" opacity={0.6} />{vach(6).map((_, i) => <rect key={i} x={-200} y={-170 + i * 60} width={360 - (i % 3) * 60} height={16} fill="#8A8A9A" opacity={0.5} />)}<circle cx={120} cy={220} r={50} fill="none" stroke="#C8201C" strokeWidth={8} opacity={0.7} /></g>
        <Roi who="benh" x={720} y={1680} s={1.55} quy chiTay t={[636, 1540]} p={[724, 1540]} />
        <Oi k={0.5} /></g>}
      {/* 11d · hai vợ chồng quỳ trước cụ (cụ ở mép trái): "ngồi chiếu hầu không thay được giường bệnh" */}
      {has("benhVo") && <g><Gian ghe="phu" />
        <Roi who="lam" x={160} y={1700} s={1.6} xep e="sad" mieng="neutral" mat="mo" nhin={9} dau={6} />
        <Roi who="benh" x={620} y={1640} s={1.5} quy e="sad" mieng="sad" mat="mo" nhin={-7} tham />
        <Roi who="vo" x={860} y={1680} s={1.5} quy e="sad" mieng="sad" mat="mo" nhin={-8} t={[700, 1470]} gt={-1} dai={64} />
        <Oi k={0.5} /></g>}
      {/* 11e · cận vợ khóc; cụ ở bên phải, mắt ứa nước mà không đổi lời */}
      {has("voKhoc") && <g><g transform="translate(-100 -900) scale(1.75)"><Gian ghe="phu" /></g>
        <Roi who="vo" x={330} y={1980} s={2.9} quy e="sad" mieng="sad" mat="khoc" nhin={6} cui={6} />
        <Roi who="lam" x={880} y={1960} s={2.9} xep e="sad" mieng="neutral" mat="mo" nhin={-8} dau={-3} />
        <Giot x={880 - 46} y={1960 - 204 * 2.9 + 14} s={1.2} />
        <Quang x={1000} y={900} r={700} k={0.35} c="#FFB060" /><Oi k={0.5} /></g>}
      {/* 12 · hai vợ chồng trẻ hiếm con chắp tay */}
      {has("vcTre") && <g><Gian ghe="phu" />
        <Roi who="lam" x={360} y={1660} s={1.58} xep e="neutral" mieng="neutral" mat="mo" nhin={7} />
        <Roi who="chong" x={700} y={1680} s={1.5} quy e="sad" mieng="sad" mat="xuong" t={[700, 1545]} p={[704, 1545]} gt={-1} gp={1} />
        <Roi who="voTre" x={930} y={1730} s={1.5} quy e="sad" mieng="sad" mat="xuong" t={[930, 1595]} p={[934, 1595]} gt={-1} gp={1} />
        <Oi k={0.5} /></g>}
      {/* 12b · bà cụ bảy mươi run run, chắp tay */}
      {has("baCu") && <Hai who="baCu" e="sad" mat="mo" nhin={-5} t={[796, 1540]} p={[800, 1540]} dau={Math.sin(f / 3) * 1.6} />}
      {/* 12c · anh công chức sơ mi trắng quỳ, kính, muốn lên chức */}
      {has("cong") && <Hai who="cong" e="neutral" mat="mo" nhin={-6} dau={-2} />}
      {/* 12d · người phụ nữ chìa tờ giấy ghi tên thầy; cụ không nhìn tờ giấy */}
      {has("toGiay") && <Hai who="giay" e="neutral" mat="mo" nhin={-6} p={[640, 1500]} lamNhin={5} them={<ToGiayThay x={630} y={1370} s={0.55} r={-14} />} />}
      {/* 14 · cụ đứng dậy định tắt nến ban Cô thì anh lái xe bước xuống, đứng ở bậc cửa không vào (nhìn từ ban thờ ra cửa) */}
      {has("tatNen") && <g><CungCua mua xe xeDen={0.4} />
        <Roi who="samUot" x={540} y={1310} s={1.12} e="sad" mieng="sad" mat="mo" nhin={0} p={[598, 1180]} /><MuBaoHiem x={604} y={1200} s={0.5} />
        <Ghe x={170} y={1960} s={0.98} vai="phu" />
        <g transform="translate(1000 1760)"><path d="M0 0 V-320" stroke="#5A4028" strokeWidth={14} /><path d="M-60 -320 H60" stroke="#5A4028" strokeWidth={10} /><NenDo x={0} y={-330} s={1.1} /></g>
        <Roi who="lam" x={820} y={2060} s={1.9} lung p={[980, 1500]} gp={1} dai={80} />
        <Oi k={0.55} /></g>}
      {/* 14b · cận anh Sâm đứng ở bậc cửa, áo đồng phục ướt vai, mũ bảo hiểm trong tay, nói */}
      {has("samBac") && <g><g transform="translate(-540 -1200) scale(2)"><CungCua mua xe xeDen={0.4} /></g>
        <Roi who="samUot" x={540} y={2260} s={3.2} e="sad" mieng="sad" mat="mo" nhin={-3} o={has("noi") ? noi : 0} p={[760, 2040]} /><MuBaoHiem x={776} y={2100} s={1.3} />
        <Mua k={0.4} o={0.2} /><Oi k={0.5} /></g>}
      {/* 14c · cận anh Sâm ở bậc cửa, cúi nhẹ: "hôm nay giỗ mẹ con" */}
      {has("samBac2") && <g><g transform="translate(-540 -1200) scale(2)"><CungCua mua xe xeDen={0.4} /></g>
        <Roi who="samUot" x={560} y={2260} s={3.2} e="sad" mieng="sad" mat="xuong" nhin={2} cui={5} o={has("noi") ? noi : 0} p={[780, 2040]} /><MuBaoHiem x={796} y={2100} s={1.3} />
        <Mua k={0.4} o={0.2} /><Oi k={0.5} /></g>}
      {/* 15 · anh Sâm bước qua ngưỡng cửa; cái ghế ở tiền cảnh trái, cụ ngồi quay lưng bên phải */}
      {has("buoc") && <g><CungCua mua xe xeDen={0.4} />
        <Roi who="samUot" x={540} y={1300 + len(f, 0, 60, 0, 90)} s={1.14 + len(f, 0, 60, 0, 0.08)} e="neutral" mieng="neutral" mat="mo" nhin={0} p={[600, 1190]} /><MuBaoHiem x={606} y={1206} s={0.5} />
        <Ghe x={170} y={1960} s={0.98} vai="phu" rung={f > 50 && f < 80 ? 1 : 0} />
        <Roi who="lam" x={820} y={2060} s={1.9} lung />
        <Oi k={0.55} /></g>}
      {/* 15c · cụ ngồi nhìn sang cái ghế (ba mươi năm ngồi cạnh nó); anh Sâm đứng ở cửa phía sau */}
      {has("nhinGhe") && <g><Gian ghe="phu" gheSang={0.3} />
        <Roi who="samUot" x={900} y={1480} s={1.1} e="neutral" mieng="neutral" mat="mo" nhin={-6} p={[960, 1360]} /><MuBaoHiem x={964} y={1376} s={0.46} />
        <Roi who="lam" x={430} y={1700} s={1.62} xep e="neutral" mieng="neutral" mat="mo" nhin={-9} dau={-10} />
        <Oi k={0.5} /></g>}
      {/* 15d · cụ quay phắt lại nhìn cái ghế rồi nhìn anh; anh khựng chân giữa cung */}
      {has("quayPhat") && <g><Gian ghe="phu" gheSang={0.2} />
        <Roi who="lam" x={400} y={1660} s={1.58} xep e="surprised" mieng="neutral" mat="to" nhin={f < 70 ? -9 : 9} dau={f < 70 ? -10 : 8} />
        <Roi who="samUot" x={820} y={1800} s={1.7} e="surprised" mieng="neutral" mat="to" nhin={-9} dau={-5} p={[910, 1620]} /><MuBaoHiem x={916} y={1640} s={0.7} />
        <Oi k={0.5} /></g>}
      {/* 15e, 19b, 19d, 19f, 20c · cận anh Sâm nói (đứng trong cung, hoặc ngồi xếp bằng) */}
      {has("sam1") && <g><g transform="translate(-100 -900) scale(1.75)"><Gian ghe="phu" /></g><Roi who="samUot" x={560} y={2260} s={3.2} e="sad" mieng="sad" mat="mo" nhin={-4} o={has("noi") ? noi : 0} p={[800, 2060]} /><MuBaoHiem x={816} y={2120} s={1.3} /><Quang x={1000} y={900} r={700} k={0.35} c="#FFB060" /><Oi k={0.5} /></g>}
      {has("sam2") && <CanNg who="sam" e="sad" mat="mo" nhin={-6} o={has("noi") ? noi : 0} dau={-3} xep />}
      {has("sam3") && <CanNg who="sam" e="sad" mat="xuong" nhin={0} o={has("noi") ? noi : 0} cui={4} xep flipBg x={520} />}
      {has("sam4") && <CanNg who="sam" e="sad" mat="mo" nhin={-7} o={has("noi") ? noi : 0} dau={4} xep />}
      {has("sam5") && <CanNg who="sam" e="sad" mat="mo" nhin={-5} o={has("noi") ? noi : 0} cui={2} xep flipBg x={560} />}
      {/* 16 · cụ đứng dậy đi tới cái ghế, tay đặt lên tấm vải; anh Sâm đứng nhìn */}
      {has("toiGhe") && <g><Gian ghe="phu" gheSang={0.25} />
        <Roi who="lam" x={330} y={1560} s={1.45} e="sad" mieng="neutral" mat="xuong" nhin={-8} dau={-8} t={[232, 1290]} gt={-1} dai={70} />
        <Roi who="samUot" x={800} y={1720} s={1.5} e="sad" mieng="sad" mat="mo" nhin={-9} p={[880, 1560]} /><MuBaoHiem x={886} y={1580} s={0.62} />
        <Oi k={0.5} /></g>}
      {/* 16b · hồi tưởng ba mươi năm trước (sepia): người đàn bà gầy trùm khăn đỏ ngồi trên chính cái ghế ấy, chồng vai u chống tay lên lưng ghế; cụ Lẫm còn trẻ ngồi bên */}
      {has("xuaNgoi") && <g><Gian xua ghe="an" />
        <Ghe x={560} y={1620} s={0.95} vai="khong" xua />
        <Roi who="dieu" x={560} y={1480} s={1.3} quy e="neutral" mieng="neutral" mat="nham" t={[500, 1400]} p={[620, 1400]} gt={-1} gp={1} />
        <KhanPhu x={560} y={1480} s={1.3} quy />
        <GheTruoc x={560} y={1620} s={0.95} xua />
        <Roi who="moc" x={820} y={1700} s={1.45} e="neutral" mieng="neutral" mat="xuong" nhin={-8} t={[630, 1092]} gt={-1} dai={76} />
        <Roi who="lamTre" x={250} y={1680} s={1.4} xep e="neutral" mieng="neutral" mat="mo" nhin={8} />
        <DenDau x={160} y={1180} s={0.9} />
        <Oi k={0.45} /></g>}
      {/* 16c · hồi tưởng (sepia): người chồng làm mộc đặt cái ghế mới đóng vào cung góp lễ, đứng cạnh ghế mặt hở, một tay đặt lên lưng ghế; cụ Lẫm trẻ đứng đón (sửa 25/12: trước ghế che mặt, tay vắt rối) */}
      {has("xuaDong") && <g><Gian xua ghe="an" />
        <Ghe x={590} y={1660} s={0.78} vai="khong" xua />
        <Roi who="moc" x={830} y={1700} s={1.5} e="neutral" mieng="neutral" mat="mo" nhin={-7} dau={-3} t={[662, 1232]} gt={-1} dai={72} />
        <Roi who="lamTre" x={300} y={1680} s={1.5} e="happy" mieng="happy" mat="mo" nhin={7} p={[430, 1460]} gp={1} />
        <DenDau x={160} y={1180} s={0.9} /><Oi k={0.45} /></g>}
      {/* 17b · điềm 2: nến trên ban Cô vụt sáng gấp đôi soi rõ cái ghế rồi nhỏ lại; cụ đứng bên ghế, tay trên mặt ghế đã lật vải */}
      {has("nenVut") && <g><Gian ghe="lat" nenCo={nenVut} gheSang={(nenVut - 1) * 0.9} />
        <Roi who="lam" x={330} y={1560} s={1.45} e="surprised" mieng="neutral" mat={nenVut > 1.5 ? "to" : "mo"} nhin={nenVut > 1.5 ? 9 : -6} dau={nenVut > 1.5 ? 10 : -6} t={[214, 1200]} gt={-1} dai={70} />
        <Roi who="samUot" x={800} y={1720} s={1.5} e="neutral" mieng="neutral" mat="xuong" nhin={-6} p={[880, 1560]} /><MuBaoHiem x={886} y={1580} s={0.62} />
        {nenVut > 1.2 && <Quang x={940} y={1000} r={900} k={(nenVut - 1) * 0.5} c="#FFC070" />}
        <Oi k={0.45} /></g>}
      {/* 17c · cụ phủ lại tấm vải, quay sang bảo anh thắp hương đi */}
      {has("lamQuay") && <g><Gian ghe="phu" gheSang={0.15} />
        <Roi who="lam" x={360} y={1620} s={1.6} e="neutral" mieng="neutral" mat="mo" nhin={9} dau={10} t={[236, 1300]} gt={-1} dai={76} />
        <Roi who="samUot" x={800} y={1760} s={1.6} e="sad" mieng="sad" mat="mo" nhin={-8} p={[890, 1600]} /><MuBaoHiem x={896} y={1620} s={0.66} />
        <Oi k={0.5} /></g>}
      {/* 18 · anh Sâm quỳ trước ban, hai tay nâng ba nén hương cắm vào bát; cụ ngồi lại chiếu nhìn */}
      {has("thapHuong") && <g><Gian ghe="phu" moi />
        <Roi who="lam" x={300} y={1600} s={1.35} xep e="neutral" mieng="neutral" mat="mo" nhin={9} dau={4} />
        <Roi who="sam" x={600} y={1520} s={1.3} quy lung t={[562, 1340]} p={[638, 1340]} gt={-1} gp={1} dai={64} />
        <BaNen x={600} y={1336} s={1} />
        <Oi k={0.5} /></g>}
      {/* 18b · anh lạy xong ngồi im rất lâu: xếp bằng, hai tay trên gối, lưng thẳng; cụ nhìn; ghế sau lưng anh */}
      {has("ngoiIm") && <g><Gian ghe="phu" />
        <Roi who="lam" x={260} y={1620} s={1.35} xep e="neutral" mieng="neutral" mat="mo" nhin={9} dau={5} />
        <Roi who="sam" x={640} y={1660} s={1.55} xep e="neutral" mieng="neutral" mat="nham" t={[536, 1486]} p={[744, 1486]} gt={-1} gp={1} dai={66} />
        <Oi k={0.5} /></g>}
      {/* 19 · cụ và anh ngồi đối diện; giữa hai người là cái ghế */}
      {has("doiDien") && <g><Gian ghe="an" /><Ghe x={540} y={1340} s={0.6} vai="phu" sang={0.2} />
        <Roi who="lam" x={300} y={1620} s={1.4} xep e="neutral" mieng="neutral" mat="mo" nhin={9} dau={4} />
        <Roi who="sam" x={790} y={1640} s={1.42} xep e="sad" mieng="sad" mat="mo" nhin={-9} dau={-3} t={[690, 1476]} p={[890, 1476]} gt={-1} gp={1} dai={64} />
        <Oi k={0.5} /></g>}
      {/* 19e · cụ đặt tay lên ghế: "mẹ con ngồi cái ghế này, con có muốn ngồi không" */}
      {has("lamGhe") && <g><Gian ghe="an" /><Ghe x={420} y={1500} s={0.78} vai="phu" sang={0.25} />
        <Roi who="lam" x={210} y={1640} s={1.5} xep e="neutral" mieng="neutral" mat="mo" nhin={9} dau={4} p={[380, 1070]} gp={1} dai={90} />
        <Roi who="sam" x={820} y={1660} s={1.45} xep e="sad" mieng="sad" mat="mo" nhin={-9} dau={-4} t={[720, 1496]} p={[920, 1496]} gt={-1} gp={1} dai={64} />
        <Oi k={0.5} /></g>}
      {/* 20 · cụ cười hiền, phủ lại tấm vải lên ghế */}
      {has("cuoiPhu") && <g><Gian ghe={f < 36 ? "lat" : "phu"} />
        <Roi who="lam" x={330} y={1560} s={1.45} e="happy" mieng="happy" mat="cuoi" nhin={9} dau={6} t={[224, f < 36 ? 1080 : 1200]} gt={-1} dai={70} />
        <Roi who="sam" x={800} y={1720} s={1.5} e="sad" mieng="neutral" mat="mo" nhin={-9} />
        <Oi k={0.5} /></g>}
      {/* 20b · cận cụ cười hiền: "Thánh không hành ai vì không ra hầu" */}
      {has("lamCuoi") && <CanLam e="happy" mat="mo" nhin={6} dau={3} />}
      {/* 21b · đêm ấy cụ không ngủ: ngồi cạnh cái ghế, cô Quỳnh cầm đèn dầu đứng ở mép hỏi */}
      {has("demQuynh") && <g><Gian ghe="an" /><Ghe x={300} y={1500} s={0.78} vai="phu" sang={0.3} />
        <Roi who="lam" x={120} y={1660} s={1.5} xep e="sad" mieng="neutral" mat="xuong" nhin={-4} p={[270, 1180]} gp={1} dai={90} />
        <Roi who="quynh" x={880} y={1740} s={1.55} e="sad" mieng="neutral" mat="mo" nhin={-9} t={[770, 1520]} gt={-1} /><DenDau x={768} y={1526} s={0.7} />
        <Oi k={0.55} /></g>}
      {/* 22 · ba tháng sau, ban ngày: anh Sâm áo trắng quỳ giữa chiếu, cụ đặt bát nhang nhỏ phủ khăn đỏ lên đầu anh, cô Quỳnh hầu dâng; không khách */}
      {has("le") && <g><Gian ngay ghe="phu" moi />
        <Roi who="quynh" x={860} y={1640} s={1.3} quy e="neutral" mieng="neutral" mat="xuong" nhin={-6} />
        <Roi who="samLe" x={560} y={1600} s={1.35} quy e="neutral" mieng="neutral" mat="nham" />
        <Roi who="lam" x={360} y={1560} s={1.45} e="neutral" mieng="neutral" mat="xuong" nhin={8} dau={8} t={[506, 1230]} p={[616, 1230]} gt={-1} gp={1} dai={74} />
        <BatNhangKhan x={560} y={1232} s={0.95} />
        <Roi who="lam" x={360} y={1560} s={1.45} chiTay t={[506, 1230]} p={[616, 1230]} gt={-1} gp={1} dai={74} />
        <Oi k={0.3} /></g>}
      {/* 23 · lễ xong anh đứng cạnh cái ghế, chạm tay vào tấm vải rồi rụt lại; cụ gật */}
      {has("chamVai") && (() => { const k = f < 40 ? len(f, 0, 40, 0, 1) : f < 70 ? 1 : len(f, 70, 110, 1, 0); const tay: P2 = [480 + (360 - 480) * k, 1420 + (1330 - 1420) * k]; return <g><Gian ngay ghe="an" /><Ghe x={320} y={1500} s={0.8} vai="phu" />
        <Roi who="samLe" x={560} y={1660} s={1.55} e="sad" mieng="neutral" mat="xuong" nhin={-8} dau={-6} t={tay} gt={-1} dai={70} />
        <Roi who="lam" x={880} y={1660} s={1.4} xep e="happy" mieng="neutral" mat="mo" nhin={-8} cui={gat} />
        <Oi k={0.3} /></g>; })()}
      {/* 23b · cận cụ gật: "anh sẽ ngồi, hoặc không, tôi không bảo" */}
      {has("gat") && <g><g transform="translate(-100 -900) scale(1.75)"><Gian ngay ghe="phu" /></g><Roi who="lam" x={540} y={1930} s={3} xep e="happy" mieng="neutral" mat="mo" nhin={-6} cui={gat * 1.4} /><Oi k={0.3} /></g>}
    </g>
  );
};

export const CUNG_BG: Record<string, BgTap> = {
  muoiNguoiCung: {
    label: "Trong cung đền chân đồi (dựng): ban thờ son, cái ghế gỗ mộc phủ vải bạc màu cạnh cung bên trái, ban Cô nến đỏ bên phải, chiếu hoa (cụ ngồi x≈420 y≈1560, người xin quỳ x≈760 y≈1600)",
    variants: { bia: "bìa: cụ đẩy phong bì, chủ thầu quỳ, ghế phủ vải", mo: "cảnh 1 như bìa", cho: "nhìn ra cửa: cụ quay lưng, chín người ở hiên", tiep: "cụ ngồi một mình, chiếu trống", ngay: "ban ngày nắng xiên, cung vắng, ghế", gai: "cô gái thất tình quỳ", lam1: "cận cụ hỏi", lam2: "cận cụ bảo (nghiêng)", lam3: "cận cụ bảo chị", lam4: "cận cụ nói với người bệnh", lam5: "cận cụ quay lại hỏi tên mẹ", lam6: "cận cụ hỏi anh Sâm", lam7: "cận cụ hỏi: mẹ con tên gì", lam8: "cận cụ: ai phán thì về hỏi người ấy", nhinGhe: "cụ ngồi nhìn sang ghế, anh đứng sau", lamNgay: "cận cụ ban ngày trên chiếu", gaiLac: "cận cô gái lắc đầu", gai2: "cận cô gái nghẹn hỏi", gaiRa: "cô gái đứng nhìn ghế rồi ra", thau: "chủ thầu quỳ, phong bì", thauCui: "chủ thầu cúi đầu", cauMe: "cậu trai thu lu, mẹ chỉ tay", meNoi: "cận mẹ nói, chỉ vào con", cauLac: "cận cậu lắc đầu", lamMe: "cụ bảo mẹ cậu", chi: "chị online giơ điện thoại clip", benh: "người bệnh cầm giấy, vợ đỡ lưng", benhVo: "hai vợ chồng quỳ trước cụ", voKhoc: "vợ khóc, cụ ứa nước mắt", vcTre: "vợ chồng trẻ chắp tay", baCu: "bà cụ bảy mươi run", cong: "anh công chức", toGiay: "chị chìa tờ giấy tên thầy", tatNen: "cụ định tắt nến, anh xe ôm đứng bậc cửa", samBac: "cận anh Sâm ở bậc cửa ướt vai", samBac2: "cận anh Sâm cúi nhẹ: giỗ mẹ", buoc: "anh bước qua ngưỡng, ghế tiền cảnh", quayPhat: "cụ quay phắt nhìn ghế rồi nhìn anh", sam1: "cận anh Sâm đứng nói tên mẹ", sam2: "cận anh ngồi: chạy qua cổng đền chậm lại", sam3: "cận anh: không nghe văn bao giờ", sam4: "cận anh: con không biết hầu", sam5: "cận anh: con phải lo bao nhiêu", toiGhe: "cụ đi tới ghế, tay đặt lên vải", xuaNgoi: "hồi tưởng: bà Diệu trùm khăn ngồi ghế, chồng chống tay", xuaDong: "hồi tưởng: chồng bê ghế vào cung", nenVut: "điềm 2: nến ban Cô vụt sáng soi ghế", lamQuay: "cụ quay sang bảo anh thắp hương", thapHuong: "anh quỳ cắm ba nén hương", ngoiIm: "anh ngồi im, tay trên gối, lưng thẳng", doiDien: "hai người đối diện, ghế ở giữa", lamGhe: "cụ đặt tay lên ghế hỏi", cuoiPhu: "cụ cười phủ lại vải", lamCuoi: "cận cụ cười hiền", demQuynh: "đêm, cụ cạnh ghế, Quỳnh cầm đèn", le: "lễ đội bát nhang, ban ngày", chamVai: "anh chạm vải rồi rụt tay, cụ gật", gat: "cận cụ gật", noi: "người chính mở miệng theo giọng" },
    render: (v) => <CungBg variant={v} />,
  },
};
