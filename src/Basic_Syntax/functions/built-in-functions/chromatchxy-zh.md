---
title: chromatchxy
description: 介绍函数中 `chromatchxy` 命令的用途、语法和示例。
keywords: chromatchxy,Functions,函数
businessId: Script-Commands_chromatchxy
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# chromatchxy

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

根据由 `chromatch` 函数计算得到的输入 X、Y 和 Z 三刺激值，返回 x 和 y 色度值。`chromatchxy` 函数假设光谱功率分布的波长单位为纳米，例如 $W/(m^2 · nm)$。

$x$ 和 $y$ 为无量纲量，计算公式如下：
$$x=\frac{X}{X+Y+Z},y=\frac{Y}{X+Y+Z}$$

**语法**

|代码|功能|
|:---|:---|
|`[x, y] = chromatchxy(X, Y, Z);`|根据由 `chromatch` 函数计算得到的输入 *X, Y, Z*，返回 *x* 和 *y* 色度值。|

**示例**

```msf
# create a dummy spectrum
lambda = linspace(380, 700, 500);             # unit: nm
spectrum = exp(-(lambda-550).^2 ./ (30).^2);  # spectral power distribution

[X1, Y1, Z1] = chromatch(spectrum, lambda);
[X2, Y2, Z2] = chromatch(spectrum, lambda, 'CIE 1931');
[X3, Y3, Z3] = chromatch(spectrum, lambda, 'CIE 1964');

[x2, y2] = chromatchxy(X2, Y2, Z2);
[x3, y3] = chromatchxy(X3, Y3, Z3);

```

**另见**

[`chromatchxy`](chromatchxy-zh.md)
