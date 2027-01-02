import React from "react";
import { CuaSo, Cui, Ke, Lo, MaiTrong, NenDat, Noi, Vach } from "./NoiChaoChung";
import { Chuoi, Khoi, Troi } from "./MeConSongChung";

export * from "./MeConSongChung";
/** GIAN BẾP vách nứa: lò đất nồi canh bên phải (nau), cửa sổ vườn chuối; me: bếp nhà mẹ (sáng, có kệ bát) */
export const Bep: React.FC<{ nau?: boolean; me?: boolean }> = ({ nau, me }) => <g><Vach y0={-300} y1={1260} /><CuaSo x={90} y={420} w={330} h={380} ngoai={<g><Troi g={me ? "chieu" : "som"} y={820} mx={330} my={520} /><Chuoi x={200} y={860} s={1} /></g>} /><MaiTrong y={300} /><Ke x={620} y={740} w={340} /><NenDat y={1250} />{nau && <g><Cui x={820} y={1700} s={0.7} /><Lo x={800} y={1500} s={0.9} lua /><Noi x={800} y={1210} s={0.62} khoi={0} /><Khoi x={800} y={1160} h={420} k={0.4} w={18} /></g>}</g>;
