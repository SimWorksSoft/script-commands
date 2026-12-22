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
**描述**
QR 分解。

**语法**
|代码|功能|
|:---|:---|
|`[Q,R]=qr(A);` |计算输入矩阵 A 的 QR 分解，使得 A = Q * R。|
|`[Q,R,P]=qr(A,'p');` |生成酉矩阵 Q、上三角矩阵 R 和置换矩阵 P，使得 A * P = Q * R。|

**示例**

```msf
a=[1, 2, 1, 1; 1, 1, 1, 1; 11, 10, 1, 1; 10, 11, 1, 1]
[q,r] = qr(a);

q*r
```
结果：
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
