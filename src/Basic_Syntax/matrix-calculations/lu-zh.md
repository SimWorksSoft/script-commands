---
title: lu
description: 介绍矩阵运算中 `lu` 命令的用途、语法和示例。
keywords: lu,Matrix Calculations,矩阵运算
businessId: Script-Commands_lu
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# lu

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算矩阵 A 的 L 和 U 分解因子。

`lu` 函数是一个用户函数，它调用内置函数 `factor`。`factor` 使用 LAPACK 函数 DGETRF/ZGETRF 和 DGECON/ZGECON 执行分解。

**语法**
|代码| 功能|
|:---|:---|
|`[L, U, P] = lu (A)`|计算输入矩阵 *A* 的 "LU" 分解因子。输入矩阵必须为方阵。`lu()` 返回 L、U、P。分解形式为：A = P'\*L\*U。|

**示例**

```msf
A = [17    24     1     8    15
    23     5     7    14    16
     4     6    13    20    22
    10    12    19    21     3
    11    18    25     2     9]

[L, U, P] = lu(A);

P.' * L * U
```
结果：

```msf
A =
            17            24             1             8            15
            23             5             7            14            16
             4             6            13            20            22
            10            12            19            21             3
            11            18            25             2             9
 

val =
            17            24             1             8            15
            23             5             7            14            16
             4             6            13            20            22
            10            12            19            21             3
            11            18            25             2             9

```
