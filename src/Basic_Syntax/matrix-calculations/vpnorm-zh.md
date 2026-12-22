---
title: vpnorm
description: 介绍矩阵运算中 `vpnorm` 命令的用途、语法和示例。
keywords: vpnorm,Matrix Calculations,矩阵运算
businessId: Script-Commands_vpnorm
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# vpnorm

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算向量 P-范数。

`vpnorm` 计算向量 V 的 P-范数。第二个参数为必选参数，用于指定 P 的值。

**语法**
|代码| 功能|
|:---|:---|
|`out = vpnorm ( V , P );`|`vpnorm` 计算向量 V 的 P-范数。第二个参数为必选参数，用于指定 P 的值。|

**示例**

```msf
# Cauchy Inequality
a = rand(3, 1);
b = rand(3, 1);

# D_InEql <= 0
D_InEql = dot(a, b) - vpnorm(a, 2)*vpnorm(b, 2)

# There exists a constant t > 0 such that d_i= t * c_i, (i = 1, 2, 3), so the inequality will be an equality.
c = rand(3, 1);
d = 2 * c;
D_Eql = dot(c, d) - vpnorm(c, 2)*vpnorm(d, 2)
```

结果：
```msf
D_InEql =
  -0.212200821
D_Eql =
-4.4408921e-16
```
