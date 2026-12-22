---
title: factor
description: 介绍矩阵运算中 `factor` 命令的用途、语法和示例。
keywords: factor,Matrix Calculations,矩阵运算
businessId: Script-Commands_factor
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# factor

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
对方阵进行分解。

`factor` 函数计算输入矩阵 A 的 LU 分解。`factor` 返回 3 个元素。

**语法**
|代码| 功能|
|:---|:---|
|`[LU, Pvt, Rcond] = factor(A);`|如果 A 是一般矩阵，返回包含 LU 因子的矩阵 *LU*、包含主元索引的向量 *Pvt*，以及条件数估计的倒数 *Rcond*。|
|`[Ldl, Pvt, Rcond] = factor(A);`|如果 A 是对称矩阵，返回包含分块对角矩阵 *D* 以及用于获取 *L* 的乘子的矩阵 *Ldl*。*Pvt* 和 *Rcond* 与上述相同。|

用户可以通过可选参数 'TYPE' 覆盖 `factor` 对求解类型的自动选择。
|代码| 功能|
|:---|:---|
|`[LU, Pvt, Rcond]=factor(A, 'TYPE');`|'TYPE' 可以是 'g' 或 'G'，表示使用一般矩阵求解方式。|
|`[Ldl, Pvt, Rcond]=factor(A, 'TYPE');`|'TYPE' 可以是 's' 或 'S'，表示使用对称矩阵求解方式。|

`factor` 使用 LAPACK 子程序 DSYTRF、DSYCON 或 ZHETRF、ZHECON。
`factor` 以上述格式返回结果，以便与 `backsub` 配合用于重复求解。用户函数 `lu` 可将 `factor` 的结果拆分为独立的 L 矩阵和 U 矩阵。

**示例**

```msf
A = [10, -7, 0;
     -3,  2, 6;
      5, -1, 5];

[LU, Pvt, RCond] = factor(A);
[L, U, P] = lu(A);
# LU is combined from matrix L and matrix U.
L
U
LU
```

结果： 

```msf
L =
             1             0             0
           0.5             1             0
          -0.3         -0.04             1
U =
            10            -7             0
             0           2.5             5
             0             0           6.2
LU =
            10            -7             0
           0.5           2.5             5
          -0.3         -0.04           6.2
```
