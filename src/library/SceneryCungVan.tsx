import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Ba thầy phán căn nặng, mở phủ xong thì cái về không phải Thánh" (14/12/2026). Bình Lục, Hà Nam, thời nay (dựng).
 * Anh Thành thợ sửa xe chân đê, vong ông Lư (cung văn làng) theo cây đàn nguyệt gãy trên gác xép.
 * Vẽ mới: cây đàn nguyệt (DanNguyet), xưởng sửa xe chân đê (xuongXe), đền bà Mến ven sông Đáy (denSongDay, dùng lại cho mọi tập bà Mến),
 * khúc cua đê (khucCuaDe), cận tayVanTruc / truocLong / ngonChai / giayLe / tinNhan / danGay / liveCung. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GO = "#A0683A";
const GO_D = "#6A4224";
const DA = "#D8A882";
const DA_THO = "#B88462";
const DA_GIA = "#C89A7A";

/* ---------- CÂY ĐÀN NGUYỆT ----------
 * Tâm thùng đàn (0,0), cần đàn hướng lên (trục âm y). s=1: thùng đường kính ~240, dài ~760.
 * gay: cần gãy gập, mặt nứt, dây rối · chung: một dây chùng võng · rung: dây rung */
export const DanNguyet: React.FC<{ s?: number; gay?: boolean; chung?: boolean; rung?: boolean; cu?: boolean }> = ({ s = 1, gay, chung, rung, cu }) => {
  const f = useCurrentFrame();
  const wob = rung ? Math.sin(f * 1.7) * 3 : 0;
  const mat = cu ? "#8A5A32" : GO;
  return (
    <g transform={`scale(${s})`}>
      {/* cần đàn */}
      {gay ? (
        <g>
          <rect x={-18} y={-300} width={36} height={190} fill={GO_D} stroke={LINE} strokeWidth={5} />
          <path d="M-18 -300 L-6 -320 L8 -302 L18 -316 L18 -300Z" fill="#E8C898" stroke={LINE} strokeWidth={3} />
          <g transform="translate(150 -260) rotate(62)">
            <rect x={-16} y={-320} width={32} height={300} fill={GO_D} stroke={LINE} strokeWidth={5} />
            <path d="M-16 -20 L-4 0 L8 -18 L16 -2 L16 -20Z" fill="#E8C898" stroke={LINE} strokeWidth={3} />
            <rect x={-26} y={-400} width={52} height={90} rx={10} fill="#4A2A18" stroke={LINE} strokeWidth={4} />
          </g>
        </g>
      ) : (
        <g>
          <rect x={-18} y={-620} width={36} height={510} fill={GO_D} stroke={LINE} strokeWidth={5} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={-24} y={-560 + i * 52} width={48} height={10} rx={3} fill="#E8D8B0" stroke={LINE} strokeWidth={2} />)}
          {/* đầu đàn, trục */}
          <path d="M-30 -700 Q0 -740 30 -700 L26 -620 L-26 -620Z" fill="#4A2A18" stroke={LINE} strokeWidth={5} />
          {[-660, -640].map((y, i) => (
            <g key={y}>
              <rect x={-58} y={y - 7} width={36} height={14} rx={6} fill="#2A1A10" stroke={LINE} strokeWidth={3} />
              <rect x={22} y={y + 13 - 7} width={36} height={14} rx={6} fill="#2A1A10" stroke={LINE} strokeWidth={3} transform={i ? "" : ""} />
            </g>
          ))}
          <path d="M0 -740 q-10 -40 10 -60 q20 20 -10 60Z" fill="#C83A2A" stroke={LINE} strokeWidth={3} />
        </g>
      )}
      {/* thùng đàn tròn */}
      <circle cx={0} cy={0} r={125} fill={GO_D} stroke={LINE} strokeWidth={6} />
      <circle cx={0} cy={0} r={112} fill={mat} />
      <circle cx={0} cy={0} r={112} fill="none" stroke="#E8C080" strokeWidth={3} opacity={0.5} />
      <ellipse cx={-30} cy={-40} rx={50} ry={30} fill="#FFFFFF" opacity={0.12} />
      {/* hoa văn, ngựa đàn */}
      <path d="M-50 40 Q0 20 50 40" stroke="#4A2A18" strokeWidth={6} fill="none" />
      <rect x={-40} y={52} width={80} height={14} rx={4} fill="#2A1A10" />
      {gay && <path d="M-80 -60 L-20 -10 L-40 30 L10 80" stroke="#1A0E08" strokeWidth={5} fill="none" />}
      {/* dây */}
      {gay ? (
        <g stroke="#E8E0C8" strokeWidth={2.5} fill="none">
          <path d="M-8 58 Q-40 -60 30 -140 Q120 -200 60 -260 Q-20 -300 40 -340" />
          <path d="M8 58 Q60 -40 -10 -120 Q-90 -200 10 -240" />
        </g>
      ) : (
        <g stroke="#F0E8D0" strokeWidth={2.5} fill="none">
          <path d={`M-8 58 Q${-8 + wob} -280 -8 -640`} />
          <path d={chung ? `M8 58 Q${40 + Math.sin(f / 9) * 10} -280 8 -650` : `M8 58 Q${8 - wob} -280 8 -650`} />
        </g>
      )}
    </g>
  );
};

/* ---------- XƯỞNG SỬA XE CHÂN ĐÊ ----------
 * Trong xưởng nhìn ra cửa cuốn mở, thấy mái đê. Gác xép ván trên cao bên trái (lốp, mũ, bao tải).
 * Người đứng giữa xưởng y≈1760 size 600; nằm gầm xe (lie) x≈0.36 y≈1640; ngồi ghế nhựa sit x≈0.72 y≈1640; bàn thợ phải.
 * variants: dem (đèn tuýp, ngoài tối) · gac (máy nhìn lên gác xép, bao tải trong góc; thêm "mo" = bao mở, đàn gãy) ·
 *   suaDan (đêm, bàn thợ có cây đàn đang sửa, đèn bàn) · vachDan (sáng sớm, cây đàn treo vách, nắng xiên) ·
 *   camCo (ngoài xưởng: cửa cuốn đóng, giấy ĐÃ CẦM CỐ, biển SỬA XE) */
