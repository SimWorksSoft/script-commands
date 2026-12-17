---
title: find
description: Finds non-zeros. find returns a matrix that contains the indices of the non-zero elements of the input matrix A.
keywords: find,Basic Operations,基本操作
businessId: Script-Commands_find
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# find

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Finds non-zeros.
`find` returns a matrix that contains the indices of the non-zero elements of the input matrix A.

**Syntax**
|Code|Function|
|:---|:---|
|`out = find(A);`|Returns a matrix that contains the indices of the non-zero elements of the input matrix *A*.|

**Example**

A common usage for `find`, is the selection of matrix elements that meet certain criteria.
```msf
 a = rand(4,4)
 x = a[ find( a < .1 )]
```
Result:
```msf
a =
   0.460981667  0.0106171295   0.290495008   0.268887907
   0.519936681   0.414229393   0.205473974   0.334269047
   0.160773635   0.232932165   0.561298728   0.277925879
   0.974579871   0.555183232   0.791246772   0.788529098
x =
  0.0106171295
```
