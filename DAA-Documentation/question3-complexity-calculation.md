# Question 3: Complexity Calculation of Slant Game

## 1. Introduction

This section calculates the graph size and theoretical complexity of the Slant Game solver using different board dimensions.

Let:

- R = Number of rows.
- C = Number of columns.
- N = Total number of squares.
- V = Total number of grid intersection points.
- E = Total number of possible diagonal edges.

## 2. Complexity Formulas

Number of squares:

N = R × C

Number of vertices:

V = (R + 1) × (C + 1)

Number of possible edges:

E = 2 × R × C

Number of selected edges in a completed board:

E_s = R × C

Space complexity:

S(N) = O(N)

Conservative worst-case time-complexity upper bound:

T(N) = O(N² × α(V))

Here, α(V) is the inverse Ackermann function associated with Disjoint Set Forest operations.

## 3. Calculation for a 3 × 3 Board

Given:

R = 3, C = 3

Total squares:

N = 3 × 3 = 9

Total vertices:

V = (3 + 1) × (3 + 1) = 16

Possible edges:

E = 2 × 3 × 3 = 18

Selected edges:

E_s = 3 × 3 = 9

Space complexity:

S(9) = O(9) = O(N)

Time-complexity upper-bound expression:

T(9) = O(9² × α(16))

T(9) = O(81 × α(16))

Since α(V) grows extremely slowly, the simplified expression is approximately O(81).

This is a theoretical upper-bound expression, not an exact execution-time measurement.

## 4. Comparison of Different Board Sizes

| Board Size | Squares (N) | Vertices (V) | Possible Edges (E) | N² |
|---|---:|---:|---:|---:|
| 3 × 3 | 9 | 16 | 18 | 81 |
| 4 × 4 | 16 | 25 | 32 | 256 |
| 5 × 5 | 25 | 36 | 50 | 625 |
| 6 × 6 | 36 | 49 | 72 | 1296 |
| 8 × 8 | 64 | 81 | 128 | 4096 |
| 10 × 10 | 100 | 121 | 200 | 10000 |

## 5. Observation

As the board size increases, the number of squares, vertices and possible edges also increases.

The space required by the solver grows linearly with the number of squares.

The conservative time-complexity upper bound grows approximately quadratically with the number of squares, apart from the very slowly growing inverse Ackermann factor.

## 6. Conclusion

The complexity calculations show that the Slant Game solver uses linear space and has a conservative quadratic time-complexity upper bound in terms of the number of squares.

Graph representation and the Disjoint Set Forest help the solver manage connections and avoid cycles efficiently.
