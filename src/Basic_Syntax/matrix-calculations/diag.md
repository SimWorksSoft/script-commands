---
title: diag
description: Constructs diagonal matrix using input argument.
keywords: diag,Matrix Calculations,矩阵运算
businessId: Script-Commands_diag
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# diag

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Constructs diagonal matrix using input argument.

If the 1st argument A is a 1xN matrix, constructs a diagonal matrix from the input. Optionally if K (scalar) is specified then create a matrix with the vector as the Kth diagonal.

>K = 0, the elements of input are arranged on the main diagonal.
>K < 0, the elements of input are arranged below the main diagonal.
>K > 0, the elements of input are arranged above the main diagonal.

If the 1st argument is a MxN matrix, constructs a 1xN matrix from the diagonal elements of the input matrix. Optionally if K is specified return the vector from the Kth diagonal of the input matrix.

>K = 0, the elements of the newly constructed vector are from the main diagonal of the input.
>K < 0, the elements of the newly constructed vector are from the diagonal below the main diagonal of the input.
>K > 0, the elements of the newly constructed vector are from the diagonal above the main diagonal of the input.

**Syntax**
|Code|Function|
|:---|:---|
|`out = diag( A );`|If the 1st argument, A is a 1xN matrix, constructs a diagonal matrix from the input. If the 1st argument is a MxN matrix, constructs a 1xN matrix from the diagonal elements of the input matrix.|
|`out = diag( A, K );`|If the 1st argument, A is a 1xN matrix, constructs a diagonal matrix from the input with the vector as the Kth diagonal. If the 1st argument is a MxN matrix, constructs a 1xN matrix from the diagonal elements of the input matrix from the Kth diagonal of the input matrix.|

**Example**

```msf
# create matrix A
A = [1, 2, 3 ];

# use A to construct a new matrix 
# and the elements of A are arranged on the main diagonal 
B_onMainDiag = diag(A, 0)

# use A to construct a new matrix and
# the elements of A are arranged on the first diagonal above the main diagonal
B_aboveMainDialog = diag(A, 1)

# use A to construct a new matrix and
# the elements of A are arranged on the second diagonal below the main diagonal
B_belowMainDialog = diag(A, -2)
```

Result:

```msf
B_onMainDiag =
             1             0             0
             0             2             0
             0             0             3
B_aboveMainDialog =
             0             1             0             0
             0             0             2             0
             0             0             0             3
             0             0             0             0
B_belowMainDialog =
             0             0             0             0             0
             0             0             0             0             0
             1             0             0             0             0
             0             2             0             0             0
             0             0             3             0             0
```

**See also**
[`tril`](tril.md), [`triu`](triu.md)
