import { BACKSLASH, EMPTY, FORWARD, NO_CLUE } from '../../grid';
import type { SlantGraph } from './types';

/** Adds an undirected active edge (u, v) to the adjacency list. */
export function addEdge(
  graph: SlantGraph,
  cellIndex: number,
  slash: typeof BACKSLASH | typeof FORWARD,
  u: number,
  v: number,
): void {
  graph.slashes[cellIndex] = slash;
  graph.adj[u].push(v);
  graph.adj[v].push(u);
  graph.degree[u]++;
  graph.degree[v]++;
}

/** Undoes the most recently added edge (u, v) in O(1) LIFO order. */
export function removeEdge(graph: SlantGraph, cellIndex: number, u: number, v: number): void {
  graph.degree[v]--;
  graph.degree[u]--;
  graph.adj[v].pop();
  graph.adj[u].pop();
  graph.slashes[cellIndex] = EMPTY;
}

/** Verifies every numbered vertex matches its exact clue degree. */
export function hasValidDegrees(graph: SlantGraph): boolean {
  for (let v = 0; v < graph.numVertices; v++) {
    const clue = graph.clues[v];
    if (clue !== NO_CLUE && graph.degree[v] !== clue) return false;
  }
  return true;
}
