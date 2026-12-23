import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { AnhCuu, AnhThayVang, AnhTron, BanPhim, BanTay, Bong, BongCuc, Chu, DauTrang, DienThoaiTo, di, KhungAnh, MH, NGA, nhip, OGo, ToTien, useMa, VIEN, XANH } from "./KhongThayDo";

/* CẬN CẢNH của tập "Không có thầy nào cả" (15/12/2026). Điện thoại luôn là vật nằm trong cảnh (chiếu, bàn, ngăn kéo), nền tối;
 * tin ba đứa xanh lạnh, tin ông Cửu ngà ấm. Phụ đề đặt ở y≈1640. */

/* ---------- nền đặt máy ---------- */
const Chieu: React.FC<{ toi?: number }> = ({ toi = 0.55 }) => (
  <g>
    <rect width={W} height={H} fill="#D8BA78" />
    {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={0} y1={i * 49} x2={W} y2={i * 49 + 20} stroke="#B89650" strokeWidth={6} />)}
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 98} y1={0} x2={i * 98 - 30} y2={H} stroke="#C7A55E" strokeWidth={9} />)}
    <path d={`M30 -20 L0 ${H + 20} M1060 -20 L1034 ${H + 20}`} stroke="#B8423A" strokeWidth={26} />
    {[[60, 1780], [980, 180], [1010, 1500], [70, 420]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 44} L${x + 38} ${y} L${x} ${y + 44} L${x - 38} ${y}Z`} fill="#B8423A" stroke="#7A2A24" strokeWidth={5} />)}
    <rect width={W} height={H} fill="#081418" opacity={toi} />
  </g>
);
const Go: React.FC<{ toi?: number; c?: string }> = ({ toi = 0.4, c = "#8A5C38" }) => (
  <g>
    <rect width={W} height={H} fill={c} />
    {Array.from({ length: 7 }).map((_, i) => <g key={i}><path d={`M0 ${i * 290} H${W}`} stroke="#00000055" strokeWidth={8} /><path d={`M0 ${i * 290 + 90} q280 ${(i % 3) * 20 - 20} 560 6 t560 ${i * 4 - 14} M0 ${i * 290 + 190} q240 24 600 -8 t500 12`} stroke="#00000026" strokeWidth={7} fill="none" /></g>)}
    <rect width={W} height={H} fill="#0A0D12" opacity={toi} />
  </g>
);
const Chop: React.FC<{ at: number }> = ({ at }) => { const f = useCurrentFrame(); return f >= at && f < at + 10 ? <rect width={W} height={H} fill="#fff" opacity={di(f, at, at + 10, 0.9, 0)} /> : null; };
const Quang: React.FC<{ x: number; y: number; r: number; c?: string; o?: number }> = ({ x, y, r, c = "#63DDE6", o = 0.6 }) => {
  const id = useMa();
  return <g style={{ mixBlendMode: "screen" }}><defs><radialGradient id={`c${id}`}><stop offset="0%" stopColor={c} stopOpacity={0.8} /><stop offset="42%" stopColor={c} stopOpacity={0.28} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#c${id})`} opacity={o} /></g>;
};
/* quầng sáng ngà khi ông Cửu tự gõ */
const AmLen: React.FC<{ a: number; b: number; o?: number }> = ({ a, b, o = 0.5 }) => { const f = useCurrentFrame(); return <Quang x={540} y={880} r={1250} c="#FFE0A0" o={di(f, a, b, 0, o)} />; };
/* nội dung chat trượt lên */
const Cuon: React.FC<{ tu: number; den: number; a: number; b: number; id: string; h?: number; children: React.ReactNode }> = ({ tu, den, a, b, id, h = 1074, children }) => {
  const f = useCurrentFrame();
  const t = di(f, a, b); const e = t * t * (3 - 2 * t);
  return <g><defs><clipPath id={id}><rect x={0} y={208} width={MH.w} height={h} /></clipPath></defs><g clipPath={`url(#${id})`}><g transform={`translate(0 ${tu + (den - tu) * e})`}>{children}</g></g></g>;
};

/* ảnh con bê khách gửi: cạnh cọc chuồng, mép ảnh lấp ló hoa vàng */
const AnhBe: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const id = useMa();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><clipPath id={`be${id}`}><rect width={560} height={420} rx={34} /></clipPath></defs>
      <g clipPath={`url(#be${id})`}>
        <rect width={560} height={420} fill="#BFD6BE" /><rect y={250} width={560} height={170} fill="#B48A5C" /><path d="M0 250 Q120 210 250 244 Q400 206 560 246 L560 270 L0 270Z" fill="#6E9450" />
        <rect x={34} y={40} width={26} height={320} fill="#8A6440" stroke={VIEN} strokeWidth={5} /><rect x={496} y={40} width={26} height={320} fill="#8A6440" stroke={VIEN} strokeWidth={5} /><path d="M0 60 L560 40 L560 0 L0 0Z" fill="#C4A264" stroke={VIEN} strokeWidth={5} /><path d="M40 160 H520" stroke="#9A744A" strokeWidth={18} />
        {/* bê vàng */}
        <path d="M200 340 l-4 -76 M240 344 l0 -70 M376 340 l4 -76 M412 336 l-2 -80" stroke="#B5713A" strokeWidth={24} strokeLinecap="round" />
        <path d="M170 210 Q176 160 260 164 L390 158 Q442 160 440 222 Q438 280 380 282 L230 284 Q168 280 170 210Z" fill="#CE8A4C" stroke={VIEN} strokeWidth={6} /><path d="M440 190 q44 24 34 90" stroke={VIEN} strokeWidth={7} fill="none" /><path d="M470 270 l14 34 l-28 -6Z" fill="#6A4020" />
        <path d="M126 150 Q96 130 84 150 Q92 178 128 172Z M220 138 Q246 112 262 130 Q256 160 222 162Z" fill="#CE8A4C" stroke={VIEN} strokeWidth={5} />
        <path d="M122 140 Q170 108 226 140 L218 226 Q204 266 172 266 Q142 264 132 226Z" fill="#D8985A" stroke={VIEN} strokeWidth={6} /><ellipse cx={174} cy={244} rx={34} ry={24} fill="#F0C9A0" stroke={VIEN} strokeWidth={5} /><circle cx={162} cy={242} r={5} fill={VIEN} /><circle cx={186} cy={242} r={5} fill={VIEN} />
        {[148, 202].map((ex) => <g key={ex}><ellipse cx={ex} cy={180} rx={13} ry={15} fill="#2A1A14" /><circle cx={ex + 4} cy={175} r={5} fill="#fff" /></g>)}
        <path d="M136 226 Q174 286 216 226" stroke="#E2CF9C" strokeWidth={9} fill="none" /><path d="M176 268 Q220 330 46 200" stroke="#E2CF9C" strokeWidth={8} fill="none" />
        {[[500, 398, 0.9], [440, 420, 0.8], [548, 344, 0.7], [22, 412, 0.8]].map(([a, b, k], i) => <BongCuc key={i} x={a} y={b} s={k} r={i * 17} />)}
      </g>
      <rect width={560} height={420} rx={34} fill="none" stroke="#3A4C54" strokeWidth={5} />
    </g>
  );
};
/* ảnh hành lang bệnh viện khách gửi */
const AnhVien: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const id = useMa();
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs><clipPath id={`vi${id}`}><rect width={560} height={400} rx={34} /></clipPath></defs>
      <g clipPath={`url(#vi${id})`}>
        <rect width={560} height={400} fill="#D6E6E2" /><path d="M0 0 L200 110 L200 270 L0 400Z" fill="#BCD4CE" /><path d="M560 0 L360 110 L360 270 L560 400Z" fill="#BCD4CE" /><path d="M0 400 L200 270 L360 270 L560 400Z" fill="#8FB0AC" /><path d="M0 0 L200 110 L360 110 L560 0Z" fill="#F2F8F4" /><path d="M250 20 L310 20 L296 96 L264 96Z" fill="#fff" />
        <rect x={236} y={150} width={88} height={120} fill="#7FA8B0" stroke={VIEN} strokeWidth={4} /><rect x={220} y={116} width={120} height={28} fill="#C2342A" /><Chu x={280} y={138} s={21} w={800} giua>CẤP CỨU</Chu>
        <path d="M330 300 L500 300 L520 344 L340 344Z" fill="#F8FAFA" stroke={VIEN} strokeWidth={5} /><ellipse cx={376} cy={296} rx={30} ry={17} fill="#fff" stroke={VIEN} strokeWidth={4} /><circle cx={384} cy={286} r={22} fill="#F0CBA8" stroke={VIEN} strokeWidth={4} /><path d="M362 284 q20 -30 44 0 q-20 -12 -44 0Z" fill={VIEN} /><path d="M406 300 Q450 270 500 300 L512 340 L404 340Z" fill="#8CC0C8" stroke={VIEN} strokeWidth={4} /><path d="M356 344 v34 M504 344 v34" stroke={VIEN} strokeWidth={6} /><path d="M520 300 v-150 h-24" stroke="#8A9A9E" strokeWidth={6} fill="none" /><rect x={484} y={150} width={24} height={42} rx={6} fill="#EAF6F8" stroke={VIEN} strokeWidth={3} />
      </g>
      <rect width={560} height={400} rx={34} fill="none" stroke="#3A4C54" strokeWidth={5} />
    </g>
  );
};

