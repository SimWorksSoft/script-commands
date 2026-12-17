---
title: chromatchuv
description: 介绍函数中 `chromatchuv` 命令的用途、语法和示例。
keywords: chromatchuv,Functions,函数
businessId: Script-Commands_chromatchuv
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# chromatchuv

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns the $u'$ and $v'$ chromaticity values according to the input X, Y and Z tristimulus values which are calculated by chromatch function. The chromatchuv function assumes that the wavelength unit of the spectral power distribution is nanometer, such as $W/(m^2·nm)$. 

$u'$ and $v'$ values are dimensionless and can be calculated as follows:

$$u' = \frac{4X}{X+15Y+3Z},v' = \frac{9Y}{X+15Y+3Z}$$

**Syntax**
|Code|Function|
|:---|:---|
|`[u, v] = chromatchxy(X, Y, Z);`|Returns the *u* and *v* chromaticity values according to the input *X, Y, Z*, which are calculated by chromatch function.|

**Example**

```msf
# create a dummy spectrum
lambda = linspace(380, 700, 500);             # unit: nm
spectrum = exp(-(lambda-550).^2 ./ (30).^2);  # spectral power distribution

[X1, Y1, Z1] = chromatch(spectrum, lambda);
[X2, Y2, Z2] = chromatch(spectrum, lambda, 'CIE 1931');
[X3, Y3, Z3] = chromatch(spectrum, lambda, 'CIE 1964');

[u2, v2] = chromatchuv(X2, Y2, Z2);
[u3, v3] = chromatchuv(X3, Y3, Z3);

```
**See also**
[`chromatchuv`](chromatchuv-zh.md)
