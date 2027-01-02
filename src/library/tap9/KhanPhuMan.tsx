import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BinhLuan, type BL, Chu, ClipAo, ClipBuong, CotNut, KhungMan, Quang, soLuot, ThanhTren, useHas, vach } from "./KhanPhuChung";
import { DO_KHAN, L, len } from "./KhanPhuNguoi";

/* MÀN HÌNH ĐIỆN THOẠI TOÀN KHUNG (tự vẽ, KHÔNG LOGO, không tên ứng dụng): kênh mạng là dựng.
 * Tên tài khoản trong hình: nhi.ngg (Nhi), các tài khoản bình luận đặt tên thường (hoa.lee, minhquan88, thuhuong_nd, bachthanhdong, anchi, meo.map, hanoi.nite, cungvan.tre, ngocbich.92, tramy, loan.ng, an.pham). */
const KHEN: BL[] = [["hoa.lee", "xinh quá trời", "#E8A0B0"], ["minhquan88", "chuyển cảnh đỉnh thật", "#8AB8E8"], ["meo.map", "nhạc này tên gì v", "#A8D8A0"], ["anchi", "khăn thật luôn á?", "#E8C870"], ["tramy", "xoay đẹp quá", "#C8A8E8"]];
const CHUI: BL[] = [["bachthanhdong", "khăn phủ diện mà đem đùa à", "#8A7A6A"], ["thuhuong_nd", "Thánh chưa về thì không được hở mặt", "#B86A5A"], ["cungvan.tre", "phỉ báng", "#6A6A8A"], ["hanoi.nite", "bà mày biết thì sao", "#5A8A7A"], ["loan.ng", "đùa gì không đùa, đùa cái này", "#C8907A"], ["ngocbich.92", "xóa đi em ơi", "#8AA0C8"]];
const KE: BL[] = [["thuhuong_nd", "bà tôi cũng hay bảo thế", "#B86A5A"], ["an.pham", "mẹ tôi hầu ba mươi năm, chưa bao giờ dạy tôi", "#7A9AB8"], ["loan.ng", "xem mà khóc", "#C8907A"], ["meo.map", "bà đội cho cháu, nhẹ thế", "#A8D8A0"], ["bachthanhdong", "đúng là phủ kín, chờ. cảm ơn bà", "#8A7A6A"], ["ngocbich.92", "bà ngoại mình mất rồi, mình chưa hỏi bà câu nào", "#8AA0C8"]];
const laChui = (t: string) => /phỉ báng|đùa|hở mặt|bà mày|xóa đi/.test(t);
/** chân clip: tên tài khoản, lời tựa, dòng nhạc */
const ChanClip: React.FC<{ ten: string; loi: string; nhac: string }> = ({ ten, loi, nhac }) => <g><Chu x={130} y={1560} s={32} c="#FFF" b={900}>@{ten}</Chu><Chu x={130} y={1616} s={30} c="#F2F2F6" b={600} w={loi.length > 28 ? 640 : undefined}>{loi}</Chu><g transform="translate(130 1690)"><circle r={16} fill="none" stroke="#FFF" strokeWidth={3} /><path d="M-4 -8 V6 M4 -10 V4" stroke="#FFF" strokeWidth={3} /><Chu x={34} y={10} s={26} c="#E8E8EE" b={600}>{nhac}</Chu></g></g>;
/** thanh tiến trình phát (trangTu..trangDen: đoạn trắng xóa, 0..1) */
const TienTrinh: React.FC<{ t: number; trangTu?: number; trangDen?: number }> = ({ t, trangTu, trangDen }) => <g><rect x={130} y={1770} width={820} height={8} rx={4} fill="#5A5A66" />{trangTu != null && trangDen != null && <rect x={130 + 820 * trangTu} y={1764} width={820 * (trangDen - trangTu)} height={20} rx={4} fill="#FFF" />}<rect x={130} y={1770} width={820 * t} height={8} rx={4} fill="#FF3A5A" /><circle cx={130 + 820 * t} cy={1774} r={12} fill="#FFF" /></g>;
/** ô clip nhỏ trong lưới trend: cô gái trùm khăn đỏ, nền màu */
const OClip: React.FC<{ x: number; y: number; nen: string; luot: string; i: number }> = ({ x, y, nen, luot, i }) => { const f = useCurrentFrame(), g = Math.sin(f / 9 + i) * 12; return <g transform={`translate(${x} ${y})`}><rect width={420} height={560} rx={16} fill={nen} /><g transform={`translate(210 420) rotate(${g}) scale(0.9)`}><path d="M-60 0 L-50 -180 Q0 -200 50 -180 L60 0Z" fill={["#C8788A", "#5A7AA8", "#E8C050", "#7A9A6A", "#B86A9A", "#6AA0B8"][i % 6]} stroke={L} strokeWidth={3} /><path d="M-50 -170 L-120 -100 M50 -170 L120 -110" stroke={["#C8788A", "#5A7AA8", "#E8C050", "#7A9A6A", "#B86A9A", "#6AA0B8"][i % 6]} strokeWidth={16} strokeLinecap="round" /><path d="M-46 -186 Q-44 -272 0 -276 Q44 -272 46 -186 Q0 -178 -46 -186Z" fill={DO_KHAN} stroke={L} strokeWidth={3} /><path d="M-40 -222 Q0 -216 40 -222 L40 -234 Q0 -240 -40 -234Z" fill="#F0C8A8" /><ellipse cx={-14} cy={-228} rx={5} ry={4} fill={L} /><ellipse cx={14} cy={-228} rx={5} ry={4} fill={L} /><path d="M-46 -186 Q-50 -130 -70 -70 Q0 -50 70 -70 Q50 -130 46 -186 Q0 -176 -46 -186Z" fill={DO_KHAN} stroke={L} strokeWidth={3} /></g><path d="M20 520 l14 -10 v20Z" fill="#FFF" /><Chu x={44} y={530} s={24} c="#FFF" b={800}>{luot}</Chu></g>; };

const ManBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 4 · lưới clip trend: nhiều người trẻ trùm khăn đỏ xoay, mỗi ô một nền; nhãn "Xu hướng" */}
      {has("trend") && <KhungMan><ThanhTren /><Chu x={130} y={300} s={40} c="#FFF" b={900}>Xu hướng</Chu><Chu x={130} y={350} s={28} c="#A0A0AC" b={600}>hóa thân giá Cô · 48,2 N video</Chu>
        {vach(6).map((_, i) => <OClip key={i} x={110 + (i % 2) * 440} y={400 + Math.floor(i / 2) * 580 - (f * 1.5) % 580} nen={["#3A2A4A", "#2A3A4A", "#4A3A2A", "#2A4A3A", "#4A2A3A", "#2A2A4A"][i]} luot={["312 N", "1,2 Tr", "88 N", "540 N", "2,4 Tr", "97 N"][i]} i={i} />)}
        <rect x={90} y={100} width={900} height={300} fill="#101218" /><Chu x={130} y={300} s={40} c="#FFF" b={900}>Xu hướng</Chu><Chu x={130} y={350} s={28} c="#A0A0AC" b={600}>hóa thân giá Cô · 48,2 N video</Chu></KhungMan>}
      {/* 2 · clip bờ ao toàn màn: Nhi trùm khăn hở mắt xoay; cột nút, 1,8 Tr lượt xem; bình luận chạy góc dưới */}
      {(has("clip1") || has("ghim")) && !has("ghimGan") && <KhungMan><ClipAo x={540} y={960} s={1.8} /><rect x={90} y={1300} width={900} height={520} fill="#000" opacity={0.35} /><ThanhTren />
        <CotNut x={900} y={1100} tim="214 N" bl="12,8 N" cs="31 N" s={0.9} />
        <ChanClip ten="nhi.ngg" loi="Khăn thật của bà mình nha" nhac="nhạc văn remix · trống điện tử" />
        <g transform="translate(130 1460)"><path d="M0 0 l14 -10 v20Z" fill="#FFF" /><Chu x={30} y={10} s={30} c="#FFF" b={800}>1,8 Tr lượt xem</Chu></g>
        {has("clip1") && <BinhLuan x={130} y={720} w={620} ds={[...KHEN, ...CHUI.slice(0, 3)]} toc={1.6} cao={560} nhan={laChui} />}
        {has("ghim") && <g><rect x={110} y={1240} width={860} height={200} rx={20} fill="#1A1C24" opacity={0.92} stroke="#5A5A66" strokeWidth={2} /><g transform="translate(140 1270)"><path d="M0 0 l16 16 l-6 6 l-10 -10 l-10 10 l-6 -6Z" fill="#FFD040" /><Chu x={28} y={14} s={22} c="#FFD040" b={800}>Đã ghim · Tác giả</Chu></g><circle cx={170} cy={1350} r={28} fill="#C8788A" /><Chu x={214} y={1340} s={24} c="#A0A0AC" b={800}>nhi.ngg</Chu><Chu x={214} y={1378} s={28} c="#FFF" b={700}>Mình đội ngược. Bà mình đã sửa.</Chu><Chu x={214} y={1416} s={28} c="#FFF" b={700} w={700}>Cảm ơn mọi người đã chửi mình đúng chỗ.</Chu></g>}
      </KhungMan>}
      {/* 2b · bảng bình luận trượt lên che nửa dưới clip: khen rồi chửi "phỉ báng" */}
      {has("binhLuan") && <KhungMan><ClipAo x={540} y={700} s={1.8} /><rect x={90} y={100} width={900} height={1720} fill="#000" opacity={0.3} />
        <rect x={90} y={820} width={900} height={1000} rx={40} fill="#16181E" /><rect x={500} y={840} width={80} height={8} rx={4} fill="#5A5A66" /><Chu x={540} y={910} s={30} c="#FFF" a="middle" b={800}>12.812 bình luận</Chu>
        <BinhLuan x={130} y={940} w={820} ds={[...KHEN.slice(0, 2), ...CHUI]} toc={1.4} cao={760} nhan={laChui} />
        <rect x={110} y={1720} width={860} height={70} rx={35} fill="#2A2C34" /><Chu x={150} y={1766} s={26} c="#8A8A96" b={600}>Thêm bình luận…</Chu></KhungMan>}
      {/* 7b · số lượt xem nhảy: 10 N → 100 N → 1 Tr → 1,8 Tr; bình luận cuộn, nửa sau bắt đầu chửi */}
      {has("nhay") && (() => { const n = len(f, 0, 150, 10000, 1800000), so = soLuot(n); return <KhungMan><ClipAo x={540} y={700} s={1.8} xoay={false} /><rect x={90} y={100} width={900} height={1720} fill="#000" opacity={0.45} /><ThanhTren />
        <rect x={160} y={360} width={760} height={300} rx={30} fill="#16181E" opacity={0.92} stroke="#3A3A46" strokeWidth={3} /><Chu x={540} y={430} s={30} c="#A0A0AC" a="middle" b={700}>LƯỢT XEM</Chu><Chu x={540} y={560} s={110} c="#FFF" a="middle" b={900}>{so}</Chu><path d="M740 520 l30 -40 l30 40" stroke="#5AE88A" strokeWidth={8} fill="none" /><Chu x={540} y={630} s={26} c="#5AE88A" a="middle" b={700}>+{Math.round(len(f, 0, 150, 120, 9800))} / phút</Chu>
        <BinhLuan x={130} y={720} w={820} ds={[...KHEN, ...CHUI]} toc={2.2} cao={1000} nhan={laChui} />
      </KhungMan>; })()}
      {/* 16 · máy Khương đang quay: bà đặt khăn lên đầu cháu, rồi TRẮNG XÓA ba giây, rồi về bình thường */}
      {has("trang") && !has("trangSau") && (() => { const tr = f < 70 ? 0 : f < 80 ? (f - 70) / 10 : f < 160 ? 1 : f < 170 ? 1 - (f - 160) / 10 : 0; return <KhungMan><ClipBuong x={540} y={960} s={1.8} trang={tr} khan={f > 100 ? "dau" : "tren"} /><ThanhTren />
        <circle cx={150} cy={300} r={14} fill={Math.floor(f / 15) % 2 ? "#FF2A2A" : "#8A1A1A"} /><Chu x={180} y={312} s={32} c={tr > 0.5 ? "#888" : "#FFF"} b={800}>REC</Chu><Chu x={940} y={312} s={32} c={tr > 0.5 ? "#888" : "#FFF"} b={700} a="end">00:{String(Math.floor(f / 30) + 8).padStart(2, "0")}</Chu>
        <circle cx={540} cy={1700} r={60} fill="none" stroke={tr > 0.5 ? "#AAA" : "#FFF"} strokeWidth={6} /><circle cx={540} cy={1700} r={40} fill="#FF3A2A" />
        {tr > 0.5 && <Quang x={540} y={960} r={900} k={0.6} c="#FFFFFF" />}
      </KhungMan>; })()}
      {/* 16b · xem lại clip: hình rõ trước và sau; thanh tiến trình có một đoạn trắng ba giây ở giữa */}
      {has("trangSau") && (() => { const t = (f % 240) / 240, trong = t > 0.42 && t < 0.56; return <KhungMan><ClipBuong x={540} y={960} s={1.8} trang={trong ? 1 : 0} khan="dau" /><ThanhTren /><Chu x={540} y={310} s={30} c="#FFF" a="middle" b={700}>Xem lại · lần quay thứ hai</Chu>
        <TienTrinh t={t} trangTu={0.42} trangDen={0.56} /><Chu x={130} y={1740} s={24} c="#A0A0AC" b={600}>00:{String(Math.floor(t * 48)).padStart(2, "0")}</Chu><Chu x={950} y={1740} s={24} c="#A0A0AC" b={600} a="end">00:48</Chu>
        <g transform="translate(540 1500)"><rect x={-150} y={-30} width={300} height={56} rx={28} fill="#FFF" opacity={0.9} /><Chu x={0} y={10} s={24} c="#1A1A22" a="middle" b={800}>trắng 3 giây</Chu><path d="M0 26 l-12 24 h24Z" fill="#FFF" opacity={0.9} /></g>
      </KhungMan>; })()}
      {/* 17 · clip thứ hai toàn màn: bà (mặt khuất) đặt khăn lên đầu cháu; 208 N lượt xem; bình luận kể */}
      {has("clip2") && !has("clip2Bl") && !has("clip2Gan") && <KhungMan><ClipBuong x={540} y={960} s={1.8} khan="dau" /><rect x={90} y={1300} width={900} height={520} fill="#000" opacity={0.35} /><ThanhTren />
        <CotNut x={900} y={1100} tim="41 N" bl="6,3 N" cs="9,8 N" s={0.9} />
        <ChanClip ten="nhi.ngg" loi="Bà dạy mình đội lại. Không nhạc." nhac="âm thanh gốc · không nhạc" />
        <g transform="translate(130 1460)"><path d="M0 0 l14 -10 v20Z" fill="#FFF" /><Chu x={30} y={10} s={30} c="#FFF" b={800}>208 N lượt xem</Chu></g>
        <BinhLuan x={130} y={720} w={620} ds={KE} toc={1.4} cao={560} />
      </KhungMan>}
      {/* 17b · bảng bình luận clip hai: không ai chửi, người ta kể về bà mình, mẹ mình */}
      {has("clip2Bl") && <KhungMan><ClipBuong x={540} y={700} s={1.8} khan="dau" /><rect x={90} y={100} width={900} height={1720} fill="#000" opacity={0.3} />
        <rect x={90} y={820} width={900} height={1000} rx={40} fill="#16181E" /><rect x={500} y={840} width={80} height={8} rx={4} fill="#5A5A66" /><Chu x={540} y={910} s={30} c="#FFF" a="middle" b={800}>6.318 bình luận</Chu>
        <BinhLuan x={130} y={940} w={820} ds={KE} toc={1.2} cao={760} />
        <rect x={110} y={1720} width={860} height={70} rx={35} fill="#2A2C34" /><Chu x={150} y={1766} s={26} c="#8A8A96" b={600}>Thêm bình luận…</Chu></KhungMan>}
      {/* 17c · một bình luận phóng to: "mẹ tôi hầu ba mươi năm, chưa bao giờ dạy tôi" */}
      {has("clip2Gan") && <KhungMan><rect x={90} y={100} width={900} height={1720} fill="#16181E" />
        {[["thuhuong_nd", "bà tôi cũng hay bảo thế", "#B86A5A", 420], ["an.pham", "", "#7A9AB8", 760], ["loan.ng", "xem mà khóc", "#C8907A", 1300]].map(([ten, loi, c, y], i) => <g key={i} transform={`translate(130 ${y as number})`} opacity={i === 1 ? 1 : 0.35}><circle cx={44} cy={44} r={40} fill={c as string} /><circle cx={44} cy={34} r={14} fill="#FFF" opacity={0.6} /><path d="M14 72 Q44 46 74 72" fill="#FFF" opacity={0.6} /><Chu x={110} y={40} s={30} c="#A0A0AC" b={800}>{ten}</Chu>{loi && <Chu x={110} y={90} s={36} c="#F2F2F6" b={600}>{loi}</Chu>}</g>)}
        <rect x={110} y={700} width={860} height={400} rx={24} fill="#22242E" /><circle cx={174} cy={804} r={40} fill="#7A9AB8" /><circle cx={174} cy={794} r={14} fill="#FFF" opacity={0.6} /><path d="M144 832 Q174 806 204 832" fill="#FFF" opacity={0.6} /><Chu x={240} y={800} s={30} c="#A0A0AC" b={800}>an.pham</Chu>
        <Chu x={240} y={880} s={44} c="#FFF" b={700}>mẹ tôi hầu ba mươi năm,</Chu><Chu x={240} y={940} s={44} c="#FFF" b={700}>chưa bao giờ dạy tôi</Chu><Chu x={240} y={1010} s={26} c="#8A8A96" b={600}>3 giờ · 1.204 thích · Trả lời</Chu>
        <path d="M900 880 Q860 830 830 870 Q820 910 900 960 Q980 910 970 870 Q940 830 900 880Z" fill="#FF3A5A" />
      </KhungMan>}
      {/* 22 · trang kênh của Nhi: ảnh đại diện, 2 video, số người theo dõi; một năm không đăng */}
      {has("kenh") && <KhungMan><ThanhTren /><circle cx={540} cy={420} r={110} fill="#C8788A" /><circle cx={540} cy={390} r={40} fill="#F0C8A8" /><path d="M470 500 Q540 430 610 500" fill="#F0C8A8" /><path d="M480 380 Q500 300 540 300 Q590 300 600 380 Q560 360 540 380 Q520 360 480 380Z" fill="#1E1614" />
        <Chu x={540} y={590} s={40} c="#FFF" a="middle" b={900}>@nhi.ngg</Chu>
        {[["2", "Video"], ["5.912", "Theo dõi"], ["255 N", "Thích"]].map(([so, nhan], i) => <g key={i} transform={`translate(${300 + i * 240} 700)`}><Chu x={0} y={0} s={40} c="#FFF" a="middle" b={900}>{so}</Chu><Chu x={0} y={44} s={24} c="#A0A0AC" a="middle" b={600}>{nhan}</Chu></g>)}
        <rect x={110} y={820} width={860} height={2} fill="#3A3A46" />
        <g transform="translate(120 880)"><rect width={400} height={540} rx={16} fill="#2A2A36" /><ClipAo x={200} y={270} s={0.56} xoay={false} /><path d="M20 500 l14 -10 v20Z" fill="#FFF" /><Chu x={44} y={510} s={24} c="#FFF" b={800}>1,8 Tr</Chu><Chu x={200} y={60} s={22} c="#FFF" a="middle" b={700} o={0.8}>một năm trước</Chu></g>
        <g transform="translate(560 880)"><rect width={400} height={540} rx={16} fill="#2A2A36" /><ClipBuong x={200} y={270} s={0.56} khan="dau" /><path d="M20 500 l14 -10 v20Z" fill="#FFF" /><Chu x={44} y={510} s={24} c="#FFF" b={800}>208 N</Chu><Chu x={200} y={60} s={22} c="#FFF" a="middle" b={700} o={0.8}>một năm trước</Chu></g>
        <Chu x={540} y={1560} s={28} c="#6A6A76" a="middle" b={600}>Chưa đăng video mới trong 12 tháng</Chu>
      </KhungMan>}
      {/* 27b · cận bình luận ghim của chính chủ */}
      {has("ghimGan") && <KhungMan><ClipAo x={540} y={700} s={1.8} xoay={false} /><rect x={90} y={100} width={900} height={1720} fill="#000" opacity={0.55} />
        <rect x={110} y={640} width={860} height={560} rx={30} fill="#1A1C24" stroke="#5A5A66" strokeWidth={3} /><g transform="translate(150 690)"><path d="M0 0 l22 22 l-8 8 l-14 -14 l-14 14 l-8 -8Z" fill="#FFD040" /><Chu x={40} y={20} s={28} c="#FFD040" b={800}>Đã ghim · Tác giả</Chu></g>
        <circle cx={200} cy={820} r={44} fill="#C8788A" /><circle cx={200} cy={808} r={16} fill="#F0C8A8" /><path d="M170 850 Q200 822 230 850" fill="#F0C8A8" /><Chu x={270} y={812} s={30} c="#A0A0AC" b={800}>nhi.ngg</Chu><Chu x={270} y={852} s={22} c="#6A6A76" b={600}>một năm trước</Chu>
        <Chu x={160} y={960} s={44} c="#FFF" b={700}>Mình đội ngược.</Chu><Chu x={160} y={1020} s={44} c="#FFF" b={700}>Bà mình đã sửa.</Chu><Chu x={160} y={1100} s={32} c="#D8D8E0" b={600} w={760}>Cảm ơn mọi người đã chửi mình đúng chỗ.</Chu>
        <Chu x={160} y={1170} s={24} c="#8A8A96" b={600}>8.402 thích · 1.120 trả lời</Chu>
        <BinhLuan x={130} y={1260} w={820} ds={[["hanoi.nite", "vẫn đáng chửi", "#5A8A7A"], ["an.pham", "thương em", "#7A9AB8"], ["bachthanhdong", "biết sửa là được rồi", "#8A7A6A"]]} toc={0.8} cao={520} />
      </KhungMan>}
    </g>
  );
};

export const MAN_BG: Record<string, BgTap> = {
  khanPhuMan: {
    label: "Màn hình điện thoại toàn khung (tự vẽ, không logo): clip bờ ao, lưới trend, số lượt xem nhảy, bình luận cuộn, máy quay trắng xóa, trang kênh, bình luận ghim",
    variants: { trend: "lưới clip trend trùm khăn đỏ", clip1: "clip bờ ao 1,8 Tr, bình luận chạy", binhLuan: "bảng bình luận: khen rồi chửi", nhay: "số lượt xem nhảy, bình luận cuộn", trang: "máy quay: bà đặt khăn, trắng xóa ba giây", trangSau: "xem lại: thanh tiến trình có đoạn trắng", clip2: "clip thứ hai 208 N", clip2Bl: "bình luận clip hai: người ta kể về bà", clip2Gan: "cận một bình luận", kenh: "trang kênh Nhi, hai video, một năm", ghim: "clip bờ ao + bình luận ghim", ghimGan: "cận bình luận ghim" },
    render: (v) => <ManBg variant={v} />,
  },
};