/* ---------- các khung chat ---------- */
const DangSoan: React.FC = () => {
  return (<g><Chieu /><DienThoaiTo y={500} s={0.94} x={138} r={-3}>
    <DauTrang soan />
    <Bong y={244} ai="khach" anh="ba" lines={["Thầy ơi, thầy còn", "thức không ạ?"]} />
    <Bong y={432} ai="cuu" lines={["Tôi đây. Cô nói đi."]} hien={14} go={[18, 60]} />
    <BanPhim y={640} nhan />
  </DienThoaiTo></g>);
};

/* khách Hoa Cúc Vàng: ba nấc cuộn */
const TIN_CUC = (
  <g>
    <Bong y={244} ai="khach" anh="cuc" lines={["chao thay a"]} />
    <Bong y={366} ai="khach" anh="cuc" lines={["toi ko biet viet dau", "thay thong cam nhe"]} />
    <Bong y={550} ai="gia" lines={["Thầy nghe đây."]} />
    <Bong y={674} ai="khach" anh="cuc" lines={["con trai toi hok xa", "dao nay goi ve cu", "nge no ho"]} />
    <Bong y={920} ai="khach" anh="cuc" lines={["ho ve dem thay a", "toi lo lam"]} />
    <g transform="translate(0 1104)"><AnhTron x={62} y={44} r={40} kieu="cuc" /><AnhBe x={118} y={0} /></g>
    <Bong y={1544} ai="khach" anh="cuc" lines={["nha nuoi dc con be", "thay co le nao cho", "chau no khoe ko a"]} />
    <Bong y={1780} ai="khach" anh="cuc" lines={["toi chi co nhu the"]} />
  </g>
);
const Cuc: React.FC<{ nac: 1 | 2 | 3 }> = ({ nac }) => {
  const id = useMa();
  const [a, b] = nac === 1 ? [0, 0] : nac === 2 ? [-210, -440] : [-640, -800];
  return (<g><Chieu toi={0.42} /><DienThoaiTo r={nac === 2 ? 2 : -1.5}>
    <Cuon id={`cu${id}`} tu={a} den={b} a={4} b={44}>{TIN_CUC}</Cuon>
    <rect width={MH.w} height={208} fill="#15232A" />
    <Chu x={54} y={46} s={30} c="#A9BDC2">21:14</Chu><AnhTron x={100} y={128} r={58} kieu="cuc" /><Chu x={182} y={120} s={48} w={800}>Hoa Cúc Vàng</Chu><Chu x={182} y={172} s={34} w={600} c="#8FB0B6">nhắn cho Thầy Tâm An</Chu><line x1={0} y1={206} x2={MH.w} y2={206} stroke="#2C414A" strokeWidth={3} />
    <OGo />
  </DienThoaiTo></g>);
};

/* đêm đầu tiên: khách hỏi con đau bụng, rồi chữ tự hiện */
const Dau: React.FC<{ go?: boolean }> = ({ go }) => {
  const [a1, b1, a2, b2, a3, b3] = nhip("dauGo", [10, 40, 60, 110, 130, 190]);
  return (<g><Chieu /><DienThoaiTo r={1.2}>
    {go ? (
      <g>
        <Bong y={236} ai="khach" anh="ba" lines={["con toi dau bung 3 hom"]} s={42} />
        <Bong y={370} ai="cuu" lines={["Đừng chuyển tiền."]} s={54} hien={a1 - 6} go={[a1, b1]} />
        <Bong y={520} ai="cuu" lines={["Cháu đau bên phải", "phải không?"]} s={54} hien={a2 - 6} go={[a2, b2]} />
        <Bong y={744} ai="cuu" lines={["Đưa cháu đi viện.", "Đi ngay bây giờ."]} s={54} hien={a3 - 6} go={[a3, b3]} />
        <BanPhim nhan />
      </g>
    ) : (
      <g>
        <Bong y={244} ai="khach" anh="ba" lines={["Thầy ơi cứu con tôi"]} />
        <Bong y={372} ai="khach" anh="ba" lines={["Cháu đau bụng ba hôm", "nay rồi, sốt nữa"]} hien={12} />
        <Bong y={560} ai="khach" anh="ba" lines={["Cúng thế nào cho khỏi", "hả thầy?"]} hien={44} />
        <Bong y={748} ai="khach" anh="ba" lines={["Tôi gửi lễ ngay ạ"]} hien={78} />
        <BanPhim nhan />
      </g>
    )}
    <DauTrang soan />
  </DienThoaiTo>{go && <AmLen a={a1} b={b1 + 30} o={0.42} />}</g>);
};

const Vien: React.FC = () => (<g><Chieu toi={0.2} /><DienThoaiTo r={-1.6}>
  <Bong y={236} ai="cuu" lines={["Đi ngay bây giờ."]} />
  <g transform="translate(0 376)"><AnhTron x={62} y={44} r={40} kieu="ba" /><AnhVien x={118} y={0} /></g>
  <Bong y={802} ai="khach" anh="ba" lines={["Bác sĩ bảo chậm nửa", "ngày là vỡ ruột thừa"]} hien={30} />
  <Bong y={994} ai="khach" anh="ba" lines={["Tôi lạy thầy!", "Thầy cứu con tôi"]} hien={66} />
  <DauTrang gio="6:31" phu="Thầy Tâm An trả lời lúc 2:07" /><OGo y={1306} />
</DienThoaiTo></g>);

/* cuối tin nhắn có tên ký */
const CuuDay: React.FC = () => {
  const f = useCurrentFrame();
  const [a] = nhip("cuuDay", [44]);
  const k = di(f, a, a + 20);
  return (<g><Chieu toi={0.2} /><DienThoaiTo x={-268} y={-180} s={1.56} r={-2}>
    <rect y={200} width={MH.w} height={1300} fill="#0D1519" />
    <rect x={196} y={280} width={640} height={590} rx={40} fill={NGA} />
    {["Đừng chuyển tiền.", "Cháu đau bên phải", "phải không?", "Đưa cháu đi viện.", "Đi ngay bây giờ."].map((l, i) => <Chu key={i} x={236} y={350 + i * 62} s={44} w={700} c="#5A4624">{l}</Chu>)}
    <line x1={236} y1={690} x2={790} y2={690} stroke="#C9B27E" strokeWidth={3} />
    <g opacity={0.35 + 0.65 * k}><Chu x={516} y={806} s={94 + k * 12} w={900} giua c="#6A1E12">Cửu đây.</Chu></g>
    <path d={`M320 836 Q516 ${850} ${320 + 392 * k} 832`} stroke="#B8322C" strokeWidth={9 * k} strokeLinecap="round" fill="none" opacity={k} />
    <Chu x={770} y={930} s={34} phai w={600} c="#8FB0B6">gửi lúc 2:07</Chu>
  </DienThoaiTo></g>);
};

const DoaCuc: React.FC = () => {
  const f = useCurrentFrame();
  const [a, b] = nhip("doaCuc", [30, 110]);
  return (<g><Chieu toi={0.62} /><DienThoaiTo r={2.4} quang="#3FA8D8">
    <Bong y={244} ai="khach" anh="cuc" lines={["toi ban be roi thay a"]} s={44} />
    <Bong y={366} ai="khach" anh="cuc" lines={["dang ra ngan hang"]} s={44} />
    <Bong y={500} ai="gia" lines={["Không chuyển trước", "mười giờ, con trai bà", "không qua được", "mùa đông này."]} s={54} hien={a - 6} go={[a, b]} />
    <BanPhim nhan={f > a && f < b} mau="#6FD0D8" />
    <DauTrang gio="9:47" phu="đang trả lời: Hoa Cúc Vàng" />
  </DienThoaiTo><rect width={W} height={H} fill="#0A2A4A" opacity={0.16} /></g>);
};

