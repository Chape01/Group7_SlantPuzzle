#Graph Modelling of Slant Game

## 1. Introduction

Slant Game, also known as Gokigen Naname, is a logic puzzle played on a rectangular grid. Each square contains exactly one diagonal line, either `/` or `\`. Numbers at the grid intersection points indicate how many diagonal lines must connect to that point.

The game can be represented using an undirected graph. Graph theory helps us understand the connections between grid points and check whether a solution follows the puzzle rules.

## 2. Graph Representation

The graph is represented as:

G = (V, E)

Where:

- V represents the set of vertices.
- E represents the set of possible edges.

### 2.1 Vertices

Each intersection point of the grid is represented as a vertex in the graph.

### 2.2 Edges

Each square has two possible diagonal connections:

- `/` represents one possible diagonal edge.
- `\` represents the other possible diagonal edge.

When the player selects a diagonal, that diagonal becomes an active edge in the graph.

## 3. Mathematical Representation

Let:

- R = Number of rows in the board.
- C = Number of columns in the board.

The total number of vertices is:

V = (R + 1) × (C + 1)

Each square has two possible diagonal edges. Therefore, the total number of possible edges is:

E = 2 × R × C

In a completed puzzle, exactly one diagonal is selected in every square. Therefore:

Selected edges = R × C

## 4. Graph Constraints

The Slant Game follows these graph-based constraints:

1. **Degree Constraint:** Every numbered vertex must have exactly the number of connected diagonal edges specified by its clue.

2. **One Diagonal Per Square:** Every square must contain exactly one diagonal, either `/` or `\`.

3. **Cycle Constraint:** The selected edges must not form a cycle. A cycle occurs when a path of selected edges returns to its starting vertex.

4. **Valid Solution:** A completed board must satisfy all the above constraints.

## 5. Example

Consider a board with 3 rows and 3 columns.

Number of vertices:

V = (3 + 1) × (3 + 1) = 16

Number of possible edges:

E = 2 × 3 × 3 = 18

Number of selected edges in a completed board:

Selected edges = 3 × 3 = 9

Therefore, the graph contains:

- 16 vertices.
- 18 possible diagonal edges.
- 9 selected diagonal edges in a completed solution.

## 6. Conclusion

The Slant Game can be modelled as an undirected graph in which grid intersection points are vertices and diagonal lines are edges. The degree constraints and cycle prevention rules are used to determine whether a puzzle solution is valid. This graph representation helps apply graph theory concepts and algorithms to solve the game.
