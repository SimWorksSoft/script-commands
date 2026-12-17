---
title: norm
description: Computes the matrix or vector norm.
keywords: norm,Matrix Calculations,矩阵运算
businessId: Script-Commands_norm
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# norm

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Computes the matrix or vector norm.

This function is a cover-function for the two builtin functions `mnorm()`, which computes matrix-norms, and `vpnorm()`, which computes vector P-norms.

**Syntax**
|Code| Function|
|:---|:---|
|`N=norm(A);`|Computes the 2-norm of the input vector.|
|`N=norm(A,B);`|Computes the matrix or vector norm. The second input parameter *B* allows the user to specify the desired type of matrix norm. The details about *B* can be seen below.|

If A is a matrix, valid B arguments are:
- 1
Returns  `max(sum(abs(A)))`.

- 2
Returns `max(svd(A))`.

- inf
Returns `max(sum(abs(A')))`.

- 'fro'
Returns mnorm(A,'F').

If A is a vector(either row or column), valid B arguments are:

- 1
Returns `sum(abs(A))`.

- 2
Returns `sum(abs(A)\.^2 )^(1/2)`.

- p
Returns `sum(abs(A)\.^p )^(1/p)`.

- inf
Returns `max(abs(A))`.

- \- inf
Returns `min(abs(A))`.

- 'fro'
Returns `sqrt(sum(diag(S * S')))`.

LAPACK subroutines DLANGE and ZLANGE are used to compute all norms, except the 2-norm.

*Note:* If *B* is `inf` (the output from `inf()`, for example), then norm will compute the infinity norm of the matrix *A*.

**Example**
Example 1:
```msf
X = [2 0 1;-1 1 0;-3 3 0;-3 3 0];
n = norm(X)
n = norm(X,1)
n = norm(X,2)
n = norm(X,inf)
# sparse matrix
X = diag(ones(1,5));
n = norm(X,'fro')
```
Result 1:
```msf
n =
    6.33730681
n =
             9
n =
    6.33730681
n =
             6
n =
    2.23606798
```

Example 2:
```msf
X = sin([2 0 1 -1 1 0]);
n = norm(X)
n = norm(X,1)
n = norm(X,2)
n = norm(X,5)
n = norm(X,inf)
n = norm(X,-inf)
n = norm(X,'fro')
```

Result 2:
```msf
n =
    1.71785973
n =
    3.43371038
n =
    1.71785973
n =
    1.13544885
n =
   0.909297427
n =
             0
n =
    1.71785973
```

**See also**
[`mnorm`](mnorm.md)
