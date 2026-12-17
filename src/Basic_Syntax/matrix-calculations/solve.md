---
title: solve
description: Solves linear equations.
keywords: solve,Matrix Calculations,矩阵运算
businessId: Script-Commands_solve
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# solve

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Solves linear equations.

`solve` solves a system of linear equations:
$$A * X = B$$

*A*  is the coefficient matrix. *B* is the right hand side. *X* is the solution.
`solve` uses the LAPACK subroutines DGETRF, and ZGETRF if *A* is general. `solve` uses the LAPACK subroutines DSYTRF, and ZHETRF if *A* is symmetric.

**Syntax**
|Code| Function|
|:---|:---|
|`X=solve(A,B);`| Solves a system of linear equations:$A * X = B$.  *B* can contain multiple right-hand-sides, one in each column. `solve` returns a matrix of the solutions, *X*, where each column of the solution corresponds to a column of *B*.|
|`X=solve(A, B, 'TYPE');`|Solves a system of linear equations. The  third and optional argument *'TYPE'* allows the user to use different solve mode, the details can be seen below.|

The third and optional argument *'TYPE'* allows the user to override the symmetry check, and force the `solve` to use either the general or the symmetric solver:

- If *TYPE* is 'g' or 'G', the general solution is used.
- If *TYPE* is 's' or 'S', the symmetric solution is used.

**Example**

```msf
A = [1, 0;1, 1]

B = [2; 3]

X = solve(A, B)

Pr = A * X
```

Result: 

```msf
A =
             1             0
             1             1
B =
             2
             3
             
X =
             2
             1
Pr =
             2
             3
```
