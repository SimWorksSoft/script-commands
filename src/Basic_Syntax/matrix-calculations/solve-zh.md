---
title: solve
description: 介绍矩阵运算中 `solve` 命令的用途、语法和示例。
keywords: solve,Matrix Calculations,矩阵运算
businessId: Script-Commands_solve
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# solve

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
求解线性方程组。

`solve` 求解如下线性方程组：
$$A * X = B$$

*A* 为系数矩阵，*B* 为右端项，*X* 为方程组的解。
如果 *A* 是一般矩阵，`solve` 使用 LAPACK 子程序 DGETRF 和 ZGETRF；如果 *A* 是对称矩阵，则使用 LAPACK 子程序 DSYTRF 和 ZHETRF。

**语法**
|代码| 功能|
|:---|:---|
|`X=solve(A,B);`|求解线性方程组：$A * X = B$。*B* 可以包含多个右端项，每列对应一个。`solve` 返回解矩阵 *X*，其中解的每一列对应 *B* 的相应列。|
|`X=solve(A, B, 'TYPE');`|求解线性方程组。第三个可选参数 *'TYPE'* 允许用户使用不同的求解模式，详见下文。|

第三个可选参数 *'TYPE'* 允许用户覆盖对称性检查，并强制 `solve` 使用一般求解器或对称求解器：

- 如果 *TYPE* 为 'g' 或 'G'，则使用一般求解方式。
- 如果 *TYPE* 为 's' 或 'S'，则使用对称求解方式。

**示例**

```msf
A = [1, 0;1, 1]

B = [2; 3]

X = solve(A, B)

Pr = A * X
```

结果： 

```msf
A =
             1             0
             1             1
B =
             2
             3
             
X =
             2
             1
Pr =
             2
             3
```
