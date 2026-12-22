---
title: backsub
description: 介绍矩阵运算中 `backsub` 命令的用途、语法和示例。
keywords: backsub,Matrix Calculations,矩阵运算
businessId: Script-Commands_backsub
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# backsub

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
通过回代法求解 $Ax = B$。

`backsub` 函数用于计算如下线性方程组的解：
$$A * X = B$$

`backsub` 的第一个参数是由 `factor(A)` 的结果转换而成的结构体。第二个参数是矩阵 B，矩阵 B 可以包含多个右端项。

`backsub` 返回矩阵 X，其中包含上述方程组的解。

如果输入结构体包含 LU 分解因子，`backsub` 使用 LAPACK 子程序 DGETRS 或 ZGETRS；如果输入结构体包含 LDL 分解因子，则使用 LAPACK 子程序 DSYTRS 或 ZHETRS。

**语法**
|代码| 功能|
|:---|:---|
|`out = backsub( A_F, B );`|通过回代法返回 $Ax = B$ 的解。输入 *A_F* 是由 `factor(A)` 的输出转换而成的结构体。如果 A 是一般矩阵，输入结构体必须包含三个名为 "lu"、"pvt" 和 "rcond" 的字段，它们的值可由 `factor` 函数生成。如果 A 是对称矩阵，输入结构体必须包含三个名为 "ldl"、"pvt" 和 "rcond" 的字段，它们的值可由 `factor` 函数生成。|

**示例**
- A 是一般矩阵。

```msf
A = [1, 2, 3; 4, 5, 6; 7, 8, 0];
B = [1; 2; 3];

[Lu, Pvt, Rcond] = factor(A);
F = struct('lu': Lu, 'pvt': Pvt, 'rcond': Rcond);
X = backsub(F, B)

# verify the matrix X is the solution of matrix equation A * X = B
D = A * X - B

```
结果：
```msf
X =
  -0.333333333
   0.666666667
             0
D =
-1.11022302e-16
             0
             0
```

- A 是对称矩阵

```msf
A = [1, 2, 0; 2, 5, 6; 0, 6, 9]
B = [5; 30; 39];

[Ldl, Pvt, Rcond] = factor(A);
F = struct("ldl": Ldl, "pvt": Pvt, "rcond": Rcond);
X = backsub(F, B)

# verify the matrix X is the solution of matrix equation A * X = B
D = A * X - B
```
结果：

```msf
X =
             1
             2
             3
D =
             0
             0
             0
```

**另见**
[`factor`](factor-zh.md), [`inv`](inv-zh.md), [`lu`](lu-zh.md), [`solve`](solve-zh.md)