/* Kiên kéo ngược lên đọc */
const Keo: React.FC<{ nac: 1 | 2 }> = ({ nac }) => {
  const f = useCurrentFrame();
  const id = useMa();
  const n = nhip("keo1", [10, 50, 90]);
  const m = nhip("keo2", [10, 60]);
  const sg = (a: number) => di(f, a, a + 12);
  return (<g><Chieu toi={0.66} /><DienThoaiTo r={nac === 1 ? -1 : 1} quang="#E8C070">
    {nac === 1 ? (
      <Cuon id={`ke${id}`} tu={-760} den={0} a={0} b={Math.max(20, n[0])}>
        <Bong y={250} ai="khach" anh="cuc" lines={["con trai toi hok xa"]} s={54} sang={sg(n[0])} />
        <Bong y={440} ai="khach" anh="cuc" lines={["ho ve dem thay a"]} s={54} sang={sg(n[1])} />
        <g transform="translate(0 620)"><AnhTron x={62} y={44} r={40} kieu="cuc" /><AnhBe x={118} y={0} /><rect x={112} y={-6} width={572} height={432} rx={40} fill="none" stroke="#FFC928" strokeWidth={9} opacity={sg(n[2])} /></g>
        <Bong y={1100} ai="khach" anh="cuc" lines={["nha nuoi dc con be"]} s={50} />
        <Bong y={1260} ai="gia" lines={["Lễ ba mươi triệu."]} /><Bong y={1400} ai="khach" anh="cuc" lines={["thay cho toi xin khat"]} /><Bong y={1540} ai="gia" lines={["Không khất được."]} /><Bong y={1680} ai="khach" anh="cuc" lines={["vang toi lo duoc"]} />
      </Cuon>
    ) : (
      <g>
        <Bong y={256} ai="khach" anh="cuc" lines={["hom qua toi ban be", "roi thay a"]} s={54} sang={sg(m[0])} />
        <g transform="translate(0 490)"><AnhTron x={62} y={44} r={40} kieu="cuc" /><rect x={118} y={0} width={500} height={330} rx={34} fill="#C9A06A" stroke="#3A4C54" strokeWidth={5} /><path d="M118 230 Q300 190 618 240 L618 296 Q610 330 580 330 L156 330 Q120 326 118 296Z" fill="#A8794A" />
          <path d="M220 190 Q360 120 510 196 Q520 280 366 290 Q214 282 220 190Z" fill="#F3E7D4" stroke={VIEN} strokeWidth={5} />
          {[320, 410].map((x) => <g key={x}><circle cx={x} cy={214} r={31} fill="none" stroke="#E8B020" strokeWidth={13} /><circle cx={x} cy={214} r={38} fill="none" stroke="#8A5A08" strokeWidth={3} /><circle cx={x} cy={214} r={24} fill="none" stroke="#8A5A08" strokeWidth={3} /><circle cx={x} cy={247} r={9} fill="#FFDC6A" stroke="#8A5A08" strokeWidth={3} /></g>)}</g>
        <Bong y={856} ai="khach" anh="cuc" lines={["hom nay ban not", "doi khuyen me toi cho"]} s={52} sang={sg(m[1])} />
        <Bong y={1062} ai="khach" anh="cuc" lines={["du 40 trieu roi thay"]} s={52} />
      </g>
    )}
    <rect width={MH.w} height={208} fill="#15232A" /><Chu x={54} y={46} s={30} c="#A9BDC2">9:50</Chu><AnhTron x={100} y={128} r={58} kieu="cuc" /><Chu x={182} y={120} s={48} w={800}>Hoa Cúc Vàng</Chu><Chu x={182} y={172} s={34} w={600} c="#8FB0B6">nhắn cho Thầy Tâm An</Chu><line x1={0} y1={206} x2={MH.w} y2={206} stroke="#2C414A" strokeWidth={3} />
    <OGo />
  </DienThoaiTo></g>);
};