export const XuongXe: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("camCo")) return <XuongNgoai />;
  if (has("gac")) return <GacXep mo={has("mo")} />;
  const dem = has("dem") || has("suaDan");
  const sang = has("vachDan");
  return (
    <g>
      {/* tường sau */}
      <rect width={W} height={H} fill={dem ? "#2A2C30" : "#6A6458"} />
      {/* cửa cuốn mở nhìn ra đê */}
      <rect x={300} y={520} width={560} height={760} fill={dem ? "#0C1220" : sang ? "#F4D8A0" : "#BFD4DE"} />
      {!dem && (
        <g>
          <path d="M300 1060 L520 900 L860 880 L860 1280 L300 1280Z" fill={sang ? "#9AA060" : "#7A9A5A"} />
          <path d="M300 1010 L520 860 L860 840 L860 880 L520 900 L300 1060Z" fill="#8A8478" />
          {[0, 1, 2].map((i) => <rect key={i} x={560 + i * 110} y={800 - i * 8} width={8} height={70} fill="#5A5048" />)}
        </g>
      )}
      {dem && (
        <g>
          <path d="M300 1060 L520 900 L860 880 L860 1280 L300 1280Z" fill="#141A24" />
          <circle cx={760} cy={620} r={34} fill="#E8E8D8" opacity={0.85} />
        </g>
      )}
      <rect x={300} y={500} width={560} height={40} fill="#5A5A60" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={300} x2={860} y1={505 + i * 9} y2={505 + i * 9} stroke="#3A3A40" strokeWidth={2} />)}
      {/* vách trái: bảng dụng cụ, cờ lê treo */}
      <rect x={0} y={420} width={300} height={900} fill={dem ? "#34363A" : "#7A7466"} />
      <rect x={30} y={720} width={240} height={300} fill="#3A3E44" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={i} transform={`translate(${56 + (i % 5) * 46} ${760 + Math.floor(i / 5) * 130})`}>
          <rect x={-5} y={0} width={10} height={90 - (i % 3) * 16} rx={4} fill="#B8BCC4" stroke={LINE} strokeWidth={2} />
          <circle cx={0} cy={0} r={13} fill="none" stroke="#B8BCC4" strokeWidth={6} />
        </g>
      ))}
      {/* lịch tờ, ảnh */}
      <rect x={60} y={1050} width={110} height={150} fill="#F4ECDC" stroke={LINE} strokeWidth={3} />
      <rect x={60} y={1050} width={110} height={40} fill="#C83A2A" />
      <text x={115} y={1160} textAnchor="middle" fontSize={56} fontWeight={800} fill="#C83A2A" fontFamily="sans-serif">15</text>
      {/* vách phải: bàn thợ, ê tô, đèn bàn */}
      <rect x={860} y={420} width={220} height={900} fill={dem ? "#303236" : "#746E62"} />
      <rect x={880} y={560} width={180} height={120} fill="#E8E4DA" stroke={LINE} strokeWidth={3} />
      <text x={970} y={605} textAnchor="middle" fontSize={26} fontWeight={800} fill="#2A2A2A" fontFamily="sans-serif">SỔ NỢ</text>
      {[630, 650].map((y) => <line key={y} x1={895} x2={1045} y1={y} y2={y} stroke="#8A8A8A" strokeWidth={3} />)}
      {/* gác xép ván trên cao */}
      <rect x={0} y={330} width={460} height={40} fill={GO_D} stroke={LINE} strokeWidth={5} />
      <rect x={0} y={370} width={460} height={14} fill="#3A2414" />
      {[40, 160, 300].map((x) => <rect key={x} x={x} y={384} width={22} height={40} fill="#4A3020" />)}
      <g>
        {[60, 140].map((x) => <ellipse key={x} cx={x} cy={290} rx={60} ry={44} fill="#1A1A1A" stroke="#3A3A3A" strokeWidth={12} />)}
        <path d="M220 330 Q240 250 300 250 Q360 250 370 330Z" fill="#C83A2A" stroke={LINE} strokeWidth={4} />
        <path d="M380 330 Q370 230 420 220 Q470 240 450 330Z" fill="#B8A478" stroke={LINE} strokeWidth={4} />
      </g>
      {/* thang tre lên gác */}
      <g stroke="#B89858" strokeWidth={12}>
        <line x1={470} y1={330} x2={540} y2={1300} />
        <line x1={540} y1={330} x2={610} y2={1300} />
      </g>
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={478 + i * 7.5} x2={548 + i * 7.5} y1={420 + i * 100} y2={420 + i * 100} stroke="#B89858" strokeWidth={8} />)}
      {/* đèn tuýp */}
      <rect x={380} y={420} width={320} height={22} rx={10} fill={dem ? "#F0FFFF" : "#DADADA"} stroke={LINE} strokeWidth={3} />
      {dem && <rect x={380} y={420} width={320} height={22} rx={10} fill="#E0FFFF" opacity={0.4 + Math.sin(f / 2) * 0.05} />}
      {/* sàn bê tông loang dầu */}
      <rect x={0} y={1280} width={W} height={640} fill={dem ? "#3A3A3C" : "#8A8680"} />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={200 + i * 230} cy={1420 + (i % 2) * 140} rx={110 - i * 10} ry={24} fill="#1A1A1A" opacity={0.35} />)}
      {/* xe máy dựng chân chống giữa trái */}
      <g transform="translate(250 1500)">
        <circle cx={-150} cy={120} r={90} fill="#1A1A1A" stroke="#4A4A4A" strokeWidth={10} />
        <circle cx={150} cy={120} r={90} fill="#1A1A1A" stroke="#4A4A4A" strokeWidth={10} />
        <circle cx={-150} cy={120} r={30} fill="#8A8A8A" />
        <circle cx={150} cy={120} r={30} fill="#8A8A8A" />
        <path d="M-180 40 Q-120 -60 0 -40 L120 -60 Q180 -40 200 40 L60 60 L-60 60Z" fill="#2A5A9A" stroke={LINE} strokeWidth={5} />
        <rect x={-60} y={-90} width={140} height={34} rx={14} fill="#2A2A2A" stroke={LINE} strokeWidth={4} />
        <path d="M160 -60 L200 -150 M170 -150 L240 -150" stroke="#8A8A8A" strokeWidth={10} strokeLinecap="round" />
      </g>
      {/* lốp chồng phải, can nhớt, máy nén khí, ghế nhựa đỏ */}
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={960} cy={1460 - i * 50} rx={100} ry={36} fill="#1A1A1A" stroke="#3A3A3A" strokeWidth={10} />)}
      <rect x={700} y={1380} width={70} height={100} rx={8} fill="#E8B020" stroke={LINE} strokeWidth={4} />
      <rect x={780} y={1400} width={60} height={80} rx={8} fill="#2A7A3A" stroke={LINE} strokeWidth={4} />
      <ellipse cx={130} cy={1350} rx={90} ry={60} fill="#C83A2A" stroke={LINE} strokeWidth={4} />
      {/* bàn thợ sửa đàn (đêm) */}
      {has("suaDan") && (
        <g>
          <rect x={560} y={1360} width={500} height={40} fill={GO} stroke={LINE} strokeWidth={5} />
          <rect x={580} y={1400} width={30} height={300} fill={GO_D} />
          <rect x={1010} y={1400} width={30} height={300} fill={GO_D} />
          <g transform="translate(820 1330) rotate(-78)">
            <DanNguyet s={0.62} cu />
          </g>
          {[0, 1, 2].map((i) => <path key={i} d={`M${620 + i * 30} 1356 q8 -14 16 0`} stroke="#E8C898" strokeWidth={4} fill="none" />)}
          <path d="M980 1360 L980 1180 L900 1150" stroke="#2A2A2A" strokeWidth={10} fill="none" />
          <path d="M860 1130 L940 1130 L920 1180 L880 1180Z" fill="#2A5A3A" stroke={LINE} strokeWidth={4} />
          <Glow x={880} y={1260} r={360} k={0.8} />
        </g>
      )}
      {/* cây đàn nguyệt treo vách (sáng sớm) */}
      {sang && (
        <g>
          <g transform="translate(940 1080) rotate(-8)">
            <DanNguyet s={0.42} cu rung={f % 90 < 30} />
          </g>
          <path d="M300 520 L860 1280 L700 1280 L300 700Z" fill="#FFE8B0" opacity={0.18} />
          {Array.from({ length: 10 }).map((_, i) => (
            <circle key={i} cx={400 + ((i * 97 + f * 0.6) % 420)} cy={700 + ((i * 53 + f * 0.4) % 480)} r={3} fill="#FFF4D0" opacity={0.6} />
          ))}
        </g>
      )}
      {/* tiền cảnh: mép lốp và hộp dụng cụ */}
      <ellipse cx={-20} cy={1880} rx={200} ry={120} fill="#0E0E0E" stroke="#2A2A2A" strokeWidth={22} />
      <rect x={880} y={1780} width={240} height={160} rx={10} fill="#A8281E" stroke={LINE} strokeWidth={5} />
      {dem && <rect width={W} height={H} fill="#0A1020" opacity={0.25} />}
    </g>
  );
};

