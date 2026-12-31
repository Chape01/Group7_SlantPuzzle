/**
 * Iterative DFS on the adjacency list to test if `target` is already
 * reachable from `start`. If true, adding (start, target) creates a cycle.
 * `stamp` must be >= 1 and different on every call that reuses `visited`.
 */
export function isReachableDFS(
  adj: readonly (readonly number[])[],
  start: number,
  target: number,
  visited: Int32Array,
  stamp: number,
): boolean {
  if (start === target) return true;
  const stack: number[] = [start];
  visited[start] = stamp;

  while (stack.length > 0) {
    const u = stack.pop()!;
    const neighbors = adj[u];
    for (let i = 0; i < neighbors.length; i++) {
      const v = neighbors[i];
      if (v === target) return true;
      if (visited[v] !== stamp) {
        visited[v] = stamp;
        stack.push(v);
      }
    }
  }
  return false;
}