/* máy riêng của Kiên: màn hình khóa, thông báo tự hiện */
const Rieng: React.FC<{ go?: boolean }> = ({ go }) => {
  const f = useCurrentFrame();
  const id = useMa();
  const rung = !go && f < 60 ? Math.sin(f * 2.3) * 5 * (f % 30 < 18 ? 1 : 0) : 0;
  const [a1, b1, a2, b2] = nhip("riengGo", [12, 24, 50, 90]);
  const k = di(f, 6, 18);
  return (
    <g><Chieu toi={0.7} />
      <g transform={`translate(${rung} 0)`}><DienThoaiTo quang={go ? "#FFE2A0" : "#9CC0F0"} vo="#2E4A6A">
        <defs><linearGradient id={`kh${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1B2A48" /><stop offset="60%" stopColor="#3B4A6E" /><stop offset="100%" stopColor="#8A6A6E" /></linearGradient></defs>
        <rect width={MH.w} height={MH.h} fill={`url(#kh${id})`} /><path d="M0 1180 Q200 1060 430 1150 Q640 1040 856 1140 L856 1416 L0 1416Z" fill="#1E2A3A" /><path d="M0 1290 Q300 1200 856 1300 L856 1416 L0 1416Z" fill="#162030" />
        <Chu x={428} y={250} s={150} w={700} giua>9:50</Chu><Chu x={428} y={316} s={40} w={600} giua c="#C8D2E6">Thứ Năm, ngày 28</Chu>
        {go ? (
          <g><rect x={36} y={450} width={784} height={560} rx={52} fill={NGA} opacity={0.97} /><AnhTron x={140} y={560} r={72} nhin={0} vien="#B99A58" /><Chu x={240} y={552} s={48} w={800} c="#3A2A14">Thầy Tâm An</Chu><Chu x={240} y={608} s={36} w={600} c="#8A744A">bây giờ</Chu>
            <Chu x={90} y={790} s={104} w={900} c="#2E1E0C">{"Kiên.".slice(0, Math.floor(di(f, a1, b1, 0, 5.99)))}</Chu>
            <Chu x={90} y={930} s={92} w={900} c="#2E1E0C">{"Mẹ cháu đấy.".slice(0, Math.floor(di(f, a2, b2, 0, 12.99)))}</Chu></g>
        ) : (
          <g opacity={k} transform={`translate(0 ${(1 - k) * -80})`}><rect x={36} y={450} width={784} height={240} rx={52} fill={NGA} /><AnhTron x={140} y={570} r={72} vien="#B99A58" /><Chu x={240} y={558} s={50} w={800} c="#3A2A14">Thầy Tâm An</Chu><Chu x={240} y={624} s={42} w={600} c="#7A643A">đã gửi cho bạn một tin</Chu></g>
        )}
        <circle cx={428} cy={1330} r={40} fill="none" stroke="#C8D2E6" strokeWidth={5} opacity={0.5} />
      </DienThoaiTo></g></g>
  );
};

/* gọi về: 9:52 */
const Goi: React.FC = () => {
  const f = useCurrentFrame();
  return (<g><Chieu toi={0.68} /><DienThoaiTo vo="#2E4A6A" nen="#16222E" quang="#9CC0F0">
    <Chu x={428} y={150} s={120} w={700} giua>9:52</Chu>
    {[0, 1, 2].map((i) => { const k = ((f + i * 22) % 66) / 66; return <circle key={i} cx={428} cy={540} r={170 + k * 190} fill="none" stroke="#E8B43A" strokeWidth={7} opacity={1 - k} />; })}
    <circle cx={428} cy={540} r={168} fill="#2E6A3A" /><BongCuc x={428} y={540} s={3.1} /><circle cx={428} cy={540} r={168} fill="none" stroke="#F2E6C4" strokeWidth={9} />
    <Chu x={428} y={850} s={110} w={900} giua>Mẹ</Chu><Chu x={428} y={926} s={44} w={600} giua c="#9DB4BE">{`đang gọi${".".repeat(1 + Math.floor(f / 12) % 3)}`}</Chu>
    <circle cx={250} cy={1190} r={78} fill="#2E4450" /><path d="M232 1166 h36 v48 h-36Z M222 1226 q28 20 56 0" stroke="#CFDDE2" strokeWidth={8} fill="none" /><circle cx={606} cy={1190} r={78} fill="#C23A30" /><path d="M566 1200 q40 -40 80 0 l-10 20 l-22 -10 l-2 -14 q-12 -4 -24 0 l-2 14 l-20 10Z" fill="#fff" />
  </DienThoaiTo></g>);
};

/* lập trang mới + ảnh thầy áo vàng; mo = nhòe đi, hiện ra ông Cửu */
const TrangMoi: React.FC<{ mo?: boolean }> = ({ mo }) => {
  const f = useCurrentFrame();
  const id = useMa();
  const [a, b] = mo ? nhip("moDan", [50, 130]) : [9999, 10000];
  const k = di(f, a, b);
  const nhoe = Math.sin(Math.min(1, k) * Math.PI) * 17;
  const hien = mo ? Math.max(0, Math.min(1, (k - 0.36) / 0.36)) : 0;
  return (<g><Go toi={0.5} /><DienThoaiTo r={mo ? 0 : 2} quang={mo ? "#F0D8A0" : "#5FD6E0"}>
    <rect width={MH.w} height={360} fill="#7A1E18" />{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={i * 110} cy={60} r={70} fill="none" stroke="#B5523A" strokeWidth={8} />)}
    <Chu x={54} y={48} s={30} c="#F2DFC0">{mo ? "23:41" : "23:40"}</Chu>
    <defs><filter id={`nh${id}`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={nhoe / 2.6} /></filter><clipPath id={`tr${id}`}><circle cx={428} cy={560} r={318} /></clipPath></defs>
    <circle cx={428} cy={560} r={332} fill="#0D1519" />
    <g clipPath={`url(#tr${id})`}><g transform="translate(428 640) scale(2.9)" style={{ filter: nhoe > 0.3 ? `url(#nh${id})` : undefined }}><g opacity={1 - hien}><AnhThayVang /></g>{hien > 0 && <g opacity={hien}><AnhCuu /></g>}</g></g>
    <circle cx={428} cy={560} r={318} fill="none" stroke="#F2E6C4" strokeWidth={12} />
    <Chu x={428} y={976} s={66} w={900} giua>Thầy Đại Duyên</Chu>
    <Chu x={428} y={1040} s={38} w={600} giua c="#8FB0B6">{mo ? "ảnh đã tải lên 1 phút trước" : "Trang mới lập"}</Chu>
    {!mo && <g><circle cx={662} cy={786} r={56} fill="#2A7AC8" stroke="#0D1519" strokeWidth={9} /><path d="M634 776 h14 l8 -12 h16 l8 12 h14 v34 h-60Z" fill="#fff" /><circle cx={664} cy={792} r={10} fill="#2A7AC8" /></g>}
    <rect x={70} y={1100} width={340} height={96} rx={26} fill={XANH} /><Chu x={240} y={1162} s={42} w={800} giua>Nhắn tin</Chu><rect x={446} y={1100} width={340} height={96} rx={26} fill="#2A3A42" /><Chu x={616} y={1162} s={42} w={800} giua c="#C8D6DA">Giới thiệu</Chu>
    <rect x={70} y={1230} width={716} height={190} rx={26} fill="#15232A" />
  </DienThoaiTo></g>);
};

/* ---------- ĐÔI MẮT ---------- ảnh đại diện phóng to, con ngươi trượt sang phải */
const Mat: React.FC<{ kien?: boolean }> = ({ kien }) => {
  const f = useCurrentFrame();
  const [a, b] = nhip("mat", [70, 110]);
  const nhin = kien ? 1 : interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (kien)
    return (<g><Chieu toi={0.7} /><DienThoaiTo x={-250} y={240} s={0.92} r={-4} quang="#CFE8E8">
      <DauTrang gio="6:40" nhin={1} phu="đang hoạt động" /><rect y={208} width={MH.w} height={1210} fill="#0A1013" /><g transform="translate(470 800) scale(3.6)"><AnhCuu nhin={1} /></g>
    </DienThoaiTo></g>);
  return (
    <g><rect width={W} height={H} fill="#0A1013" />
      <g transform={`translate(540 ${1010}) scale(${6.6 + di(f, 0, 160) * 0.5})`}><AnhCuu nhin={nhin} /></g>
      {/* vòng tròn ảnh đại diện, lưới điểm ảnh rất nhẹ */}
      <path d={`M0 0 H${W} V${H} H0Z M540 250 A690 690 0 1 0 541 250Z`} fillRule="evenodd" fill="#0A1013" opacity={0.96} /><circle cx={540} cy={940} r={690} fill="none" stroke="#E8E2D0" strokeWidth={14} />
      <g opacity={0.06}>{Array.from({ length: 48 }).map((_, i) => <line key={i} x1={0} y1={i * 40} x2={W} y2={i * 40} stroke="#000" strokeWidth={5} />)}</g>
      <rect width={W} height={H} fill="#3FD0D8" opacity={0.06} /></g>
  );
};

/* ---------- KHE NGĂN BÀN ---------- sát khe gỗ: sáng đập theo ba tiếng tinh, bụi bay, bóng ổ khóa */
const Khe: React.FC = () => {
  const f = useCurrentFrame();
  const t3 = nhip("tinhKhe", [10, 34, 58]);
  const dap = t3.reduce((a, t) => a + (f >= t ? Math.exp(-(f - t) / 14) : 0), 0);
  const s = Math.min(1.25, 0.34 + dap);
  const id = useMa();
  return (
    <g>
      <defs><linearGradient id={`l${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7DEFF4" stopOpacity={0} /><stop offset="100%" stopColor="#A8FAFB" stopOpacity={0.75} /></linearGradient><linearGradient id={`d${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#A8FAFB" stopOpacity={0.6} /><stop offset="100%" stopColor="#7DEFF4" stopOpacity={0} /></linearGradient></defs>
      <rect width={W} height={H} fill="#17110E" />
      {/* mặt bàn phía trên, mặt ngăn kéo phía dưới */}
      <rect width={W} height={900} fill="#3A281C" /><rect y={960} width={W} height={960} fill="#4A3222" />
      {[150, 330, 520, 700].map((y, i) => <path key={i} d={`M0 ${y} q270 ${i * 14 - 20} 540 8 t540 -10`} stroke="#241811" strokeWidth={11} fill="none" />)}
      {[1120, 1330, 1560, 1780].map((y, i) => <path key={i} d={`M0 ${y} q300 ${20 - i * 12} 560 -6 t520 12`} stroke="#2C1D13" strokeWidth={11} fill="none" />)}
      <ellipse cx={240} cy={1440} rx={54} ry={26} fill="none" stroke="#2C1D13" strokeWidth={10} /><ellipse cx={240} cy={1440} rx={24} ry={11} fill="#2C1D13" />
      {/* khe sáng */}
      <rect y={896} width={W} height={68} fill="#0A0706" />
      <rect y={912} width={W} height={34} fill="#EFFFFF" opacity={Math.min(1, s)} /><rect y={902} width={W} height={56} fill="#7DEFF4" opacity={0.5 * s} />
      {/* bên trong khe: mép ba cái máy */}
      {[190, 520, 850].map((x, i) => <g key={x}><rect x={x - 112} y={926} width={224} height={26} rx={8} fill="#10161A" /><rect x={x - 100} y={918} width={200} height={9} rx={4} fill="#FFFFFF" opacity={f >= t3[i] ? Math.min(1, 0.4 + Math.exp(-(f - t3[i]) / 18)) : 0.12} /></g>)}
      <path d="M-60 180 L1140 180 L1080 906 L0 906Z" fill={`url(#l${id})`} opacity={0.55 * s} style={{ mixBlendMode: "screen" }} /><path d="M0 954 L1080 954 L1180 1760 L-100 1760Z" fill={`url(#d${id})`} opacity={0.6 * s} style={{ mixBlendMode: "screen" }} />
      {/* ổ khóa đồng giữa ngăn */}
      <g transform={`translate(540 ${1190 + dap * 3})`}><path d="M-74 -56 v-76 q0 -78 74 -78 q74 0 74 78 v76" fill="none" stroke={VIEN} strokeWidth={46} /><path d="M-74 -56 v-76 q0 -78 74 -78 q74 0 74 78 v76" fill="none" stroke="#B9C2C8" strokeWidth={30} /><rect x={-132} y={-64} width={264} height={222} rx={26} fill="#B8893A" stroke={VIEN} strokeWidth={10} /><path d="M-116 -46 h232" stroke="#FFE7A8" strokeWidth={9} opacity={Math.min(1, s)} /><circle cy={28} r={25} fill={VIEN} /><path d="M-11 30 h22 l10 66 h-42Z" fill={VIEN} /></g>
      {Array.from({ length: 34 }).map((_, i) => { const k = ((f * (0.5 + (i % 4) * 0.2) + i * 29) % 260) / 260; return <circle key={i} cx={(i * 149) % W + Math.sin(f / 19 + i) * 20} cy={900 - k * 640} r={2.4 + (i % 3) * 1.6} fill="#DFFFFF" opacity={Math.min(1, s) * 0.8 * Math.sin(k * Math.PI)} />; })}
      {t3.map((b, i) => { const k = di(f, b, b + 46); return f >= b && k < 1 ? <Chu key={i} x={[210, 860, 530][i]} y={[640, 560, 420][i] - k * 90} s={[110, 124, 146][i]} w={900} giua c="#E4FFFF" o={1 - k}>Tinh</Chu> : null; })}
    </g>
  );
};

/* ngăn bàn mở ra: ba máy cùng sáng một câu */
const NganMo: React.FC = () => {
  const f = useCurrentFrame();
  const k = di(f, 2, 30), e = k * (2 - k);
  return (
    <g><rect width={W} height={H} fill="#6A4A30" /><rect width={W} height={330} fill="#A8784A" stroke={VIEN} strokeWidth={8} />{[90, 200].map((y) => <path key={y} d={`M0 ${y} q280 20 560 -6 t520 10`} stroke="#8A5E36" strokeWidth={9} fill="none" />)}
      <g transform={`translate(0 ${(1 - e) * -760})`}><clipPath id="ktNgan"><rect x={0} y={330 + (1 - e) * 760} width={W} height={1600} /></clipPath><g clipPath="url(#ktNgan)">
        <rect x={60} y={300} width={960} height={1200} fill="#2E2018" stroke={VIEN} strokeWidth={10} /><rect x={100} y={330} width={880} height={1120} fill="#3E2C20" />
        {[[250, 800, -7], [544, 850, 3], [836, 800, 8]].map(([x, y, r], i) => (
          <g key={i}><Quang x={x} y={y} r={430} c="#FFE2A0" o={0.55 + 0.1 * Math.sin(f / 8 + i)} /><g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-134} y={-270} width={268} height={540} rx={38} fill={["#17171D", "#4A2226", "#3C3450"][i]} stroke={VIEN} strokeWidth={8} /><rect x={-118} y={-244} width={236} height={488} rx={24} fill="#0F1B20" /><AnhTron x={-76} y={-196} r={28} /><rect x={-36} y={-210} width={120} height={14} rx={7} fill="#DCE6E4" /><rect x={-36} y={-186} width={80} height={10} rx={5} fill="#6E8A90" />
            {[0, 1, 2, 3, 4].map((n) => <g key={n}><rect x={-86} y={-140 + n * 74} width={190} height={60} rx={18} fill={NGA} /><rect x={-68} y={-124 + n * 74} width={150} height={10} rx={5} fill="#7A5E30" /><rect x={-68} y={-104 + n * 74} width={96} height={10} rx={5} fill="#7A5E30" /></g>)}</g></g>
        ))}
        <g transform="translate(860 1330) rotate(-12)"><rect x={-70} y={-34} width={140} height={72} rx={8} fill="#E8D06A" stroke={VIEN} strokeWidth={5} /><path d="M-50 -10 h84 M-50 14 h60" stroke="#8A6A1A" strokeWidth={6} /></g><path d="M170 1330 l120 -46 l14 34 l-120 46Z" fill="#3E7A9A" stroke={VIEN} strokeWidth={5} /><circle cx={420} cy={1360} r={30} fill="#C9CDD2" stroke={VIEN} strokeWidth={5} /><circle cx={420} cy={1360} r={12} fill="#3E2C20" />
        <rect x={60} y={1450} width={960} height={150} fill="#A87244" stroke={VIEN} strokeWidth={10} /><circle cx={540} cy={1526} r={30} fill="#D8B860" stroke={VIEN} strokeWidth={8} /></g></g>
    </g>
  );
};

/* mười bảy khách, cùng một câu */
const MuoiBay: React.FC = () => {
  const f = useCurrentFrame();
  const [a1, b1, a2, b2] = nhip("muoiBay", [8, 70, 90, 170]);
  const mau = ["#8C6A8E", "#5A7A8A", "#8A5A4A", "#5E7A54", "#A8843A", "#6A6A9A"];
  const hang = [6, 5, 6]; let n = 0;
  const l1 = "Tôi không lấy tiền của ai bao giờ.", l2 = "Ai lấy, người ấy không phải tôi.";
  const c1 = Math.floor(di(f, a1, b1, 0, l1.length + 0.9)), c2 = Math.floor(di(f, a2, b2, 0, l2.length + 0.9));
  const cat = (l: string, c: number, i: number, j: number) => l.slice(i, Math.min(j, Math.max(i, c)));
  return (
    <g><rect width={W} height={H} fill="#0B1216" /><Quang x={540} y={860} r={900} c="#FFE0A0" o={0.5} />
      {[-1, 0, 1].map((r) => hang[r + 1] && Array.from({ length: hang[r + 1] }).map((_, i) => {
        const id = n++; const tong = hang[r + 1]; const x = 540 + (i - (tong - 1) / 2) * 168; const y = r === -1 ? 270 : r === 0 ? 1330 : 1500;
        const k = di(f, 4 + id * 3, 14 + id * 3);
        return <g key={id} opacity={k} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * k})`}><line x1={0} y1={0} x2={(540 - x) * 0.5} y2={(850 - y) * 0.5} stroke={NGA} strokeWidth={3} opacity={0.22} /><circle r={62} fill={mau[id % 6]} stroke={NGA} strokeWidth={6} /><circle cy={-10} r={22} fill="#F0CFB2" /><path d={id % 3 ? "M-26 -8 Q-28 -42 0 -40 Q28 -42 26 -8 Q0 -30 -26 -8Z" : "M-24 -14 Q0 -46 24 -14 Q0 -24 -24 -14Z"} fill={id % 4 === 1 ? "#C9C6C2" : "#231C28"} /><path d="M-40 46 Q-30 16 0 16 Q30 16 40 46 Q0 66 -40 46Z" fill={mau[(id + 2) % 6]} stroke="#00000055" strokeWidth={3} /></g>;
      }))}
      <rect x={70} y={460} width={940} height={690} rx={70} fill={NGA} opacity={0.18} /><rect x={90} y={480} width={900} height={650} rx={56} fill={NGA} /><path d="M480 1120 L540 1190 L600 1120Z" fill={NGA} />
      <AnhTron x={190} y={590} r={64} vien="#B99A58" /><Chu x={280} y={608} s={46} w={800} c="#7A5E30">Cửu</Chu>
      {[[l1, c1, 0, 18, 750], [l1, c1, 18, 40, 828], [l2, c2, 0, 16, 956], [l2, c2, 16, 40, 1034]].map(([l, c, i, j, y], k) => <Chu key={k} x={146} y={y as number} s={66} w={800} c="#2E1E0C">{cat(l as string, c as number, i as number, j as number).trim()}</Chu>)}
    </g>
  );
};

/* ---------- vật chứng ---------- */
const HocPhi: React.FC = () => {
  return (<g><Go toi={0.12} c="#B98A58" />
    {[["LÊ VĂN ĐẠT", -9, 420, 560, "14.200.000"], ["NGUYỄN TRÀ MY", 6, 640, 800, "11.800.000"], ["TRẦN KIÊN", -2, 520, 1080, "12.600.000"]].map(([t, r, x, y, tien], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-340} y={-250} width={680} height={540} fill="#000" opacity={0.2} transform="translate(12 16)" /><rect x={-340} y={-250} width={680} height={540} fill={["#F4EFE2", "#FBF8EE", "#FFFDF6"][i]} stroke={VIEN} strokeWidth={6} /><Chu x={0} y={-170} s={46} w={900} giua c="#A82A20">THÔNG BÁO NỢ HỌC PHÍ</Chu><line x1={-230} y1={-142} x2={230} y2={-142} stroke="#A82A20" strokeWidth={5} /><Chu x={-296} y={-66} s={44} w={800} c="#2A2028">{t as string}</Chu><Chu x={-296} y={6} s={40} w={600} c="#4A4450">Năm thứ ba</Chu><Chu x={-296} y={104} s={62} w={900} c="#2A2028">{`${tien}đ`}</Chu><rect x={70} y={150} width={230} height={86} fill="none" stroke="#C2342A" strokeWidth={8} transform="rotate(-8 185 190)" /><text x={185} y={210} fontSize={44} fontWeight={900} fill="#C2342A" textAnchor="middle" fontFamily="Be Vietnam Pro, sans-serif" transform="rotate(-8 185 190)">QUÁ HẠN</text></g>
    ))}
    <g transform="translate(860 1400)"><path d="M-120 130 L-94 -100 L94 -100 L120 130Z" transform="rotate(180 0 15)" fill="#E8823A" stroke={VIEN} strokeWidth={7} /><ellipse cy={-100} rx={120} ry={34} fill="#F6E7C0" stroke={VIEN} strokeWidth={7} /><path d="M-70 -104 q20 -20 40 0 t40 0 t40 0 M-60 -90 q20 -16 40 0 t40 0" stroke="#D8A040" strokeWidth={7} fill="none" /><path d="M40 -110 L150 -260 M66 -106 L186 -240" stroke="#9A6A34" strokeWidth={13} strokeLinecap="round" /><Chu x={0} y={50} s={60} w={900} giua c="#FFF6DC">MÌ</Chu></g>
  </g>);
};

const AnhKinh: React.FC = () => {
  const f = useCurrentFrame();
  const k = di(f, 6, 64);
  return (<g><Go toi={0.36} c="#7A5636" /><path d="M-40 -20 L560 -20 L1100 1200 L520 1500Z" fill="#FFE8A8" opacity={0.2} /><KhungAnh x={540} y={830} s={3.55} r={-2} bui={1} lau={k} am={0.0} />
    <g transform={`translate(${interpolate(k, [0, 0.25, 0.5, 0.75, 1], [340, 760, 330, 750, 980])} ${interpolate(k, [0, 0.25, 0.5, 0.75, 1], [760, 800, 1060, 1160, 1560])})`}><BanTay x={0} y={90} s={1.35} r={-16} da="#E9C29C" ao="#D9A02E" dai={900} /></g>
    {Array.from({ length: 40 }).map((_, i) => { const t = ((f * 1.2 + i * 23) % 120) / 120; return <circle key={i} cx={240 + ((i * 89) % 640) + Math.sin(f / 10 + i) * 40} cy={1100 - t * 800} r={3 + (i % 4) * 2} fill="#F6E8C8" opacity={0.7 * (1 - t)} />; })}</g>);
};

const Chup: React.FC = () => {
  const f = useCurrentFrame();
  const [a, b] = nhip("chup", [34, 74]);
  const sau = f > a + 3, k = di(f, b, b + 18);
  return (<g><Go toi={0.3} c="#8A6240" />
    <KhungAnh x={540} y={440} s={1.75} r={-3} />
    <g transform="translate(0 40)"><DienThoaiTo x={240} y={690} s={0.66} quang="#5FD6E0">
      <rect width={MH.w} height={MH.h} fill="#1A1714" />
      {!sau ? (<g><g transform="translate(428 600) scale(2.7)"><KhungAnh x={0} y={0} /></g><path d="M170 200 h-70 v70 M686 200 h70 v70 M170 1010 h-70 v-70 M686 1010 h70 v-70" stroke="#FFE070" strokeWidth={12} fill="none" /></g>) : (
        <g><rect width={MH.w} height={MH.h} fill="#0D1519" /><AnhTron x={428} y={560 - k * 60} r={330 - k * 40} /><g opacity={k}><Chu x={428} y={950} s={92} w={900} giua>Thầy Tâm An</Chu><Chu x={428} y={1040} s={52} w={600} giua c="#8FB0B6">Ảnh đại diện mới</Chu></g></g>)}
      {!sau && <g><circle cx={428} cy={1260} r={76} fill="#fff" /><circle cx={428} cy={1260} r={92} fill="none" stroke="#fff" strokeWidth={9} /></g>}
    </DienThoaiTo></g>
    <BanTay x={178} y={1390} s={1.1} r={24} kieu="cam" da="#F4D8C2" ao="#B597D8" dai={700} /><BanTay x={900} y={1390} s={1.1} r={-24} lat kieu="cam" da="#F4D8C2" ao="#B597D8" dai={700} />
    <Chop at={a} /></g>);
};

/* mâm lễ trống trơn, giá cứ to dần */
const MamKhong: React.FC = () => {
  const f = useCurrentFrame();
  const n = nhip("giaLe", [8, 40, 76, 120]);
  const gia: [string, number, number, number][] = [["300.000đ", 330, 420, 62], ["3.000.000đ", 450, 640, 84], ["30.000.000đ", 540, 900, 124]];
  const x = di(f, n[3], n[3] + 14);
  return (<g><rect width={W} height={H} fill="#2A0F12" /><rect y={1240} width={W} height={680} fill="#4A1C18" /><path d="M-20 -20 Q260 420 60 1240 L-20 1240Z M1100 -20 Q820 420 1020 1240 L1100 1240Z" fill="#8A1E1C" stroke={VIEN} strokeWidth={8} /><Quang x={540} y={1180} r={760} c="#FFB060" o={0.55} />
    {/* mâm đồng trống, chỉ có một con nhện giăng tơ */}
    <ellipse cx={540} cy={1400} rx={440} ry={126} fill="#7A5A1E" stroke={VIEN} strokeWidth={9} /><ellipse cx={540} cy={1372} rx={440} ry={122} fill="#D8A83A" stroke={VIEN} strokeWidth={9} /><ellipse cx={540} cy={1376} rx={360} ry={92} fill="#B98A28" stroke="#F2D070" strokeWidth={6} /><path d="M300 1396 Q540 1450 790 1392" stroke="#F6DC8A" strokeWidth={8} fill="none" opacity={0.6} />
    {[130, 950].map((cx) => <g key={cx}><rect x={cx - 20} y={1130} width={40} height={180} fill="#C2342A" stroke={VIEN} strokeWidth={6} /><path d={`M${cx} 1130 q${-14 + Math.sin(f / 4 + cx) * 6} -34 0 -66 q14 32 0 66`} fill="#FFC24A" /></g>)}
    {gia.map(([t, gx, gy, s], i) => { const k = di(f, n[i], n[i] + 10); const w = t.length * s * 0.62 + 90; return k > 0 && <g key={i} transform={`translate(${gx} ${gy}) rotate(${[-6, 4, -2][i]}) scale(${0.6 + 0.4 * k})`} opacity={k * (1 - x * 0.72)}><path d={`M${-w / 2} ${-s * 0.86} H${w / 2} V${s * 0.7} H${-w / 2} L${-w / 2 - s * 0.6} ${-s * 0.08}Z`} fill={["#F4E7C4", "#F6D070", "#E8452E"][i]} stroke={VIEN} strokeWidth={8} /><circle cx={-w / 2 - s * 0.1} cy={-s * 0.08} r={s * 0.13} fill={VIEN} /><Chu x={10} y={s * 0.28} s={s} w={900} giua c={i === 2 ? "#FFF6DC" : "#3A1A14"}>{t}</Chu></g>; })}
    <g opacity={x}><Chu x={540} y={1392} s={74} w={900} giua c="#4A2A08">Trống không</Chu></g></g>);
};

const KhoaNgan: React.FC = () => {
  const f = useCurrentFrame();
  const k = di(f, 40, 62);
  return (<g><rect width={W} height={H} fill="#8E6038" /><rect width={W} height={420} fill="#B4824E" stroke={VIEN} strokeWidth={9} />{[130, 280].map((y) => <path key={y} d={`M0 ${y} q280 18 560 -8 t520 10`} stroke="#946638" strokeWidth={10} fill="none" />)}
    <rect x={60} y={480} width={960} height={960} fill="#A87244" stroke={VIEN} strokeWidth={11} /><rect x={110} y={530} width={860} height={860} fill="none" stroke="#7E5230" strokeWidth={10} />{[640, 900, 1240].map((y, i) => <path key={y} d={`M120 ${y} q260 ${20 - i * 16} 430 -6 t420 8`} stroke="#8C5C34" strokeWidth={10} fill="none" />)}
    <g transform="translate(540 860)"><path d="M-110 -70 v-110 q0 -110 110 -110 q110 0 110 110 v110" fill="none" stroke={VIEN} strokeWidth={62} /><path d="M-110 -70 v-110 q0 -110 110 -110 q110 0 110 110 v110" fill="none" stroke="#C9D2D8" strokeWidth={42} /><rect x={-190} y={-84} width={380} height={320} rx={36} fill="#D0A044" stroke={VIEN} strokeWidth={12} /><path d="M-160 -56 h320" stroke="#FFE7A8" strokeWidth={14} /><circle cy={50} r={36} fill={VIEN} /><path d="M-15 50 h30 l12 92 h-54Z" fill={VIEN} /></g>
    <g transform={`translate(540 914) rotate(${k * 90})`}><g transform={`translate(0 ${(1 - di(f, 8, 30)) * 240})`}><path d="M0 0 V150" stroke="#E8E0C8" strokeWidth={30} /><path d="M0 0 V150" stroke={VIEN} strokeWidth={4} /></g></g>
    <g transform={`translate(0 ${(1 - di(f, 8, 30)) * 240}) rotate(${k * 14} 540 914)`}><BanTay x={560} y={1210} s={1.5} r={-6} kieu="cam" da="#D9A780" ao="#B4343A" dai={700} /></g></g>);
};

const Vo: React.FC = () => {
  const f = useCurrentFrame();
  const [a] = nhip("vo", [16]);
  const roi = f < a, y = roi ? 300 + (f / a) * (f / a) * 620 : 920;
  return (<g><rect width={W} height={H} fill="#C7A98C" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M0 ${i * 260} H1080 M${i * 220 - 60} 0 V1920`} stroke="#9E8268" strokeWidth={9} />)}{Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${(i % 5) * 220 + 50} ${Math.floor(i / 5) * 260 + 130} q24 -40 48 0 q-24 40 -48 0`} fill="#B5623E" opacity={0.5} />)}
    <rect width={W} height={H} fill="#141018" opacity={0.34} /><KhungAnh x={540} y={y} s={roi ? 2.5 : 2.5} r={roi ? -20 + f : 5} vo={!roi} />
    {!roi && Array.from({ length: 22 }).map((_, i) => { const g = i * 0.74, d = (di(f, a, a + 9) ** 0.5) * (330 + (i % 5) * 92); return <path key={i} d={`M0 0 l${26 + (i % 4) * 16} ${12 + (i % 3) * 12} l${-40 - (i % 3) * 10} ${32 + (i % 4) * 8}Z`} transform={`translate(${540 + Math.cos(g) * d} ${920 + Math.sin(g) * d * 1.15}) rotate(${i * 47})`} fill="#EAF8F8" opacity={0.85} stroke="#7A969C" strokeWidth={4} />; })}
    {!roi && <path d="M-40 1640 L-40 1920 L500 1920 L470 1700 Q340 1620 180 1650Z" fill="#2A2A36" stroke={VIEN} strokeWidth={9} />}<Chop at={a} /></g>);
};

const TuiQuan: React.FC = () => {
  const f = useCurrentFrame();
  const r = f % 34 < 20 ? Math.sin(f * 2.4) * 5 : 0;
  return (<g><rect width={W} height={H} fill="#10191D" /><path d="M120 -20 L960 -20 L1010 560 L70 560Z" fill="#D9A02E" stroke={VIEN} strokeWidth={10} /><path d="M70 500 L1010 500 L1018 586 L62 586Z" fill="#BC8620" stroke={VIEN} strokeWidth={9} /><path d="M540 -20 V560 M330 60 q30 200 -10 430 M780 40 q-40 220 10 450" stroke="#A87818" strokeWidth={9} fill="none" />
    <path d="M62 586 L1018 586 L1120 1940 L-40 1940Z" fill="#3E5070" stroke={VIEN} strokeWidth={10} /><rect x={60} y={586} width={962} height={86} fill="#4C6084" stroke={VIEN} strokeWidth={9} />{[180, 480, 860].map((x) => <rect key={x} x={x} y={572} width={40} height={112} fill="#5A7096" stroke={VIEN} strokeWidth={7} />)}
    <path d="M540 672 V1940" stroke={VIEN} strokeWidth={8} /><path d="M560 672 V1940" stroke="#D8A860" strokeWidth={5} strokeDasharray="20 14" />
    {/* máy sáng trong túi */}
    <g transform={`translate(${r} 0)`}><Quang x={800} y={1070} r={620} c="#FFE2A0" o={0.85} /><rect x={682} y={740} width={244} height={470} rx={34} fill="#FFE9B4" opacity={0.6} /><path d="M690 730 h230 v-60 q0 -30 -30 -30 h-170 q-30 0 -30 30Z" fill="#2E4A6A" stroke={VIEN} strokeWidth={8} /><rect x={712} y={664} width={186} height={70} fill="#FFF4D4" /></g>
    <path d="M620 730 Q790 790 980 726 L1000 1260 Q810 1340 640 1256Z" fill="#46597C" opacity={0.78} stroke={VIEN} strokeWidth={9} /><path d="M642 764 Q790 818 958 760 M660 1232 Q810 1306 978 1238" stroke="#D8A860" strokeWidth={6} fill="none" strokeDasharray="20 14" />
    {[0, 1].map((i) => { const k = ((f + i * 17) % 34) / 34; return <g key={i} opacity={1 - k} stroke="#FFE9B4" strokeWidth={12} fill="none" strokeLinecap="round"><path d={`M${580 - k * 60} 900 q-40 80 0 160`} /><path d={`M${1010 + k * 50} 900 q40 80 0 160`} /></g>; })}</g>);
};

const LauAnh: React.FC = () => {
  const f = useCurrentFrame();
  const q = Math.sin(f / 13);
  return (<g><rect width={W} height={H} fill="#B8705A" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 ${i * 230} H1080`} stroke="#93523E" strokeWidth={9} />)}{Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${((i * 260) % 1180) - 40 + (Math.floor(i / 5) % 2) * 130} ${Math.floor(i / 5) * 230} v230`} stroke="#93523E" strokeWidth={9} />)}<path d="M-20 1300 Q540 1140 1100 1300 L1100 1940 L-20 1940Z" fill="#7A5234" stroke={VIEN} strokeWidth={10} /><path d="M200 1290 Q260 1600 220 1940 M860 1290 Q820 1600 880 1940 M540 1230 V1940" stroke="#5E3C24" strokeWidth={10} fill="none" />
    <path d="M-20 -20 H1100 V1300 H-20Z" fill="#FFE2A0" opacity={0.1} /><KhungAnh x={540} y={780} s={2.9} r={-3} vo bui={0.75} lau={Math.min(1, f / 80)} am={0.0} />
    <BanTay x={66} y={1170} s={1.36} r={38} kieu="cam" da="#E0B892" ao="#7A5234" dai={800} nhan />
    <g transform={`translate(${q * 120} ${Math.cos(f / 13) * 60})`}><path d="M520 820 Q620 730 770 770 Q880 850 830 980 Q700 1060 570 980 Q500 900 520 820Z" fill="#8E6340" stroke={VIEN} strokeWidth={9} /><path d="M560 850 q80 -40 200 -10 M570 910 q100 40 220 0" stroke="#6A4628" strokeWidth={8} fill="none" /><path d="M700 1000 Q780 1300 700 1940 L1120 1940 L1120 1240 Q960 1180 830 960Z" fill="#7A5234" stroke={VIEN} strokeWidth={10} /><BanTay x={800} y={990} s={1.3} r={-40} kieu="cam" da="#E0B892" ao="#7A5234" dai={640} nhan /></g></g>);
};

/* hồi tưởng: dúi tiền lẻ lại vào tay người ta */
const Dui: React.FC = () => {
  const f = useCurrentFrame();
  const k = di(f, 4, 40);
  return (<g><rect width={W} height={H} fill="#EAD2A0" /><Quang x={540} y={700} r={1000} c="#FFF0C0" o={0.8} /><path d="M0 1200 Q300 1120 620 1190 Q900 1250 1080 1180 V1920 H0Z" fill="#D3A876" />{Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={(i * 211) % 1080} cy={240 + ((i * 97) % 300)} rx={60} ry={26} fill="#A8A060" opacity={0.5} transform={`rotate(${i * 31} ${(i * 211) % 1080} ${240 + ((i * 97) % 300)})`} />)}
    <BanTay x={940} y={1130} s={1.9} r={-64} da="#E4BC96" ao="#8A5A6A" dai={700} />
    <g transform={`translate(${-190 * (1 - k)} ${40 * (1 - k)})`}><ToTien x={600} y={870} w={300} r={-16} /><ToTien x={640} y={910} w={300} r={4} c="#C98A5A" /><ToTien x={586} y={940} w={280} r={22} c="#8A9AB8" /><BanTay x={170} y={1010} s={1.9} r={70} kieu="cam" da="#CFA27C" ao="#3C3A44" dai={700} nhan /></g><rect width={W} height={H} fill="#C98A3A" opacity={0.12} /></g>);
};

const GiayBao: React.FC = () => (<g><Go toi={0.3} c="#6E6A60" />
  <g transform="translate(470 640) rotate(-5)"><rect x={-370} y={-430} width={740} height={900} fill="#FBF8EE" stroke={VIEN} strokeWidth={8} /><Chu x={0} y={-320} s={46} w={800} giua c="#2A2028">TRƯỜNG ĐẠI HỌC</Chu><line x1={-150} y1={-292} x2={150} y2={-292} stroke="#2A2028" strokeWidth={5} /><Chu x={0} y={-190} s={74} w={900} giua c="#A82A20">QUYẾT ĐỊNH</Chu><Chu x={0} y={-112} s={58} w={900} giua c="#A82A20">BUỘC THÔI HỌC</Chu><Chu x={-310} y={-20} s={44} w={700} c="#2A2028">Sinh viên: TRẦN KIÊN</Chu>{[0, 1, 2, 3].map((i) => <line key={i} x1={-310} y1={50 + i * 52} x2={300 - (i % 2) * 90} y2={50 + i * 52} stroke="#B0AA9C" strokeWidth={10} />)}<circle cx={180} cy={340} r={92} fill="none" stroke="#C2342A" strokeWidth={10} opacity={0.8} /><path d="M180 290 l14 32 l36 4 l-27 24 l8 36 l-31 -19 l-31 19 l8 -36 l-27 -24 l36 -4Z" fill="#C2342A" opacity={0.8} /></g>
  <g transform="translate(680 1230) rotate(7)"><rect x={-330} y={-220} width={660} height={520} fill="#F2EAD4" stroke={VIEN} strokeWidth={8} /><Chu x={0} y={-130} s={46} w={800} giua c="#2A2028">TÒA ÁN NHÂN DÂN</Chu><Chu x={0} y={-40} s={66} w={900} giua c="#A82A20">GIẤY TRIỆU TẬP</Chu><Chu x={-270} y={40} s={42} w={700} c="#2A2028">Bị cáo: TRẦN KIÊN</Chu>{[0, 1, 2].map((i) => <line key={i} x1={-270} y1={96 + i * 50} x2={260 - i * 60} y2={96 + i * 50} stroke="#B0A88E" strokeWidth={10} />)}</g></g>);

/* tám máy trong túi vật chứng: tắt nguồn mà vẫn sáng */
const Tam: React.FC = () => {
  const f = useCurrentFrame();
  const n = nhip("tam", [10, 60]);
  return (<g><rect width={W} height={H} fill="#4A5258" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 ${i * 220 + 40} H1080`} stroke="#3C444A" strokeWidth={8} />)}<rect width={W} height={H} fill="#0A0C12" opacity={0.6} />
    {Array.from({ length: 8 }).map((_, i) => {
      const x = 162 + (i % 4) * 252, y = 470 + Math.floor(i / 4) * 620, k = di(f, n[1] + i * 4, n[1] + i * 4 + 10);
      return <g key={i}><Quang x={x} y={y} r={330} c="#FFE2A0" o={k * (0.62 + 0.1 * Math.sin(f / 8 + i))} /><g transform={`translate(${x} ${y}) rotate(${(i % 3) * 3 - 3})`}><path d="M-114 -262 H114 V270 H-114Z" fill="#DCE8EA" opacity={0.2} stroke="#AEBEC2" strokeWidth={5} /><rect x={-114} y={-262} width={228} height={30} fill="#D8573C" stroke={VIEN} strokeWidth={4} /><rect x={-92} y={-206} width={184} height={380} rx={28} fill={["#17171D", "#2E3E5A", "#5A2A2E", "#17171D", "#3C3450", "#17171D", "#2A4A44", "#5A4A2E"][i]} stroke={VIEN} strokeWidth={7} /><rect x={-80} y={-188} width={160} height={344} rx={18} fill="#0A0C0E" />
        <g opacity={k}><rect x={-80} y={-188} width={160} height={344} rx={18} fill="#14201F" /><AnhTron x={0} y={-104} r={50} /><rect x={-62} y={-30} width={124} height={44} rx={18} fill={NGA} /><rect x={-62} y={26} width={96} height={44} rx={18} fill={NGA} /></g>
        <g opacity={1 - k * 0.55} transform={`translate(0 ${k * 108})`} stroke="#E04A3A" strokeWidth={9} fill="none" strokeLinecap="round"><path d="M-22 -18 A30 30 0 1 0 22 -18" /><path d="M0 -34 V-4" /></g>
        <rect x={-70} y={190} width={140} height={56} fill="#F4E7C4" stroke={VIEN} strokeWidth={4} /><Chu x={0} y={232} s={38} w={900} giua c="#2A2028">{`Số ${i + 1}`}</Chu></g></g>;
    })}</g>);
};

