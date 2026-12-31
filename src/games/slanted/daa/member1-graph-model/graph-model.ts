export type { SlantCellEdges, SlantGraph } from './types';
export { vertexIndex } from './types';
export { buildSlantGraph } from './builder';
export { addEdge, hasValidDegrees, removeEdge } from './operations';
export { isReachableDFS } from './cycle-check';
