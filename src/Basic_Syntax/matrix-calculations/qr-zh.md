---
title: qr
description: 介绍矩阵运算中 `qr` 命令的用途、语法和示例。
keywords: qr,Matrix Calculations,矩阵运算
businessId: Script-Commands_qr
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# qr

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
QR decomposition.

**Syntax**
|Code|Function|
|:---|:---|
|`[Q,R]=qr(A);` |Computes the QR decomposition of the input matrix A such that: A=Q * R.|
|`[Q,R,P]=qr(A,'p');` |Produces unitary Q, upper triangular R and a permutation matrix P so that A * P = Q * R.|

**Example**

```msf
a=[1, 2, 1, 1; 1, 1, 1, 1; 11, 10, 1, 1; 10, 11, 1, 1]
[q,r] = qr(a);

q*r
```
Result:
```msf
a =
             1             2             1             1
             1             1             1             1
            11            10             1             1
            10            11             1             1
val =
             1             2             1             1
             1             1             1             1
            11            10             1             1
            10            11             1             1
```
