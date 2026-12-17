---
title: ifft
description: 介绍高等数学中 `ifft` 命令的用途、语法和示例。
keywords: ifft,Advanced Maths,高等数学
businessId: Script-Commands_ifft
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# ifft

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Inverse Fast Fourier Transform Algorithm.

**Syntax**
|Code|Function|
|:---|:---|
|`v = ifft(D);`|Returns the inverse Fourier transform matrix with the same dimension as the matrix D.|
|`v = ifft(D, N);`|Calculates  the *N* point inverse discrete Fourier transform (DFT) of D by using inverse fast Fourier transform algorithm.|

**See also**
[`fft2`](fft2-zh.md)
