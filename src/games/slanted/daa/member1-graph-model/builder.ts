import type { Size } from '@studio/engine/geometry';
import type { SlantCellEdges, SlantGraph } from './types';
import { vertexIndex } from './types';

/** Builds the initial empty graph for a Slant board of size w x h. */
export function buildSlantGraph(size: Size, clues: Int8Array): SlantGraph {
  const { w, h } = size;
  const numVertices = (w + 1) * (h + 1);
  const numCells = w * h;

  if (clues.length !== numVertices) {
    throw new Error(`Expected ${numVertices} clues for ${w}x${h} board, got ${clues.length}`);
  }

  const adj: number[][] = Array.from({ length: numVertices }, () => []);
  const degree = new Int8Array(numVertices);
  const remaining = new Int8Array(numVertices);
  const cells: SlantCellEdges[] = new Array(numCells);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const index = y * w + x;
      const tl = vertexIndex(w, x, y);
      const tr = vertexIndex(w, x + 1, y);
      const bl = vertexIndex(w, x, y + 1);
      const br = vertexIndex(w, x + 1, y + 1);

      cells[index] = {
        index,
        x,
        y,
        backslash: [tl, br],
        forward: [tr, bl],
      };

      remaining[tl]++;
      remaining[tr]++;
      remaining[bl]++;
      remaining[br]++;
    }
  }

  return {
    w,
    h,
    numVertices,
    numCells,
    numPossibleEdges: 2 * numCells,
    clues: Int8Array.from(clues),
    cells,
    adj,
    degree,
    remaining,
    slashes: new Int8Array(numCells),
  };
}
