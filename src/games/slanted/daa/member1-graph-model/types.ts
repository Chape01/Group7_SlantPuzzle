import type { Size } from '@studio/engine/geometry';

export interface SlantCellEdges {
  readonly index: number;
  readonly x: number;
  readonly y: number;
  readonly backslash: readonly [number, number];
  readonly forward: readonly [number, number];
}

export interface SlantGraph extends Size {
  readonly numVertices: number;
  readonly numCells: number;
  readonly numPossibleEdges: number;
  readonly clues: Int8Array;
  readonly cells: readonly SlantCellEdges[];
  readonly adj: number[][];
  readonly degree: Int8Array;
  readonly remaining: Int8Array;
  readonly slashes: Int8Array;
}

/** Maps a grid intersection (x, y) to its vertex ID in [0, V - 1]. */
export function vertexIndex(w: number, x: number, y: number): number {
  return y * (w + 1) + x;
}
