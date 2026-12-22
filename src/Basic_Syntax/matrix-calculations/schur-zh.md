---
title: schur
description: 介绍矩阵运算中 `schur` 命令的用途、语法和示例。
keywords: schur,Matrix Calculations,矩阵运算
businessId: Script-Commands_schur
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# schur

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
Schur 分解。

`schur` 函数返回 t 和 z，使得：
$$A = z * t * z'$$

**语法**
|代码|功能|
|:---|:---|
|`[z,t]=schur(A);`| 如果 A 为实矩阵，则 t 为“实 Schur（Real-Schur）”形式。“实 Schur”形式是具有 1x1 和 2x2 对角块的分块上三角矩阵；每个 2x2 对角块的主对角线元素相等，非对角线元素符号相反。2x2 块 [a, b; c, a] 的特征值为：a +/- sqrt(b * c)。 |

**示例**

```msf
a=[1, 2, 1, 1; 1, 1, 1, 1; 11, 10, 1, 1; 10, 11, 1, 1]
       
[z,t] = schur(a);

z * t * z.'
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
