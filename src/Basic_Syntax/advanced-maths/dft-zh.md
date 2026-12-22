---
title: dft
description: 介绍高等数学中 `dft` 命令的用途、语法和示例。
keywords: dft,Advanced Maths,高等数学
businessId: Script-Commands_dft
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# dft

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算离散傅里叶变换。

**语法**
|代码| 功能|
|:---|:---|
|`f = dft(D, frequency_point, delta_time, frequency_length) ;` |按时间步长 *delta_time*，在指定的频率点和长度下计算 *D* 的离散傅里叶变换。|

**另见**
[`fft`](fft-zh.md)
