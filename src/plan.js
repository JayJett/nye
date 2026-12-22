// Site plan. Outlines are traced from above in plan units, turned so our front door faces +z and scaled to metres.
const K = 8.35, OX = 1572, OY = 1304, C = Math.cos(Math.PI / 6), S = Math.sin(Math.PI / 6)
export const AT = (px, py) => { const a = (px - OX) / K, b = (py - OY) / K; return [-C * a + S * b, -S * a - C * b] }
const all = l => l.map(p => AT(...p))
export const BLOCKS = [
  { h: 6.2, p: [[1166, 797], [1257, 850], [1201, 1004], [1107, 944]] }, { h: 6, p: [[1337, 916], [1407, 1004], [1306, 1081], [1267, 1021], [1330, 979], [1306, 951]] },
  { h: 6, p: [[1257, 1028], [1306, 1119], [1215, 1175], [1162, 1102]] }, { h: 6, p: [[1120, 1070], [1194, 1175], [1138, 1227], [1086, 1144], [1113, 1119]] },
  { h: 5.9, fade: true, p: [[1454, 1088], [1475, 1070], [1527, 1150], [1495, 1172], [1507, 1192], [1470, 1215], [1475, 1230], [1412, 1290], [1362, 1200], [1427, 1148], [1425, 1132], [1460, 1112]] },
  { h: 6, fade: true, p: [[1323, 1241], [1383, 1343], [1222, 1427], [1169, 1329]] },
  { h: 6, p: [[1054, 1238], [1086, 1252], [1058, 1329], [1019, 1322]] }, { h: 6, p: [[1075, 1301], [1127, 1322], [1096, 1441], [1051, 1378]] }, { h: 6, p: [[1107, 1413], [1148, 1441], [1124, 1511], [1082, 1493]] },
  { h: 6, p: [[1107, 1528], [1257, 1623], [1229, 1714], [1124, 1672], [1086, 1609]] }, { h: 8.8, p: [[1470, 1409], [1519, 1497], [1274, 1584], [1232, 1493]] }, { h: 6, p: [[1732, 1220], [1792, 1308], [1743, 1350], [1698, 1259]] },
  // older houses between the terraces and the main road, and one across it
  { h: 3.6, old: 1, p: [[975, 782], [1048, 782], [1048, 858], [975, 858]] }, { h: 3.8, old: 1, p: [[893, 858], [985, 858], [985, 945], [893, 945]] }, { h: 4.2, old: 2, p: [[888, 958], [985, 958], [985, 1040], [888, 1040]] },
  { h: 4.4, old: 0, p: [[812, 1100], [865, 1100], [865, 1185], [812, 1185]] }, { h: 4, old: 3, p: [[800, 1258], [857, 1258], [857, 1358], [800, 1358]] }, { h: 4.6, old: 0, p: [[792, 1410], [868, 1410], [868, 1510], [792, 1510]] }, { h: 3.8, old: 2, p: [[403, 535], [480, 535], [480, 605], [403, 605]] }
].map(b => ({ ...b, p: all(b.p) }))
export const LOT = all([[1290, 800], [1370, 880], [1440, 955], [1500, 1035], [1560, 1130], [1578, 1175], [1540, 1200], [1470, 1290], [1425, 1330], [1470, 1400], [1480, 1440], [1230, 1520], [1130, 1505], [1100, 1400], [1060, 1230], [1130, 1235], [1190, 1180], [1310, 1120], [1410, 1005], [1335, 915]])
// centre of the lane from the main road to our row; it is wider where the visitor bays are
export const LANE = all([[768, 200], [812, 238], [858, 292], [898, 345], [915, 400], [932, 470], [956, 545], [992, 615], [1045, 678], [1112, 722], [1192, 762], [1275, 818], [1348, 892], [1412, 966], [1472, 1040], [1520, 1108], [1548, 1165]])
export const LANE_W = [7, 7, 7, 8.4, 9.6, 10, 10, 9.4, 8, 7, 7, 7, 7, 7, 7, 7, 7]
export const ROAD = all([[757, -260], [757, 150], [757, 500], [760, 900], [752, 1200], [735, 1400], [712, 1560], [680, 1760], [640, 2100], [600, 2500]])
export const PATH = all([[800, 250], [834, 262], [860, 298], [867, 345], [857, 392], [862, 432], [884, 500], [909, 570], [943, 630], [983, 690], [1028, 722], [1075, 729], [1130, 754], [1200, 792], [1272, 838]])
// visitor bays along the left kerb: centre of each bay, and whether a car is in it
export const BAYS = [[882, 418, 0], [897, 463, 1], [912, 507, 1], [929, 551, 0], [947, 594, 1], [970, 636, 0]].map(([x, y, car], i, l) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)]; const [x1, z1] = AT(a[0], a[1]), [x2, z2] = AT(b[0], b[1]), [X, Z] = AT(x, y); return { x: X, z: Z, yaw: Math.atan2(-(z2 - z1), x2 - x1), car } })
// kerbside parking on both sides of the main road
export const KERBS = [all([[728, 150], [728, 500], [731, 900], [725, 1155]]), all([[787, 350], [787, 500], [790, 900], [783, 1155]])]
export const KERB_CARS = [[785, 372, 'white'], [787, 470, 'blue'], [788, 640, 'red'], [790, 968, 'black'], [729, 300, 'navy'], [729, 420, 'cream'], [730, 700, 'white'], [730, 972, 'navy'], [726, 1110, 'red'], [733, 1370, 'white']].map(([x, y, k]) => { const [X, Z] = AT(x, y); return [X, Z, k] })
export const LOT_CARS = [[1258, 1440, 'black'], [1285, 1425, 'black'], [1312, 1412, 'navy'], [1342, 1387, 'white'], [1362, 1377, 'blue'], [1230, 1238, 'navy'], [1283, 885, 'cream'], [1569, 1135, 'white']].map(([x, y, k]) => { const [X, Z] = AT(x, y); return [X, Z, k] })
export const LAMPS = all([[790, 300], [905, 560], [1012, 705], [1190, 735], [1360, 868], [1505, 1052], [1300, 1190], [1130, 1290], [1440, 1385], [1165, 1470]])
export const ROAD_LAMPS = all([[800, 60], [800, 270], [800, 480], [803, 690], [803, 900], [796, 1110], [785, 1320], [765, 1530]])
// walk from the main road, past the visitor bays, along the lane to our gate
export const WALK = [...all([[812, 262], [858, 300], [868, 350], [860, 400], [872, 445], [893, 505], [918, 572], [950, 632], [990, 692], [1034, 726], [1080, 734], [1135, 760], [1204, 799], [1278, 848], [1345, 915], [1408, 978], [1470, 1044], [1522, 1112], [1546, 1168], [1540, 1210]]), [.7, 9.7], [1.72, 7.2], [1.72, 5.9]]
export const inside = (x, z, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [d, e] = poly[j]; if ((b > z) !== (e > z) && x < (d - a) * (z - b) / (e - b) + a) c = !c } return c }
export const near = (x, z, pts, w) => { let best = 1e9; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], t = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))); best = Math.min(best, Math.hypot(x - a - (c - a) * t, z - b - (d - b) * t)) } return best < w }
// how far right of the main road a point is; positive is the far side
export const beyondRoad = (x, z) => { const [a, b] = ROAD[0], [c, d] = ROAD[4], L = Math.hypot(c - a, d - b); return ((x - a) * -(d - b) + (z - b) * (c - a)) / L }
// where the parking tour stops: a point to look at, how far away, and which way is up
export const STOPS = { house: { x: .8, z: -.5, d: 45, a: 0 }, bays: { x: 22.5, z: 119, d: 62, a: .06 }, street: { x: 51, z: 107, d: 88, a: .42 }, route: { x: 27, z: 69, d: 272, a: .12 } }
export const SPOTS = { house: [0, 8.2, -2.5], bays: [22.6, 1, 102], street: [60.5, 1, 91] }
export const EDGE = { x: [-14, 86], z: [-10, 142], d: [24, 330] }
