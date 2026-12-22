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
**描述**
快速傅里叶逆变换算法。

**语法**
|代码|功能|
|:---|:---|
|`v = ifft(D);`|返回与矩阵 D 维度相同的傅里叶逆变换矩阵。|
|`v = ifft(D, N);`|使用快速傅里叶逆变换算法计算 D 的 *N* 点离散傅里叶逆变换（IDFT）。|

**另见**
[`fft2`](fft2-zh.md)
