---
title: norm
description: 介绍矩阵运算中 `norm` 命令的用途、语法和示例。
keywords: norm,Matrix Calculations,矩阵运算
businessId: Script-Commands_norm
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# norm

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算矩阵或向量的范数。

此函数是两个内置函数的封装函数：`mnorm()`（用于计算矩阵范数）和 `vpnorm()`（用于计算向量 P-范数）。

**语法**
|代码| 功能|
|:---|:---|
|`N=norm(A);`|计算输入向量的 2-范数。|
|`N=norm(A,B);`|计算矩阵或向量的范数。第二个输入参数 *B* 允许用户指定所需的矩阵范数类型。关于 *B* 的详细说明见下文。|

如果 A 是矩阵，有效的参数 B 为：
- 1
返回 `max(sum(abs(A)))`。

- 2
返回 `max(svd(A))`。

- inf
返回 `max(sum(abs(A')))`。

- 'fro'
返回 `mnorm(A,'F')`。

如果 A 是向量（行向量或列向量），有效的参数 B 为：

- 1
返回 `sum(abs(A))`。

- 2
返回 `sum(abs(A)\.^2 )^(1/2)`。

- p
返回 `sum(abs(A)\.^p )^(1/p)`。

- inf
返回 `max(abs(A))`。

- \- inf
返回 `min(abs(A))`。

- 'fro'
返回 `sqrt(sum(diag(S * S')))`。

除 2-范数外，所有范数均使用 LAPACK 子程序 DLANGE 和 ZLANGE 计算。

*注意：*如果 *B* 为 `inf`（例如来自 `inf()` 的输出），则 norm 将计算矩阵 *A* 的无穷范数。

**示例**
示例 1：
```msf
X = [2 0 1;-1 1 0;-3 3 0;-3 3 0];
n = norm(X)
n = norm(X,1)
n = norm(X,2)
n = norm(X,inf)
# sparse matrix
X = diag(ones(1,5));
n = norm(X,'fro')
```
结果 1：
```msf
n =
    6.33730681
n =
             9
n =
    6.33730681
n =
             6
n =
    2.23606798
```

示例 2：
```msf
X = sin([2 0 1 -1 1 0]);
n = norm(X)
n = norm(X,1)
n = norm(X,2)
n = norm(X,5)
n = norm(X,inf)
n = norm(X,-inf)
n = norm(X,'fro')
```

结果 2：
```msf
n =
    1.71785973
n =
    3.43371038
n =
    1.71785973
n =
    1.13544885
n =
   0.909297427
n =
             0
n =
    1.71785973
```

**另见**
[`mnorm`](mnorm-zh.md)