const Cuoi: React.FC = () => {
  const [a1, b1, a2, b2] = nhip("cuoi", [46, 96, 120, 150]);
  const f = useCurrentFrame();
  const soan = f < a1 || (f > b1 && f < a2);
  return (<g><rect width={W} height={H} fill="#07090C" /><AmLen a={a1 - 20} b={b1} o={0.4} /><DienThoaiTo quang="#FFE2A0">
    <DauTrang soan={soan} phu="đang hoạt động" gio="2:07" />
    <Bong y={330} ai="cuu" lines={["Cháu trả người", "ta đi."]} s={84} w={720} hien={a1 - 6} go={[a1, b1]} /><Bong y={640} ai="cuu" lines={["Ông chờ."]} s={84} w={470} hien={a2 - 6} go={[a2, b2]} />
    <BanPhim nhan={!((f > b2) || f < a1 - 12)} />
  </DienThoaiTo></g>);
};

export const CAN_KT_VARIANTS: Record<string, string> = {
  dangSoan: "trang Thầy Tâm An đang soạn tin, phím tự nhấn (chừa trên cho thẻ địa danh)", hocPhi: "ba tờ thông báo nợ học phí", anhKinh: "tay Kiên lau bụi tấm ảnh lồng kính", chup: "chụp tấm ảnh, thành ảnh đại diện", mamKhong: "mâm lễ trống, ba mức giá to dần",
  cuc1: "chat Hoa Cúc Vàng, chữ không dấu", cuc2: "chat: con trai học xa, ho", cuc3: "chat: ảnh con bê", dau: "khách hỏi con đau bụng", dauGo: "chữ ngà tự gõ: Đừng chuyển tiền…", vien: "khách cảm ơn, ảnh bệnh viện", cuuDay: "cận hai chữ Cửu đây",
  khoaNgan: "tay Đạt khóa ngăn bàn", khe: "cận khe ngăn bàn, sáng đập theo ba tiếng tinh", nganMo: "ngăn bàn mở, ba máy cùng sáng", muoiBay: "mười bảy khách cùng nhận một câu", mat: "ảnh ông Cửu phóng to, mắt liếc sang phải", matKien: "máy nghiêng bên trái, ảnh nhìn sang phải (đứng x≈0.8)",
  vo: "khung ảnh rơi vỡ kính", trangMoi: "trang mới, ảnh thầy áo vàng", moDan: "ảnh thầy áo vàng nhòe thành ông Cửu", doaCuc: "tin dọa Hoa Cúc Vàng", tuiQuan: "máy rung sáng trong túi quần Kiên", rieng: "máy riêng: thông báo Thầy Tâm An", riengGo: "máy riêng: Kiên. Mẹ cháu đấy.",
  keo1: "kéo chat lên: học xa, ho đêm, con bê", keo2: "kéo chat: bán bê, đôi khuyên", goi: "đang gọi Mẹ, 9:52", lauAnh: "bà Mến lấy vạt áo lau ảnh", dui: "hồi tưởng: dúi trả nắm tiền lẻ", giayBao: "quyết định thôi học, giấy triệu tập", tam: "tám máy tắt nguồn vẫn sáng", cuoi: "Cháu trả người ta đi. Ông chờ.",
};
export const CanKhongThay: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const v = variant.split(/\s+/)[0];
  switch (v) {
    case "dangSoan": return <DangSoan />; case "hocPhi": return <HocPhi />; case "anhKinh": return <AnhKinh />; case "chup": return <Chup />; case "mamKhong": return <MamKhong />;
    case "cuc1": return <Cuc nac={1} />; case "cuc2": return <Cuc nac={2} />; case "cuc3": return <Cuc nac={3} />; case "dau": return <Dau />; case "dauGo": return <Dau go />; case "vien": return <Vien />; case "cuuDay": return <CuuDay />;
    case "khoaNgan": return <KhoaNgan />; case "khe": return <Khe />; case "nganMo": return <NganMo />; case "muoiBay": return <MuoiBay />; case "mat": return <Mat />; case "matKien": return <Mat kien />;
    case "vo": return <Vo />; case "trangMoi": return <TrangMoi />; case "moDan": return <TrangMoi mo />; case "doaCuc": return <DoaCuc />; case "tuiQuan": return <TuiQuan />; case "rieng": return <Rieng />; case "riengGo": return <Rieng go />;
    case "keo1": return <Keo nac={1} />; case "keo2": return <Keo nac={2} />; case "goi": return <Goi />; case "lauAnh": return <LauAnh />; case "dui": return <Dui />; case "giayBao": return <GiayBao />; case "tam": return <Tam />; case "cuoi": return <Cuoi />;
    default: return <DangSoan />;
  }
};
