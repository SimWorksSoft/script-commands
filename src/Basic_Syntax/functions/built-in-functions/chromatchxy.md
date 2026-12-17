---
title: chromatchxy
description: Returns the x and y chromaticity values according to the input X, Y, and Z tristimulus values which are calculated by chromatch function. The chromatchxy...
keywords: chromatchxy,Functions,函数
businessId: Script-Commands_chromatchxy
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# chromatchxy

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the x and y chromaticity values according to the input X, Y, and Z tristimulus values which are calculated by chromatch function. The chromatchxy function assumes that the wavelength unit of the spectral power distribution is nanometer, such as $W/(m^2 · nm)$. 

$x$ and $y$ values are dimensionless and can be calculated as follows:
$$x=\frac{X}{X+Y+Z},y=\frac{Y}{X+Y+Z}$$

**Syntax**
|Code|Function|
|:---|:---|
|`[x, y] = chromatchxy(X, Y, Z);`|Returns the *x* and *y* chromaticity values according to the input *X, Y, Z*, which are calculated by chromatch function.|

**Example**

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

**See also**
[`chromatchxy`](chromatchxy.md)
