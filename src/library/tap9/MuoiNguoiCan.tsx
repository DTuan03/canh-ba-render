import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BatNhangKhan, DenNgoai, DiaXoi, DienThoai, Doi, Ghe, GheTruoc, Gian, GiayBV, NenDo, Oi, PhongBiDay, Quang, Tay, Troi, useHas } from "./MuoiNguoiChung";
import { DA_LAM, DA_QUYNH, KhanPhu, L, len, NAU, NAU_Q, Roi, useNoi, vach } from "./MuoiNguoiNguoi";

/* ẢNH CẬN tập "Mười người, một cái ghế": cái ghế gỗ mộc phủ vải bạc màu (vật chứng), điện thoại (bài chia sẻ, clip, bình luận), phong bì dày, giấy bệnh viện, bát nhang phủ khăn đỏ, đĩa xôi.
 * Ghế cận: gốc (540, 1800) s 1.6 → mặt ghế y≈1480, đỉnh lưng y≈900. Tay người vào từ mép khung (Tay). Phụ đề để captionTop 1730 khi vật nằm thấp. */
/** nền cung mờ sau vật cận; ngay = ban ngày; k = tối thêm */
const NenCung: React.FC<{ ngay?: boolean; xua?: boolean; k?: number; dx?: number }> = ({ ngay, xua, k = 0.3, dx = -400 }) => <g><g transform={`translate(${dx} -1100) scale(1.9)`}><Gian ghe="an" ngay={ngay} xua={xua} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#0E0A14" opacity={k} /></g>;
/** cái ghế cận: vai trạng thái vải, sang quầng nến, rung, ngay */
const GheCan: React.FC<{ vai?: "phu" | "lat" | "khong"; sang?: number; rung?: number; ngay?: boolean; xua?: boolean; k?: number; nen?: number }> = ({ vai = "phu", sang = 0, rung = 0, ngay, xua, k, nen = 1 }) => <g>
  <NenCung ngay={ngay} xua={xua} k={k ?? (ngay ? 0.1 : 0.3)} />
  {!ngay && <g transform="translate(900 1760)"><path d="M0 0 V-300" stroke="#5A4028" strokeWidth={14} /><path d="M-60 -300 H60" stroke="#5A4028" strokeWidth={10} /><NenDo x={0} y={-310} s={1.1} k={nen} /></g>}
  <Ghe x={540} y={1800} s={1.6} vai={vai} sang={sang} rung={rung} xua={xua} />
  {ngay && <path d="M-300 300 L700 1400 L1380 2300 H-300Z" fill="#FFF2C8" opacity={0.12} />}
</g>;

const CanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Can", variant);
  const keu = f > 30 && f < 62 ? 1.4 : 0;
  return (
    <g>
      {/* 2d · cái ghế cận, đêm, nến mờ: "ba mươi năm không ai ngồi" */}
      {has("gheDem") && <g><GheCan vai="phu" sang={0.15} /><Oi k={0.55} /></g>}
      {/* 4c · cái ghế cận ban ngày, nắng xiên */}
      {has("gheNgay") && <g><GheCan vai="phu" ngay /><Oi k={0.3} /></g>}
      {/* 20d · ghế cận đêm, quầng nến ấm: "mẹ con đã trả bằng cái ghế rồi" */}
      {has("gheNen") && <g><GheCan vai="phu" sang={0.45} /><Oi k={0.5} /></g>}
      {/* 21c · ghế im, góc thấp hơn: "cái ghế không kêu cho chín người kia" */}
      {has("gheIm") && <g><NenCung k={0.35} dx={-300} /><Ghe x={500} y={1900} s={1.75} vai="phu" sang={0.2} flip /><Oi k={0.55} /></g>}
      {/* 23c · ghế ban ngày, quầng nắng: "ghế có người rồi" */}
      {has("gheCoNguoi") && <g><GheCan vai="phu" ngay sang={0.3} /><Quang x={540} y={1400} r={500} k={0.3} c="#FFE0A0" /><Oi k={0.3} /></g>}
      {/* 15b · điềm 1: cái ghế kêu răng rắc, rung một tiếng, nến lay */}
      {has("gheKeu") && <g><GheCan vai="phu" sang={0.25} rung={keu} nen={keu > 0 ? 1.25 : 1} />
        {keu > 0 && [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b], i) => <path key={i} d={`M${540 + a * 300} ${1300 + b * 120} l${a * 40} ${b * 30} M${540 + a * 330} ${1300 + b * 60} l${a * 44} ${b * 10}`} stroke="#F4E8D0" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
        <Oi k={0.55} /></g>}
      {/* 17 · điềm 3: cụ lật tấm vải, tay sờ mặt ghế (gỗ mòn ấm) */}
      {has("soGhe") && <g><GheCan vai="lat" sang={0.3} />
        <Tay x={600 + len(f, 0, 50, 60, 0)} y={1470 + len(f, 0, 50, 40, 0)} s={1.5} r={-118} da={DA_LAM} ao={NAU} gay />
        <Oi k={0.5} /></g>}
      {/* 5 · điện thoại cô Quỳnh: bài chia sẻ dài, ảnh cổng đền chụp lén, dòng "thầy già ở đây xem căn chuẩn lắm, không lấy tiền" */}
      {has("dt1") && <g><NenCung ngay k={0.45} />
        <Tay x={560} y={1560} s={1.7} r={8} da={DA_QUYNH} ao={NAU_Q} />
        <DienThoai x={540} y={1000} s={2} r={-5} man="bai" ngon={DA_QUYNH} />
        <Oi k={0.4} /></g>}
      {/* 5c · cận cô Quỳnh cầm điện thoại, nói với cụ (ngoài sân ban ngày) */}
      {has("quynhNoi") && <g><Troi g="ngay" y={900} mx={200} my={200} /><Doi y={760} g="ngay" /><rect x={-300} y={960} width={1680} height={1400} fill="#8A8478" /><g transform="translate(-700 -900) scale(2)"><DenNgoai x0={40} y0={-80} s={1} g="ngay" /></g>
        <Roi who="quynh" x={540} y={2260} s={3.2} e="neutral" mieng="neutral" mat="mo" nhin={-5} dau={-3} o={has("noi") ? noi : 0} p={[820, 1760]} gp={1} dai={80} />
        <DienThoai x={840} y={1660} s={0.5} r={-20} man="bai" sang={false} />
        <Roi who="quynh" x={540} y={2260} s={3.2} chiTay p={[820, 1760]} gp={1} dai={80} />
        <Oi k={0.3} /></g>}
      {/* 10b · điện thoại chị bán hàng online: clip bạn hầu áo xanh, lộc đầy, khách đông */}
      {has("clip") && <g><NenCung k={0.4} />
        <Tay x={560} y={1580} s={1.7} r={6} da="#F0CBAE" ao="#B8242E" />
        <DienThoai x={540} y={1000} s={2} r={-4} man="clip" ngon="#F0CBAE" />
        <Oi k={0.45} /></g>}
      {/* 8b · cái phong bì dày trên chiếu, tay cụ đẩy lại về phía người đưa */}
      {has("phongBi") && <g><NenCung k={0.35} dx={-600} />
        <path d="M-300 1100 Q540 1060 1380 1100 V2300 H-300Z" fill="#D8BC7A" />{vach(14).map((_, i) => <path key={i} d={`M-300 ${1140 + i * 80} Q540 ${1120 + i * 80} 1380 ${1140 + i * 80}`} stroke="#B8302A" strokeWidth={3} fill="none" opacity={0.5} />)}{vach(7).map((_, i) => <path key={i} d={`M${-200 + i * 240} 1100 L${-320 + i * 280} 2300`} stroke="#B8302A" strokeWidth={2} opacity={0.35} />)}
        <PhongBiDay x={600 + len(f, 10, 60, 0, 120)} y={1420} s={1.5} r={-8} />
        <Tay x={380 + len(f, 10, 60, 0, 120)} y={1480} s={1.5} r={70} da={DA_LAM} ao={NAU} gay />
        <Quang x={300} y={600} r={700} k={0.3} c="#FFB060" /><Oi k={0.5} /></g>}
      {/* 11b · tập giấy bệnh viện trong tay cụ (giấy ra viện, dấu đỏ) */}
      {has("giay") && <g><NenCung k={0.4} />
        <GiayBV x={540} y={1040} s={1.3} r={-3} />
        <Tay x={250} y={1300} s={1.4} r={28} da={DA_LAM} ao={NAU} gay /><Tay x={830} y={1300} s={1.4} r={-28} da={DA_LAM} ao={NAU} gay />
        <Quang x={540} y={500} r={700} k={0.3} c="#FFB060" /><Oi k={0.5} /></g>}
      {/* 16d · hồi tưởng (sepia): cận bà Diệu trùm khăn đỏ ngồi trên chính cái ghế, chồng chống tay lên lưng ghế */}
      {has("xuaHau") && <g><NenCung xua k={0.3} />
        <Ghe x={540} y={1960} s={1.55} vai="khong" xua />
        <Roi who="dieu" x={540} y={1650} s={2.2} quy e="neutral" mieng="neutral" mat="nham" t={[430, 1500]} p={[650, 1500]} gt={-1} gp={1} />
        <KhanPhu x={540} y={1650} s={2.2} quy />
        <GheTruoc x={540} y={1960} s={1.55} xua />
        <Quang x={300} y={700} r={600} k={0.35} c="#FFC070" /><Oi k={0.45} /></g>}
      {/* 22b · cận bát nhang nhỏ phủ khăn đỏ trên đầu anh Sâm, hai tay cụ giữ */}
      {has("batNhang") && <g><NenCung ngay k={0.15} />
        <Roi who="samLe" x={540} y={2120} s={3} quy e="neutral" mieng="neutral" mat="nham" />
        <BatNhangKhan x={540} y={1210} s={1.5} />
        <Tay x={400} y={1130} s={1.4} r={110} da={DA_LAM} ao={NAU} gay /><Tay x={680} y={1130} s={1.4} r={-110} da={DA_LAM} ao={NAU} gay />
        <Oi k={0.3} /></g>}
      {/* 22c · lộc: một đĩa xôi trắng trên mâm, cạnh chén nước, bó hoa cúc; ban ngày */}
      {has("xoi") && <g><NenCung ngay k={0.15} dx={-600} />
        <path d="M-300 1200 Q540 1160 1380 1200 V2300 H-300Z" fill="#D8BC7A" />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1240 + i * 90} Q540 ${1220 + i * 90} 1380 ${1240 + i * 90}`} stroke="#B8302A" strokeWidth={3} fill="none" opacity={0.5} />)}
        <ellipse cx={540} cy={1500} rx={420} ry={110} fill="#B8862E" stroke={L} strokeWidth={6} /><ellipse cx={540} cy={1470} rx={420} ry={110} fill="#D8A840" stroke={L} strokeWidth={6} />
        <DiaXoi x={540} y={1440} s={2} />
        <g transform="translate(880 1420)"><path d="M-30 0 Q-36 -50 -14 -70 H14 Q36 -50 30 0Z" fill="#F4F2EA" stroke={L} strokeWidth={4} /><ellipse cy={-70} rx={14} ry={5} fill="#9AB8D0" /></g>
        <g transform="translate(200 1410)"><path d="M-30 0 Q-44 -70 -16 -110 H16 Q44 -70 30 0Z" fill="#3A6A9A" stroke={L} strokeWidth={4} />{[[-14, -170], [10, -186], [0, -206], [-22, -200], [18, -160]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={16} fill={["#F2C23C", "#E8A020", "#F2C23C", "#F4D04A", "#E8A020"][i]} stroke={L} strokeWidth={2.4} />)}{[-6, 4].map((c) => <path key={c} d={`M${c} -110 V-160`} stroke="#3A7A3A" strokeWidth={4} />)}</g>
        <path d="M-300 300 L700 1300 L1380 2300 H-300Z" fill="#FFF2C8" opacity={0.14} /><Oi k={0.3} /></g>}
      {/* 24 · điện thoại cô Quỳnh: dưới bài chia sẻ, bình luận mới "Lên rồi, thầy già bảo không có căn, mất công một đêm." */}
      {has("dt2") && <g><NenCung ngay k={0.4} />
        <Tay x={560} y={1560} s={1.7} r={8} da={DA_QUYNH} ao={NAU_Q} />
        <DienThoai x={540} y={1000} s={2} r={3} man="binhluan" ngon={DA_QUYNH} />
        <Oi k={0.4} /></g>}
      {/* 24b · cận cô Quỳnh cười, cất máy vào túi áo */}
      {has("quynhCuoi") && <g><NenCung ngay k={0.1} dx={-200} />
        <Roi who="quynh" x={540} y={2260} s={3.2} e="happy" mieng="happy" mat="cuoi" nhin={6} dau={4} p={[740, 1900 + len(f, 0, 40, -120, 0)]} gp={1} dai={80} />
        <DienThoai x={760} y={1800 + len(f, 0, 40, -120, 0)} s={0.5} r={-10} man="bai" sang={false} />
        <Roi who="quynh" x={540} y={2260} s={3.2} chiTay p={[740, 1900 + len(f, 0, 40, -120, 0)]} gp={1} dai={80} />
        <Oi k={0.3} /></g>}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  muoiNguoiCan: {
    label: "Ảnh cận tập Mười người, một cái ghế: cái ghế gỗ mộc phủ vải (gốc 540,1800 s1.6), điện thoại, phong bì, giấy bệnh viện, bát nhang khăn đỏ, đĩa xôi (phụ đề captionTop 1730 với vật thấp)",
    variants: { gheDem: "ghế cận đêm, nến mờ", gheNgay: "ghế cận ban ngày", gheNen: "ghế cận đêm, quầng nến ấm", gheIm: "ghế im, góc thấp", gheCoNguoi: "ghế ban ngày, quầng nắng", gheKeu: "điềm 1: ghế rung, kêu", soGhe: "tay cụ sờ mặt ghế đã lật vải", dt1: "điện thoại: bài chia sẻ", quynhNoi: "cận cô Quỳnh cầm điện thoại nói", clip: "điện thoại: clip bạn hầu áo xanh", phongBi: "phong bì dày trên chiếu, tay đẩy lại", giay: "giấy bệnh viện trong tay cụ", xuaHau: "hồi tưởng: bà Diệu trùm khăn ngồi ghế", batNhang: "bát nhang khăn đỏ trên đầu anh Sâm", xoi: "đĩa xôi lộc", dt2: "điện thoại: bình luận mới", quynhCuoi: "cô Quỳnh cười cất máy", noi: "người chính mở miệng theo giọng" },
    render: (v) => <CanBg variant={v} />,
  },
};
export const _k = { Troi, Doi, DenNgoai };
