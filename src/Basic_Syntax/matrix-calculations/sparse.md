---
title: sparse
description: Converts full (dense) storage to sparse storage.
keywords: sparse,Matrix Calculations,矩阵运算
businessId: Script-Commands_sparse
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# sparse

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Converts full (dense) storage to sparse storage.

`sparse` converts its argument from a dense storage format to the sparse storage format. If the argument is already sparse, then it is condensed (any non-zeros are removed). The sparse storage format is commonly referred to as sparse row-wise storage. Only the non-zero elements of the matrix are stored in a row-wise fashion. Row-wise storage is used for several reasons:
- The matrix vector product A * x is a very common operation, efficiently performed with row-wise storage.
- Row-wise (and column-wise) storage is a very general storage scheme that works well for general non-symmetric matrices. There is a penalty to pay for storing symmetric matrices in this fashion, but it is small.

Certain operations on sparse matrices will return dense matrices. For instance, the cosine operation on a sparse matrix will create a dense matrix with ones where there used to be zeros.

Sparse matrices are printed differently than full, or dense matrices. Only the non-zero elements are printed, along with their row and column values. 

**Syntax**
|Code| Function|
|:---|:---|
|`out = sparse( A );`|Converts full (dense) storage to sparse storage.|

**Example**
```msf
a = [0, 1, 0;
     2, 0, 0;
     0, 0, 3];
s = sparse(a)
```
Result:
```msf
s =
 (1, 2)    	           1
 (2, 1)    	           2
 (3, 3)    	           3
```
**See also**
[`spconvert`](spconvert.md), [`full`](full.md)
