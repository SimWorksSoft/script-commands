---
title: czt1d
description: 介绍高等数学中 `czt1d` 命令的用途、语法和示例。
keywords: czt1d,Advanced Maths,高等数学
businessId: Script-Commands_czt1d
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# czt1d

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
计算指定信号的一维线性调频 Z 变换（或逆线性调频 Z 变换）。

**语法**
|代码|功能|
|:---|:---|
|`czt1d(x_t, t, omega, type);`|若 *type* 为 0，则计算时域信号 *x_t* 在每个所需角频率 *omega* 处的一维线性调频 Z 变换。输入信号 *x_t* 是自变量 *t*（通常为时间）的函数，*omega* 是频域中的角频率。若 *type* 不为 0，则执行逆线性调频 Z 变换（iczt）。|

**另见**
[`czt`](czt-zh.md)
