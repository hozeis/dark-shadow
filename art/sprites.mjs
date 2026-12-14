// ============================================================
//  SPRITE SHEETS -> GAME ANIMATIONS
//  Run `npm run sprites` after changing anything here.
//
//  Each animation lists where its frames are on a sheet:
//    y:     [top, bottom] of the strip of frames (pixels on the sheet)
//    cells: [left, right] of each frame. The middle of the cell is where the
//           character stands, so keep cells centered on the body.
//    base:  y of the floor line (where the feet touch). 'own' = each frame's own bottom
//           (for jumps, where the game moves the character up and down itself)
//    ax:    optional { frameIndex: x } to fix where a frame's body center is
//    clipY: true = also take blobs that stick out of the strip (cut at the strip's edge)
//    size:  make this animation bigger/smaller, for rows the artist drew at a different size
//           (on the basic sheet, the rows from jump down are drawn ~23% smaller than idle)
//
//  A sheet with a white background (not see-through) needs  background: 'white'
//  (find frame positions on it with  node tools/cut-sprites.mjs --clean <sheet> out.png)
// ============================================================

/** Evenly spaced frames: first center, distance between centers, how many */
const grid = (first, step, n) =>
  Array.from({ length: n }, (_, i) => [first + i * step - step / 2, first + i * step + step / 2]);

export const SPRITE_CHARACTERS = [
  {
    id: 'rondo',
    height: 200, // how tall Rondo stands in the game (pixels)
    sheets: {
      // standingHeight = how tall the character stands on that sheet, so both sheets match
      basic: { file: 'art/drawings/rondo-basic-sheet.webp', standingHeight: 89 },
      moves: { file: 'art/drawings/rondo-moves-sheet.webp', standingHeight: 47 },
    },
    anims: {
      // ---- basic sheet (big frames, on a grid 111px apart) ----
      idle: { sheet: 'basic', y: [0, 96], base: 94, cells: grid(197.5, 111.2, 7) },
      walk: { sheet: 'basic', y: [97, 187], base: 185, size: 1.07, cells: grid(197.5, 111.2, 7) },
      run: { sheet: 'basic', y: [188, 272], base: 271, size: 1.25, cells: grid(197.5, 111.2, 7) },
      jump: { sheet: 'basic', y: [260, 358], base: 'own', size: 1.29, cells: grid(197.5, 111.2, 6) },
      crouch: { sheet: 'basic', y: [359, 425], base: 423, size: 1.29, cells: grid(197.5, 111.2, 4) },
      guard: { sheet: 'basic', y: [428, 499], base: 498, size: 1.29, cells: grid(197.5, 111.2, 4) },
      punch: { sheet: 'basic', y: [500, 570], base: 568, size: 1.29, cells: grid(197.5, 111.2, 6) },
      kick: { sheet: 'basic', y: [571, 642], base: 640, size: 1.29, cells: grid(197.5, 111.2, 6) },
      hurt: { sheet: 'basic', y: [643, 715], base: 713, size: 1.29, cells: grid(197.5, 111.2, 4) },
      knockdown: { sheet: 'basic', y: [716, 789], base: 787, size: 1.29, cells: grid(197.5, 111.2, 6) },
      recovery: { sheet: 'basic', y: [790, 868], base: 866, size: 1.29, cells: grid(197.5, 111.2, 6) },

      // ---- moves sheet (small frames) ----
      dash: {
        sheet: 'moves', y: [223, 273], base: 271,
        cells: [[16, 72], [72, 128], [128, 185], [185, 238], [238, 285], [285, 345], [345, 405], [405, 452]],
      },
      wave: { sheet: 'moves', y: [223, 273], base: 271, cells: [[486, 527], [532, 580], [585, 632], [637, 686]] },
      waveFx: { sheet: 'moves', y: [223, 273], base: 'center', cells: [[691, 740], [740, 790], [790, 840], [840, 890]] },
      rising: {
        sheet: 'moves', y: [205, 273], base: 271, ax: { 7: 1328, 8: 1398, 9: 1456 },
        cells: [[933, 965], [978, 1015], [1029, 1068], [1077, 1122], [1126, 1184], [1185, 1243], [1244, 1303], [1308, 1376], [1381, 1424], [1440, 1482]],
      },
      bind: { sheet: 'moves', y: [306, 370], base: 363, cells: [[13, 50], [63, 101], [112, 152], [162, 209], [209, 257]] },
      summon: { sheet: 'moves', y: [306, 370], base: 366, cells: [[516, 577], [583, 637]] },

    },
  },
  {
    // Rondo's Shadow Guardian (only appears when Rondo summons it)
    id: 'guardian',
    height: 200, // standing height at shadow scale 1 (the game makes it bigger)
    sheets: {
      guardian: { file: 'art/drawings/rondo-guardian-sheet.webp', standingHeight: 113, background: 'white' },
    },
    anims: {
      idle: { sheet: 'guardian', y: [428, 548], base: 544, cells: grid(157.5, 86.3, 7) },
      walk: { sheet: 'guardian', y: [430, 549], base: 545, cells: grid(802, 95.4, 8) },
      walkBack: { sheet: 'guardian', y: [585, 700], base: 695, cells: grid(71, 83.5, 8) },
      summon: {
        sheet: 'guardian', y: [575, 700], base: 697,
        cells: [[718, 830], [834, 958], [960, 1088], [1092, 1220], [1222, 1370], [1371, 1512]],
      },
      punch: { sheet: 'guardian', y: [732, 848], base: 844, cells: [[16, 114], [114, 210], [210, 306], [306, 412], [412, 534]] },
      groundBreaker: {
        sheet: 'guardian', y: [726, 842], base: 838,
        cells: [[553, 642], [642, 736], [736, 822], [822, 907], [907, 1002], [1002, 1104], [1104, 1205], [1205, 1301], [1301, 1406], [1406, 1520]],
      },
      overdrive: {
        sheet: 'guardian', y: [890, 1004], base: 999,
        cells: [[12, 104], [104, 197], [197, 290], [290, 399], [399, 484], [484, 593], [593, 711], [711, 820], [820, 922], [922, 1023], [1023, 1117], [1117, 1213], [1213, 1303], [1303, 1413], [1413, 1524]],
      },
    },
  },
];
