---
title: fft2
description: 介绍高等数学中 `fft2` 命令的用途、语法和示例。
keywords: fft2,Advanced Maths,高等数学
businessId: Script-Commands_fft2
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# fft2

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Two-dimensional Fourier Transform.

**Syntax**
|Code|Function|
|:---|:---|
|`f = fft2(x);`|Returns the two-dimensional Fourier transform matrix with the same dimension as the matrix *x*.|
|`f = fft2(x, mrows, ncols)`|Returns the two-dimensional Fourier transform matrix with designated dimension ( *mrows, ncols* ).|

**See also**
[`fft`](fft-zh.md)