const XuongNgoai: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#B8C8D0" />
      {/* mái đê phía sau, đường nhựa trên đê */}
      <path d="M0 520 L1080 440 L1080 760 L0 820Z" fill="#7A9A5A" />
      <path d="M0 500 L1080 420 L1080 450 L0 530Z" fill="#6A6A6A" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={80 + i * 230} y={380 - i * 14} width={10} height={150} fill="#5A5048" />)}
      <path d="M0 400 Q540 370 1080 360" stroke="#2A2A2A" strokeWidth={2} fill="none" />
      {/* nhà xưởng mái tôn */}
      <path d="M60 700 L540 600 L1020 700 L1020 760 L60 760Z" fill="#8A9AA4" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={90 + i * 66} y1={700 - Math.max(0, 7 - Math.abs(i - 7)) * 0} x2={90 + i * 66} y2={760} stroke="#6A7A84" strokeWidth={3} />)}
      <rect x={100} y={760} width={880} height={720} fill="#C8C0AC" stroke={LINE} strokeWidth={6} />
      <rect x={200} y={820} width={680} height={110} fill="#2A5A9A" stroke={LINE} strokeWidth={5} />
      <text x={540} y={898} textAnchor="middle" fontSize={64} fontWeight={900} fill="#F4E040" fontFamily="sans-serif">SỬA XE THÀNH</text>
      {/* cửa cuốn đóng */}
      <rect x={200} y={960} width={680} height={520} fill="#8A9098" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={200} x2={880} y1={980 + i * 25} y2={980 + i * 25} stroke="#6A7078" strokeWidth={3} />)}
      {/* giấy dán */}
      <g transform={`translate(540 1180) rotate(${-3 + Math.sin(f / 14) * 1.5})`}>
        <rect x={-190} y={-110} width={380} height={220} fill="#F8F4E8" stroke={LINE} strokeWidth={4} />
        <text x={0} y={-30} textAnchor="middle" fontSize={56} fontWeight={900} fill="#C82020" fontFamily="sans-serif">ĐÃ CẦM CỐ</text>
        <text x={0} y={30} textAnchor="middle" fontSize={30} fontWeight={700} fill="#2A2A2A" fontFamily="sans-serif">Liên hệ chủ nợ</text>
        <rect x={-180} y={-100} width={40} height={20} fill="#D8D0A8" opacity={0.8} />
      </g>
      {/* lốp xếp ngoài, xe đạp dựng, cây bạch đàn */}
      {[0, 1, 2].map((i) => <ellipse key={i} cx={980} cy={1560 - i * 46} rx={90} ry={32} fill="#1A1A1A" stroke="#3A3A3A" strokeWidth={10} />)}
      <rect x={1000} y={200} width={30} height={600} fill="#C8C0B0" />
      <ellipse cx={1010} cy={220} rx={120} ry={180} fill="#5A7A4A" opacity={0.9} />
      {/* sân đất, vũng nước */}
      <rect x={0} y={1480} width={W} height={440} fill="#9A8A70" />
      <ellipse cx={360} cy={1680} rx={180} ry={30} fill="#7A8A9A" opacity={0.6} />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={200 + i * 300} cy={1820} rx={70} ry={14} fill="#6A5A40" opacity={0.5} />)}
      {/* tiền cảnh cỏ dại */}
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 80} 1920 q${10 + Math.sin(f / 15 + i) * 8} -90 ${20} -160`} stroke="#4A6A3A" strokeWidth={10} fill="none" />)}
    </g>
  );
};

const GacXep: React.FC<{ mo?: boolean }> = ({ mo }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#2A2218" />
      {/* mái tôn dốc, tia nắng lọt khe */}
      <path d="M0 0 L1080 0 L1080 320 L0 620Z" fill="#4A4E54" />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 120} y1={0} x2={i * 120} y2={620 - i * 30} stroke="#3A3E44" strokeWidth={4} />)}
      <path d="M720 160 L600 1500 L700 1500 L760 140Z" fill="#FFE8B0" opacity={0.16} />
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx={640 + ((i * 31 + f * 0.3) % 100)} cy={300 + ((i * 113 + f * 1.2) % 1100)} r={3} fill="#FFF0C8" opacity={0.7} />
      ))}
      {/* sàn ván gác */}
      <path d="M0 1300 L1080 1200 L1080 1920 L0 1920Z" fill={GO_D} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1340 + i * 80} x2={1080} y2={1240 + i * 90} stroke="#3A2414" strokeWidth={4} />)}
      {/* đồ bỏ quên: mũ bảo hiểm, áo mưa, lốp, túi */}
      {[[120, 1230, "#C83A2A"], [270, 1210, "#2A6AB8"], [880, 1130, "#E8C020"]].map(([x, y, c], i) => (
        <path key={i} d={`M${Number(x) - 70} ${y} Q${Number(x) - 70} ${Number(y) - 90} ${x} ${Number(y) - 96} Q${Number(x) + 70} ${Number(y) - 90} ${Number(x) + 70} ${y}Z`} fill={String(c)} stroke={LINE} strokeWidth={4} />
      ))}
      <path d="M380 1240 Q420 1120 500 1140 Q560 1180 540 1240Z" fill="#3A7A5A" stroke={LINE} strokeWidth={4} />
      {[0, 1].map((i) => <ellipse key={i} cx={700} cy={1200 - i * 40} rx={90} ry={30} fill="#1A1A1A" stroke="#3A3A3A" strokeWidth={10} />)}
      <rect x={900} y={1250} width={120} height={90} fill="#8A6A40" stroke={LINE} strokeWidth={4} />
      <text x={960} y={1305} textAnchor="middle" fontSize={22} fill="#2A1A10" fontFamily="sans-serif">ĐỒ KHÁCH</text>
      {/* bao tải trong góc, đàn gãy */}
      {!mo ? (
        <g transform="translate(540 1520)">
          <path d="M-220 120 Q-260 -40 -160 -180 Q-40 -230 60 -200 Q240 -160 230 120Z" fill="#B8A070" stroke={LINE} strokeWidth={6} />
          {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-200} x2={210} y1={-120 + i * 40} y2={-120 + i * 40} stroke="#9A8250" strokeWidth={3} />)}
          <path d="M-40 -190 q30 -50 60 0" stroke="#5A4020" strokeWidth={10} fill="none" />
          <path d="M90 -180 L180 -340" stroke={GO_D} strokeWidth={30} strokeLinecap="round" />
          <ellipse cx={0} cy={0} rx={260} ry={60} fill="#FFFFFF" opacity={0.06 + Math.sin(f / 20) * 0.03} />
        </g>
      ) : (
        <g transform="translate(540 1500)">
          <path d="M-300 160 Q-340 40 -260 0 L260 0 Q340 40 300 160Z" fill="#B8A070" stroke={LINE} strokeWidth={6} />
          <g transform="translate(-20 60) rotate(-20)">
            <DanNguyet s={0.9} gay cu />
          </g>
          <Glow x={0} y={0} r={360} k={0.4} />
        </g>
      )}
      {/* tiền cảnh: mép ván, dây điện */}
      <rect x={0} y={1820} width={W} height={100} fill="#3A2414" />
      <path d="M0 140 Q300 220 520 160 Q760 100 1080 200" stroke="#1A1A1A" strokeWidth={8} fill="none" />
    </g>
  );
};

/* ---------- ĐỀN BÀ MẾN VEN SÔNG ĐÁY (dựng) ----------
 * Gian đền nhỏ: khám thờ buông rèm đỏ (không vẽ tượng), ban gỗ, bát hương, đôi đèn dầu, hoành phi, câu đối; vách trái treo cây đàn nguyệt cũ
 * và quạt nan; cửa phải mở nhìn ra sông Đáy có thuyền. Chiếu cói giữa nền.
 * Ngồi chiếu đối nhau: sit x≈0.32 / 0.68 y≈1640 size 540; quỳ trước ban kneel x≈0.5 y≈1760 back; đứng y≈1780 size 600.
 * variants: dem (đêm, đèn dầu, cửa tối) · ngay (sáng, nắng xiên, sông sáng) · khoi (hương khói bay thẳng) · dong (cửa đóng) · danBan (cây đàn đặt trên ban, không treo) */
export const DenSongDay: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem") || !has("ngay");
  return (
    <g>
      <rect width={W} height={H} fill={dem ? "#1E140E" : "#6A4A30"} />
      {/* xà, mái */}
      <rect x={0} y={0} width={W} height={300} fill={dem ? "#140C08" : "#4A2E1A"} />
      {[90, 200].map((y) => <rect key={y} x={0} y={y} width={W} height={30} fill={dem ? "#2A1A10" : "#5A3A22"} stroke={LINE} strokeWidth={3} />)}
      {/* hoành phi */}
      <rect x={250} y={320} width={440} height={110} fill="#5A1410" stroke="#D8A840" strokeWidth={6} />
      <text x={470} y={395} textAnchor="middle" fontSize={56} fontWeight={800} fill="#E8C060" fontFamily="serif">MẪU NGHI</text>
      {/* khám thờ buông rèm */}
      <rect x={260} y={470} width={420} height={420} fill="#3A1008" stroke={LINE} strokeWidth={5} />
      <path d="M260 470 Q470 410 680 470" fill="#C89030" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${270 + i * 68} 490 Q${300 + i * 68 + Math.sin(f / 30 + i) * 6} 690 ${270 + i * 68} 880`} stroke="#A82018" strokeWidth={68} fill="none" opacity={0.95} />
      ))}
      <rect x={260} y={470} width={420} height={40} fill="#E8B830" opacity={0.85} />
      {/* câu đối */}
      {[200, 740].map((x) => (
        <g key={x}>
          <rect x={x} y={460} width={50} height={480} fill="#5A1410" stroke="#D8A840" strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={x + 14} y={490 + k * 88} width={22} height={50} fill="#D8A840" opacity={0.7} />)}
        </g>
      ))}
      {/* ban thờ */}
      <rect x={220} y={890} width={500} height={70} fill={GO} stroke={LINE} strokeWidth={5} />
      <rect x={240} y={960} width={460} height={240} fill={GO_D} stroke={LINE} strokeWidth={5} />
      <path d="M280 1000 L660 1000 M280 1160 L660 1160" stroke="#C89A5A" strokeWidth={4} />
      {/* bát hương, đèn dầu, mâm oản, lọ hoa */}
      <path d="M420 890 L520 890 L510 830 L430 830Z" fill="#E8D8B8" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2].map((i) => {
        const x = 450 + i * 20;
        return (
          <g key={i}>
            <line x1={x} y1={830} x2={x + (i - 1) * 6} y2={730} stroke="#C83A2A" strokeWidth={4} />
            <circle cx={x + (i - 1) * 6} cy={728} r={4} fill="#FF8030" />
            {[0, 1, 2].map((k) => {
              const t = ((f * 0.8 + k * 40 + i * 13) % 120) / 120;
              const lan = has("khoi") ? 4 : 40;
              return <circle key={k} cx={x + (i - 1) * 6 + Math.sin(f / 14 + k) * t * lan} cy={720 - t * 300} r={8 + t * 18} fill="#D8D0C8" opacity={0.3 * (1 - t)} />;
            })}
          </g>
        );
      })}
      {[300, 640].map((x) => (
        <g key={x}>
          <rect x={x - 16} y={820} width={32} height={70} fill="#C8B070" stroke={LINE} strokeWidth={3} />
          <path d={`M${x} 820 q-14 -30 0 -60 q14 30 0 60Z`} fill="#FFB040" />
          <Glow x={x} y={790} r={dem ? 260 : 140} k={dem ? 0.9 : 0.4} />
        </g>
      ))}
      <path d="M360 890 q40 -50 80 0Z" fill="#F4ECDC" stroke={LINE} strokeWidth={3} />
      <path d="M520 890 q40 -50 80 0Z" fill="#F4ECDC" stroke={LINE} strokeWidth={3} />
      {/* vách trái: đàn nguyệt cũ treo, quạt nan */}
      <rect x={0} y={300} width={200} height={1020} fill={dem ? "#2A1C12" : "#7A5A3A"} />
      {!has("danBan") && (
        <g transform="translate(100 1080) rotate(6)">
          <DanNguyet s={0.36} cu />
        </g>
      )}
      <path d="M40 520 L100 420 L160 520Z" fill="#D8C090" stroke={LINE} strokeWidth={3} />
      {/* cửa phải nhìn ra sông Đáy */}
      <rect x={800} y={380} width={280} height={940} fill={has("dong") ? "#3A2414" : dem ? "#0E1624" : "#D8E8E8"} stroke={LINE} strokeWidth={5} />
      {!has("dong") && (
        <g>
          <rect x={810} y={900} width={270} height={420} fill={dem ? "#1A2A3A" : "#8AB0B8"} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${810 + ((f * 1.2 + i * 90) % 270)} ${960 + i * 90} q20 -8 40 0`} stroke={dem ? "#4A6A8A" : "#E8F4F4"} strokeWidth={4} fill="none" />)}
          <path d={`M${880 + Math.sin(f / 30) * 10} 1060 L${1040 + Math.sin(f / 30) * 10} 1060 L${1010 + Math.sin(f / 30) * 10} 1100 L${910 + Math.sin(f / 30) * 10} 1100Z`} fill="#3A2A1A" />
          <path d="M810 900 Q900 820 1080 840 L1080 900Z" fill={dem ? "#1A2418" : "#6A8A5A"} />
          {dem && <circle cx={1000} cy={520} r={30} fill="#F4F0D8" opacity={0.85} />}
        </g>
      )}
      {has("dong") && <line x1={940} y1={380} x2={940} y2={1320} stroke={LINE} strokeWidth={5} />}
      {/* nền gạch, chiếu cói */}
      <rect x={0} y={1320} width={W} height={600} fill={dem ? "#3A2418" : "#8A5A3A"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} x2={W} y1={1360 + i * 100} y2={1360 + i * 100} stroke="#2A1A10" strokeWidth={3} opacity={0.5} />)}
      <path d="M100 1420 L980 1420 L1060 1900 L20 1900Z" fill="#C8A868" opacity={0.85} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={100 + i * 0} x2={980} y1={1460 + i * 44} y2={1460 + i * 44} stroke="#A88848" strokeWidth={3} />)}
      {/* nắng xiên ban ngày */}
      {!dem && <path d="M800 400 L300 1900 L700 1900 L1080 500Z" fill="#FFF0C0" opacity={0.13} />}
      {/* tiền cảnh: cột gỗ trái, mép ban */}
      <rect x={-20} y={0} width={80} height={H} fill="#3A2010" stroke={LINE} strokeWidth={5} />
      {dem && <rect width={W} height={H} fill="#100804" opacity={0.2} />}
    </g>
  );
};

/* ---------- KHÚC CUA ĐÊ (dựng) ----------
 * Mặt đê nhựa cong từ trái dưới vòng sang phải xa; sông bên phải, ruộng bên trái; cột điện, cột mốc, BÁT HƯƠNG SỨT dưới cỏ ở mép cua.
 * Người ngồi giữa đường: sit x≈0.46 y≈1560 size 480; đứng mép đường y≈1720 size 560; nằm (lie) x≈0.5 y≈1600.
 * variants: dem (đêm trăng) · mua (đêm mưa, ba năm trước) · xeDo (xe máy cũ đổ nghiêng) · dan (với xeDo: cây đàn văng xuống cỏ gãy cần) ·
 *   xeTai (đèn pha xe tải từ xa rọi tới, chói dần) · ngay (ban ngày) */
export const KhucCuaDe: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = !has("ngay");
  const mua = has("mua");
  const pha = has("xeTai") ? interpolate(f, [0, 90], [0.15, 1], { extrapolateRight: "clamp" }) : 0;
  return (
    <g>
      <rect width={W} height={H} fill={dem ? (mua ? "#141A22" : "#0E1628") : "#B8D0DC"} />
      {dem && !mua && <circle cx={220} cy={260} r={60} fill="#F4F0D8" opacity={0.9} />}
      {dem && !mua && <Glow x={220} y={260} r={260} k={0.25} />}
      {/* sông bên phải xa */}
      <path d="M560 700 Q820 680 1080 660 L1080 1000 Q820 900 620 800Z" fill={dem ? "#1A2A3E" : "#7A9AA8"} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${700 + ((f + i * 80) % 300)} ${730 + i * 50} q24 -6 48 0`} stroke={dem ? "#3A5A7A" : "#C8E0E8"} strokeWidth={4} fill="none" />)}
      {/* ruộng trái, làng xa */}
      <path d="M0 640 L560 690 L400 1100 L0 1200Z" fill={dem ? "#121E14" : "#6A9A4A"} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${30 + i * 110} 650 l20 -40 l20 40Z`} fill={dem ? "#0A100A" : "#4A6A3A"} />)}
      {/* thân đê và mặt đường cong */}
      <path d="M-100 1920 Q200 1300 600 960 Q800 800 1100 760 L1100 900 Q860 940 700 1080 Q380 1380 340 1920Z" fill={dem ? "#2A2A2E" : "#6A6A6E"} stroke={LINE} strokeWidth={5} />
      <path d="M120 1920 Q360 1380 650 1020 Q840 850 1100 830" stroke={dem ? "#C8C090" : "#F4F0D8"} strokeWidth={8} strokeDasharray="40 40" fill="none" opacity={0.7} />
      {/* mái đê cỏ hai bên */}
      <path d="M340 1920 Q380 1380 700 1080 Q860 940 1100 900 L1100 1920Z" fill={dem ? "#16241A" : "#7AA05A"} />
      <path d="M-100 1920 Q200 1300 600 960 L0 1200 L0 1920Z" fill={dem ? "#12201A" : "#6A9050"} opacity={0.9} />
      {/* cột điện, dây */}
      {[[820, 860, 300], [980, 820, 220]].map(([x, y, h], i) => (
        <g key={i}>
          <rect x={x} y={y - h} width={10} height={h} fill={dem ? "#3A3A3A" : "#8A8A8A"} />
          <rect x={x - 30} y={y - h + 10} width={70} height={8} fill={dem ? "#3A3A3A" : "#8A8A8A"} />
        </g>
      ))}
      <path d="M0 400 Q400 480 825 560 Q900 580 985 600" stroke="#1A1A1A" strokeWidth={3} fill="none" />
      {/* cột mốc, biển cua */}
      <g transform="translate(760 1120)">
        <rect x={-14} y={-130} width={28} height={130} fill="#E8E8E8" stroke={LINE} strokeWidth={4} />
        <path d="M-60 -220 L60 -220 L60 -130 L-60 -130Z" fill="#E8C020" stroke={LINE} strokeWidth={4} />
        <path d="M-30 -150 Q0 -210 30 -190" stroke="#1A1A1A" strokeWidth={10} fill="none" />
      </g>
      {/* bát hương sứt dưới cỏ ở mép cua */}
      <g transform="translate(860 1420)">
        <path d="M-40 0 L40 0 L32 -56 L-32 -56Z" fill="#D8CCB0" stroke={LINE} strokeWidth={4} />
        <path d="M-32 -56 L-20 -40 L-10 -56Z" fill="#1A1A1A" />
        {[-10, 6].map((x) => <line key={x} x1={x} y1={-56} x2={x + 2} y2={-130} stroke="#8A3A2A" strokeWidth={4} />)}
        {dem && <circle cx={6} cy={-132} r={4} fill="#FF7030" opacity={0.5 + Math.sin(f / 5) * 0.3} />}
      </g>
      {/* xe máy cũ đổ, cây đàn văng (đêm mưa ba năm trước) */}
      {has("xeDo") && (
        <g>
          <g transform="translate(560 1360) rotate(-72)">
            <circle cx={-110} cy={80} r={70} fill="#1A1A1A" stroke="#4A4A4A" strokeWidth={8} />
            <circle cx={110} cy={80} r={70} fill="#1A1A1A" stroke="#4A4A4A" strokeWidth={8} />
            <path d="M-140 20 Q-90 -50 0 -30 L100 -46 Q140 -30 160 30 L40 46 L-40 46Z" fill="#7A2A2A" stroke={LINE} strokeWidth={5} />
          </g>
          {has("dan") && (
            <g transform="translate(880 1640) rotate(-112)">
              <DanNguyet s={0.5} gay cu />
            </g>
          )}
          {[0, 1].map((i) => <circle key={i} cx={630 + i * 40} cy={1250} r={14} fill="#FFB040" opacity={0.6 + Math.sin(f / 3 + i) * 0.3} />)}
        </g>
      )}
      {/* đèn pha xe tải */}
      {pha > 0 && (
        <g>
          <path d={`M1100 760 L${380 - pha * 200} 1920 L${900 + pha * 100} 1920Z`} fill="#FFF8D8" opacity={0.25 * pha} />
          {[1020, 1060].map((x) => <circle key={x} cx={x} cy={790} r={10 + pha * 30} fill="#FFFFF0" opacity={0.9} />)}
          <Glow x={1040} y={790} r={200 + pha * 500} k={pha} />
          <rect width={W} height={H} fill="#FFFFF0" opacity={Math.max(0, pha - 0.75) * 1.2} />
        </g>
      )}
      {/* mưa */}
      {mua &&
        Array.from({ length: 60 }).map((_, i) => {
          const x = (i * 97) % W;
          const y = ((i * 173 + f * 38) % (H + 200)) - 100;
          return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 60} stroke="#9AB0C8" strokeWidth={3} opacity={0.45} />;
        })}
      {/* tiền cảnh cỏ lau */}
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M${640 + i * 30} 1920 q${-10 + Math.sin(f / 16 + i) * 10} -140 ${-30 + (i % 3) * 20} -${200 + (i % 4) * 40}`} stroke={dem ? "#0E1A10" : "#4A6A3A"} strokeWidth={10} fill="none" />
      ))}
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;
const VanGo: React.FC<{ y?: number }> = ({ y = 1100 }) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill={GO} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 ${y + 40 + i * 90} Q540 ${y + 10 + i * 90} 1080 ${y + 50 + i * 90}`} stroke={GO_D} strokeWidth={4} fill="none" opacity={0.6} />)}
  </g>
);

/* bàn tay thô móng đen dầu máy vặn trục đàn (mở đầu, cảnh dây chùng) */
const TayVanTruc: React.FC = () => {
  const f = useCurrentFrame();
  const r = Math.sin(f / 6) * 12;
  return (
    <g>
      <NenCan c="#1A120C" />
      <Glow x={540} y={760} r={560} k={0.5} />
      <g transform="translate(560 1700) rotate(-8)">
        <DanNguyet s={2.2} rung />
      </g>
      {/* tay phải từ phải vào, nắm trục */}
      <g transform={`translate(560 300) scale(1.7) rotate(${r} 0 0)`}>
        <path d="M480 -80 Q260 -20 120 30 L100 120 Q260 100 500 60Z" fill="#3A5A7A" stroke={LINE} strokeWidth={6} />
        <ellipse cx={80} cy={70} rx={110} ry={80} fill={DA_THO} stroke={LINE} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={-60 + i * 4} y={10 + i * 32} width={90} height={34} rx={16} fill={DA_THO} stroke={LINE} strokeWidth={5} />
            <rect x={-62 + i * 4} y={14 + i * 32} width={20} height={26} rx={6} fill="#2A2018" />
          </g>
        ))}
      </g>
    </g>
  );
};

/* bàn tay già bà Mến lặng lẽ nới một trục đàn: dây chùng võng xuống */
const TruocLong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#1E140E" />
      <Glow x={300} y={500} r={520} k={0.7} />
      <VanGo y={1500} />
      <g transform="translate(560 1720) rotate(-6)">
        <DanNguyet s={2.2} chung={f > 40} />
      </g>
      <g transform={`translate(560 330) scale(1.6) rotate(${Math.sin(f / 10) * 6})`}>
        <path d="M-520 -40 Q-300 0 -110 30 L-100 110 Q-300 100 -520 60Z" fill="#7A5234" stroke={LINE} strokeWidth={6} />
        <ellipse cx={-70} cy={70} rx={100} ry={74} fill={DA_GIA} stroke={LINE} strokeWidth={6} />
        {[0, 1, 2].map((i) => <path key={i} d={`M-120 ${40 + i * 26} q30 -6 60 0`} stroke="#8A6A50" strokeWidth={3} fill="none" />)}
        <rect x={10} y={40} width={80} height={30} rx={14} fill={DA_GIA} stroke={LINE} strokeWidth={5} />
      </g>
      <text x={540} y={1840} textAnchor="middle" fontSize={56} fontWeight={800} fill="#F4D8A0" fontFamily="sans-serif" opacity={Math.min(0.9, Math.max(0, (f - 40) / 30))}>
        DÂY CHÙNG
      </text>
    </g>
  );
};

/* đầu ngón tay trái anh Thành, vệt chai ngang như hằn dây */
const NgonChai: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#2A2420" />
      <Glow x={540} y={900} r={600} k={0.45} />
      <VanGo y={1440} />
      {/* bàn tay ngửa, bốn ngón */}
      <path d="M-60 1500 Q200 1400 360 1300 L400 1520 Q200 1600 -60 1700Z" fill={DA_THO} stroke={LINE} strokeWidth={6} />
      <ellipse cx={460} cy={1330} rx={200} ry={170} fill={DA_THO} stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => {
        const x = 420 + i * 130;
        return (
          <g key={i} transform={`rotate(${-18 + i * 8} ${x} 1260)`}>
            <rect x={x - 46} y={560 + i * 30} width={92} height={720 - i * 40} rx={46} fill={DA_THO} stroke={LINE} strokeWidth={6} />
            {[0, 1].map((k) => <path key={k} d={`M${x - 40} ${880 + i * 20 + k * 220} q40 14 80 0`} stroke="#8A5A3A" strokeWidth={4} fill="none" />)}
            {/* vệt chai ngang */}
            {[0, 1].map((k) => (
              <rect key={k} x={x - 40} y={620 + i * 30 + k * 34} width={80} height={14} rx={6} fill="#E8D0A8" stroke="#8A6A48" strokeWidth={3} opacity={0.6 + Math.min(0.4, f / 80)} />
            ))}
          </g>
        );
      })}
      {/* dầu máy trong khe móng */}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={392 + i * 130} y={560 + i * 30} width={56} height={14} rx={6} fill="#1A1410" opacity={0.7} transform={`rotate(${-18 + i * 8} ${420 + i * 130} 1260)`} />)}
    </g>
  );
};

/* tờ danh sách lễ mở phủ viết tay, dòng cuối 75.000.000 */
const GiayLe: React.FC = () => {
  const f = useCurrentFrame();
  const dong = ["Lễ Tam tòa ............ 12.000.000", "Lễ Tứ phủ ............. 15.000.000", "Áo khăn các giá ........ 18.000.000", "Lộc phát, cung văn ..... 20.000.000", "Lễ tạ, lễ khai căn ..... 10.000.000"];
  const n = dong.length;
  return (
    <g>
      <NenCan c="#1A0E0C" />
      <rect x={0} y={0} width={W} height={H} fill="#5A1410" opacity={0.5} />
      <Glow x={540} y={900} r={620} k={0.5} />
      <g transform="rotate(-3 540 960)">
        <rect x={110} y={360} width={860} height={1160} fill="#F4ECDC" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={140} x2={940} y1={480 + i * 62} y2={480 + i * 62} stroke="#B8C8E0" strokeWidth={2} />)}
        <text x={540} y={450} textAnchor="middle" fontSize={54} fontWeight={800} fill="#B02020" fontFamily="serif">LỄ MỞ PHỦ</text>
        {dong.slice(0, n).map((t, i) => (
          <text key={i} x={150} y={560 + i * 110} fontSize={36} fill="#1A2A6A" fontFamily="serif">{t}</text>
        ))}
        {f > 20 && (
          <g>
            <line x1={150} x2={930} y1={1160} y2={1160} stroke="#1A2A6A" strokeWidth={4} />
            <text x={540} y={1270} textAnchor="middle" fontSize={96} fontWeight={900} fill="#C82020" fontFamily="serif">75.000.000</text>
            <ellipse cx={540} cy={1240} rx={330} ry={90} fill="none" stroke="#C82020" strokeWidth={6} opacity={0.8} />
          </g>
        )}
      </g>
      {/* mép phong bì, tiền tiền cảnh */}
      <rect x={-40} y={1560} width={600} height={360} fill="#C83A2A" stroke={LINE} strokeWidth={6} transform="rotate(8 260 1700)" />
      <rect x={640} y={1620} width={420} height={200} fill="#7AA0C8" stroke={LINE} strokeWidth={5} transform="rotate(-10 850 1720)" />
    </g>
  );
};

/* điện thoại tin nhắn của thầy cả */
const TinNhan: React.FC = () => {
  const f = useCurrentFrame();
  const msg = ["Lễ khai đàn cho Ngài: 20 triệu.", "Mùng mười tháng sau làm.", "Không làm thì Thánh hành, chết cả nhà đấy."];
  const n = Math.min(msg.length, Math.floor(f / 14) + 2);
  return (
    <g>
      <NenCan c="#0A0E14" />
      <rect x={0} y={1500} width={W} height={420} fill="#2A2A2A" />
      <g transform="rotate(-4 540 960)">
        <rect x={250} y={300} width={580} height={1260} rx={60} fill="#1A1A1E" stroke={LINE} strokeWidth={8} />
        <rect x={280} y={380} width={520} height={1100} rx={20} fill="#E8ECF0" />
        <rect x={280} y={380} width={520} height={110} fill="#C8D0D8" />
        <text x={540} y={450} textAnchor="middle" fontSize={36} fontWeight={800} fill="#1A1A1A" fontFamily="sans-serif">Thầy cả</text>
        {msg.slice(0, n).map((t, i) => (
          <g key={i}>
            <rect x={300} y={540 + i * 190} width={440} height={150} rx={30} fill="#FFFFFF" stroke="#B8C0C8" strokeWidth={3} />
            <foreignObject x={320} y={555 + i * 190} width={400} height={130}>
              <div style={{ fontSize: 32, fontFamily: "sans-serif", color: i === 2 ? "#B02020" : "#1A1A1A", fontWeight: i === 2 ? 800 : 500, lineHeight: 1.25 }}>{t}</div>
            </foreignObject>
          </g>
        ))}
      </g>
      <Glow x={540} y={900} r={520} k={0.25} />
    </g>
  );
};

/* bao tải mở trên gác: cây đàn nguyệt gãy cần, mặt nứt, dây rối, bụi ba năm */
const DanGay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#201810" />
      <path d="M700 0 L520 1920 L760 1920 L820 0Z" fill="#FFE8B0" opacity={0.12} />
      <VanGo y={1300} />
      <path d="M-80 1920 Q-120 1200 120 1100 L960 1100 Q1200 1200 1160 1920Z" fill="#B8A070" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={40} x2={1040} y1={1180 + i * 90} y2={1180 + i * 90} stroke="#9A8250" strokeWidth={4} />)}
      <g transform="translate(500 1180) rotate(-14)">
        <DanNguyet s={1.9} gay cu />
      </g>
      {Array.from({ length: 18 }).map((_, i) => (
        <circle key={i} cx={300 + ((i * 61 + f * 0.4) % 500)} cy={500 + ((i * 97 + f * 0.9) % 900)} r={4} fill="#FFF0C8" opacity={0.6} />
      ))}
    </g>
  );
};

/* màn hình livestream của thầy Khang, bình luận chạy dày */
const LiveCung: React.FC = () => {
  const f = useCurrentFrame();
  const bl = ["sao thầy nói lắp thế", "ơ lưỡi thầy sao vậy", "KHÔNG CÓ CĂN???", "trả tiền đây", "thầy bị làm sao", "cứng lưỡi kìa", "hôm qua thầy bảo căn nặng mà", "xem lại đi mọi người"];
  return (
    <g>
      <NenCan c="#0A0A0E" />
      <g transform="rotate(3 540 960)">
        <rect x={200} y={200} width={680} height={1480} rx={60} fill="#111" stroke={LINE} strokeWidth={8} />
        <rect x={230} y={280} width={620} height={1320} rx={20} fill="#3A1410" />
        {/* hình trong live: khám led, ông thầy cứng lưỡi */}
        {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={270 + i * 42} cy={360} r={8} fill={["#FF4040", "#40FF60", "#4080FF", "#FFE040"][(i + Math.floor(f / 5)) % 4]} />)}
        <ellipse cx={540} cy={720} rx={130} ry={150} fill={DA} stroke={LINE} strokeWidth={5} />
        <rect x={420} y={580} width={240} height={60} rx={20} fill="#A81810" />
        <ellipse cx={490} cy={700} rx={14} ry={18} fill="#1A1A1A" />
        <ellipse cx={590} cy={700} rx={14} ry={18} fill="#1A1A1A" />
        <path d="M480 800 Q540 780 600 800 Q560 840 500 820Z" fill="#6A1A1A" stroke={LINE} strokeWidth={4} />
        <rect x={250} y={300} width={110} height={50} rx={10} fill="#E02020" />
        <text x={305} y={336} textAnchor="middle" fontSize={30} fontWeight={900} fill="#FFF" fontFamily="sans-serif">LIVE</text>
        {bl.map((t, i) => {
          const y = 1560 - ((f * 4 + i * 90) % 720);
          return (
            <text key={i} x={260} y={y} fontSize={32} fill="#FFFFFF" fontFamily="sans-serif" opacity={y < 900 ? 0 : 0.9}>
              {t}
            </text>
          );
        })}
      </g>
    </g>
  );
};

const CLOSEUP_CV_LIST: Record<string, [string, React.FC]> = {
  tayVanTruc: ["bàn tay thô móng đen dầu máy vặn trục đàn nguyệt, dây rung (người chưa từng học đàn)", TayVanTruc],
  truocLong: ["bàn tay già áo nâu (bà Mến) cố ý nới một trục đàn nguyệt, dây chùng võng, chữ DÂY CHÙNG", TruocLong],
  ngonChai: ["đầu bốn ngón tay trái thợ sửa xe, vệt chai ngang như hằn dây đàn, dầu máy trong khe móng", NgonChai],
  giayLe: ["tờ giấy viết tay LỄ MỞ PHỦ, từng dòng lễ, dòng cuối 75.000.000 khoanh đỏ (thầy bán lễ)", GiayLe],
  tinNhan: ["điện thoại, tin nhắn của 'Thầy cả' đòi lễ khai đàn 20 triệu, dọa Thánh hành", TinNhan],
  danGay: ["bao tải mở trên gác xép: cây đàn nguyệt gãy cần, mặt nứt, dây rối, bụi trong nắng", DanGay],
  liveCung: ["màn hình livestream của thầy, mặt thầy cứng lưỡi, bình luận chạy 'KHÔNG CÓ CĂN???'", LiveCung],
};
export const CLOSEUP_CV = Object.keys(CLOSEUP_CV_LIST);
export const CLOSEUP_CV_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_CV_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCV: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_CV_LIST[item]?.[1];
  return C ? <C /> : null;
};
