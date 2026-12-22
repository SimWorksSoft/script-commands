---
title: svd
description: 介绍矩阵运算中 `svd` 命令的用途、语法和示例。
keywords: svd,Matrix Calculations,矩阵运算
businessId: Script-Commands_svd
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# svd

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
奇异值分解。

输出包含上述三个对象（u、sigma、v）。根据第二个可选字符串参数的取值，可以计算不同形式的左、右奇异向量。

**语法**
|代码| 功能|
|:---|:---|
|`[u,sigma,v]=svd(A)`|计算输入矩阵 A 的奇异值，以及精简形式的左、右奇异向量，满足 A = U * sigma * V'。|
|`[u, sigma, v]=svd(A, 'TYPE');`|以指定形式计算奇异向量。'TYPE' 可以是 *'S'*（返回精简版本的 U 和 V，此为默认选项）、*'A'*（返回完整的 U 和 V）或 *'N'*（不计算 U 和 V，返回空的 U 和 V）。|

**示例**

```msf
A = [0.96, 1.72; 2.28, 0.96];
[u,sigma,v] = svd(A)
```
结果：
```msf
u =
          -0.6          -0.8
          -0.8           0.6

sigma =
             3             0
             0             1

v =
          -0.8           0.6
          -0.6          -0.8
```
