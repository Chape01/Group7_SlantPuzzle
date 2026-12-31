# Graph Model

- **Author:** [Abhinandana] (`@abhinandanaVT`)
- **Representation:** Hybrid **Adjacency List** (`adj: number[][]`) + **Cell Edge List** (`cells: SlantCellEdges[]`).
- **Why not adjacency matrix?** Slant is sparse (max degree 4, active edges `<= N < V`), so an adjacency matrix wastes `O(V^2)` memory.
- **Files:** `types.ts`, `builder.ts`, `operations.ts`, `cycle-check.ts`, `graph-model.ts`.
