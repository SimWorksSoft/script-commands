---
title: spconvert
description: Converts a full column matrix to sparse storage.
keywords: spconvert,Matrix Calculations,矩阵运算
businessId: Script-Commands_spconvert
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# spconvert

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Converts a full column matrix to sparse storage.

`spconvert` converts its argument to, or from, the sparse storage format. If the argument is a 3 (or 4) column full matrix, the argument is converted to sparse storage format. The 1st two columns are taken as the row and column indices for the elements in the third column. The rows of the input matrix do not have to be in any particular order. If there are duplicate elements (same row and column number), then they are summed.

If the argument is a sparse matrix, then it is converted to a full matrix with 3 columns. The first two columns are the row and column indices of each non-zero element, and the third column contains the corresponding element values (columns 3 and 4 if the matrix is complex).

**Syntax**
|Code| Function|
|:---|:---|
|`out = spconvert ( A );`|Converts a full column matrix to sparse storage.|

**Example**
Creates a sparse matrix of zeros with 1000 rows, and 1000 columns.

```msf
s = spconvert([ 1000, 1000, 0 ])
show(s);
```
Result:
```msf
s =
	[all zeros]
	nr                  :	1000
	nc                  :	1000
	n                   :	1e+06
	nnz                 :	0
	class               :	num
	type                :	real
	storage             :	sparse
```

**See also**
[`sparse`](sparse.md), [`full`](full.md)
