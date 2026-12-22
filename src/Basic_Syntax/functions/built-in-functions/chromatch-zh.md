---
title: chromatch
description: 介绍函数中 `chromatch` 命令的用途、语法和示例。
keywords: chromatch,Functions,函数
businessId: Script-Commands_chromatch
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# chromatch

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

使用指定色度系统（*CIE 1931* 或 *CIE 1964*）的颜色匹配函数，计算并返回给定光谱功率分布（单位面积单位波长的功率）对应的 $X$、$Y$ 和 $Z$ 三刺激值。颜色匹配函数假设光谱功率分布的波长单位为纳米，即 $W / (m^{2}·nm)$。

$X$、$Y$ 和 $Z$ 的计算表达式如下：

$$ X=\int I(\lambda) \bar{x}(\lambda) d\lambda $$

$$ Y=\int I(\lambda) \bar{y}(\lambda) d\lambda $$

$$ Z=\int I(\lambda) \bar{z}(\lambda) d\lambda $$

其中 $I(\lambda)$ 为光谱功率分布，$\bar{x}, \bar{y}, \bar{z}$ 为颜色匹配函数。

**语法**

|代码|功能|
|:---|:---|
|`[X,Y,Z] = chromatch(spectrum, lambda);`|使用 *CIE 1931* 色度系统的颜色匹配函数，在波长波段 *lambda*（单位：nm）内，返回给定光谱功率分布 *spectrum*（单位面积单位波长的功率）计算得到的 *X*、*Y* 和 *Z* 三刺激值。|
|`[X,Y,Z] = chromatch(spectrum, lambda, 'chromaticity_system');`|使用指定色度系统 *'chromaticity_system'* 的颜色匹配函数，在波长波段 *lambda*（单位：nm）内，返回给定光谱功率分布 *spectrum*（单位面积单位波长的功率）计算得到的 *X*、*Y* 和 *Z* 三刺激值。|

**示例**

```msf
# create a dummy spectrum
lambda = linspace(380, 700, 500);             # unit: nm
spectrum = exp(-(lambda-550).^2 ./ (30).^2);  # spectral power distribution


[X1, Y1, Z1] = chromatch(spectrum, lambda);
[X2, Y2, Z2] = chromatch(spectrum, lambda, 'CIE 1931');
[X3, Y3, Z3] = chromatch(spectrum, lambda, 'CIE 1964');

```

**另见**

[`chromatchfun`](chromatchfun-zh.md)
