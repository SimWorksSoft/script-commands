---
title: ifft2
description: 介绍高等数学中 `ifft2` 命令的用途、语法和示例。
keywords: ifft2,Advanced Maths,高等数学
businessId: Script-Commands_ifft2
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# ifft2

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
二维傅里叶逆变换。

**语法**
|代码|功能|
|:---|:---|
|`f = ifft2(x);`|返回与矩阵 x 维度相同的二维傅里叶逆变换矩阵。|
|`f = ifft2(x, mrows, ncols);`|返回具有指定维度（*mrows, ncols*）的二维傅里叶逆变换矩阵。|

**另见**
[`fft`](fft-zh.md)
