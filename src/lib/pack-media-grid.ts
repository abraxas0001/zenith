export type MediaDim = { w: number; h: number };

export type PackedTile = {
  id: string;
  src: string;
  col: number;
  row: number;
  colSpan: number;
  rowSpan: number;
};

function ensureRows(occupied: boolean[][], minRow: number) {
  while (occupied.length <= minRow) {
    occupied.push([]);
  }
}

function rowLen(occupied: boolean[][], row: number, numCols: number) {
  ensureRows(occupied, row);
  while (occupied[row].length < numCols) {
    occupied[row].push(false);
  }
  return occupied[row];
}

function canPlace(
  occupied: boolean[][],
  r: number,
  c: number,
  colSpan: number,
  rowSpan: number,
  numCols: number,
): boolean {
  if (c + colSpan > numCols) return false;
  for (let dr = 0; dr < rowSpan; dr++) {
    const row = rowLen(occupied, r + dr, numCols);
    for (let dc = 0; dc < colSpan; dc++) {
      if (row[c + dc]) return false;
    }
  }
  return true;
}

function mark(
  occupied: boolean[][],
  r: number,
  c: number,
  colSpan: number,
  rowSpan: number,
  numCols: number,
) {
  for (let dr = 0; dr < rowSpan; dr++) {
    const row = rowLen(occupied, r + dr, numCols);
    for (let dc = 0; dc < colSpan; dc++) {
      row[c + dc] = true;
    }
  }
}

function colSpanCandidates(aspect: number, numCols: number, maxColSpan: number): number[] {
  const n = numCols;
  const cap = Math.min(n, Math.max(1, maxColSpan));
  const dedupe = (arr: number[]) => arr.filter((x, i, a) => x >= 1 && x <= cap && a.indexOf(x) === i);
  if (aspect >= 1.2) {
    return dedupe([
      cap,
      cap - 1,
      Math.max(2, Math.ceil((cap * 2) / 3)),
      Math.ceil(cap / 2),
      3,
      2,
    ]);
  }
  if (aspect <= 0.85) {
    return dedupe([2, 1, 3]);
  }
  return dedupe([3, 2, Math.ceil(cap / 2), 4]);
}

function firstFit(
  occupied: boolean[][],
  colSpan: number,
  rowSpan: number,
  numCols: number,
  maxScanRows: number,
): { r: number; c: number } | null {
  for (let r = 0; r < maxScanRows; r++) {
    for (let c = 0; c <= numCols - colSpan; c++) {
      if (canPlace(occupied, r, c, colSpan, rowSpan, numCols)) {
        return { r, c };
      }
    }
  }
  return null;
}

/**
 * Pack media tiles into a numCols-column grid with fixed row height (px).
 * Spans are chosen so tile aspect ratio (colSpan*cellW)/(rowSpan*rowH) ≈ w/h.
 */
export function packMediaTiles(
  items: { id: string; src: string; dim: MediaDim }[],
  numCols: number,
  rowHeightPx: number,
  containerWidthPx: number,
  options?: { maxColSpan?: number },
): { tiles: PackedTile[]; rowCount: number } {
  if (items.length === 0 || numCols < 1 || containerWidthPx < 40) {
    return { tiles: [], rowCount: 0 };
  }

  const maxColSpan = Math.min(numCols, options?.maxColSpan ?? numCols);

  const cellW = containerWidthPx / numCols;
  const sorted = [...items].sort((a, b) => b.dim.w * b.dim.h - a.dim.w * a.dim.h);

  const occupied: boolean[][] = [];
  const tiles: PackedTile[] = [];
  const maxScanRows = 400;

  for (const { id, src, dim } of sorted) {
    const w = Math.max(1, dim.w);
    const h = Math.max(1, dim.h);
    const aspect = w / h;

    const candidates = colSpanCandidates(aspect, numCols, maxColSpan);
    let placed: PackedTile | null = null;

    for (const colSpan of candidates) {
      const tileW = colSpan * cellW;
      const tileH = tileW / aspect;
      const rowSpan = Math.max(1, Math.ceil(tileH / rowHeightPx));

      const pos = firstFit(occupied, colSpan, rowSpan, numCols, maxScanRows);
      if (pos) {
        mark(occupied, pos.r, pos.c, colSpan, rowSpan, numCols);
        placed = { id, src, col: pos.c, row: pos.r, colSpan, rowSpan };
        break;
      }
    }

    if (!placed) {
      const colSpan = Math.min(Math.min(2, maxColSpan), numCols);
      const rowSpan = 2;
      const pos = firstFit(occupied, colSpan, rowSpan, numCols, maxScanRows);
      const r = pos ? pos.r : occupied.length;
      const c = pos ? pos.c : 0;
      mark(occupied, r, c, colSpan, rowSpan, numCols);
      placed = { id, src, col: c, row: r, colSpan, rowSpan };
    }

    tiles.push(placed);
  }

  let rowCount = 0;
  for (const t of tiles) {
    rowCount = Math.max(rowCount, t.row + t.rowSpan);
  }

  return { tiles, rowCount: Math.max(rowCount, 1) };
}

const PORTRAIT_ASPECT_MAX = 1.02;
const LANDSCAPE_ASPECT_MIN = 1.12;

/**
 * Optimized strip for exactly two portrait + one landscape assets (typical portfolio row).
 * Packs as [ P | P ] over full width, then [    landscape    ] — no dead column space.
 */
export function tryPackTwoPortraitsOneLandscape(
  items: { id: string; src: string; dim: MediaDim }[],
  numCols: number,
  rowHeightPx: number,
  containerWidthPx: number,
): { tiles: PackedTile[]; rowCount: number } | null {
  if (items.length !== 3 || numCols < 4 || containerWidthPx < 40) return null;
  if (numCols % 2 !== 0) return null;

  const cellW = containerWidthPx / numCols;
  const halfCols = numCols / 2;

  const annotated = items.map((it) => ({
    ...it,
    a: it.dim.w / Math.max(1, it.dim.h),
  }));

  const landscapes = annotated.filter((x) => x.a >= LANDSCAPE_ASPECT_MIN);
  const portraits = annotated.filter((x) => x.a <= PORTRAIT_ASPECT_MAX);

  if (landscapes.length !== 1 || portraits.length !== 2) return null;

  const L = landscapes[0];
  const [P1, P2] = portraits;

  const portTileW = halfCols * cellW;
  const aspectP1 = P1.dim.w / Math.max(1, P1.dim.h);
  const aspectP2 = P2.dim.w / Math.max(1, P2.dim.h);
  const portRows = Math.max(
    1,
    Math.ceil(portTileW / aspectP1 / rowHeightPx),
    Math.ceil(portTileW / aspectP2 / rowHeightPx),
  );

  const aspectL = L.dim.w / Math.max(1, L.dim.h);
  const landTileW = numCols * cellW;
  const landRows = Math.max(1, Math.ceil(landTileW / aspectL / rowHeightPx));

  const tiles: PackedTile[] = [
    { id: P1.id, src: P1.src, col: 0, row: 0, colSpan: halfCols, rowSpan: portRows },
    { id: P2.id, src: P2.src, col: halfCols, row: 0, colSpan: halfCols, rowSpan: portRows },
    { id: L.id, src: L.src, col: 0, row: portRows, colSpan: numCols, rowSpan: landRows },
  ];

  return { tiles, rowCount: portRows + landRows };
}
