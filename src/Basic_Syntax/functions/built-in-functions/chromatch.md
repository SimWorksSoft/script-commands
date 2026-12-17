---
title: chromatch
description: Returns the $X$, $Y$ and $Z$ tristimulus values calculated for a given spectral power distribution (power per unit wavelength per unit area) using the...
keywords: chromatch,Functions,函数
businessId: Script-Commands_chromatch
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# chromatch

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**
Returns the $X$, $Y$ and $Z$ tristimulus values calculated for a given spectral power distribution (power per unit wavelength per unit area) using the designated color matching functions of the chromaticity system( *CIE 1931* or *CIE 1964* ). The color matching function assumes that the wavelength of the spectral power distribution is in nanometers, $W / (m^{2}·nm)$. 

The expressions for the $X$, $Y$, and $Z$ values are calculated as follows:

$$ X=\int I(\lambda) \bar{x}(\lambda) d\lambda $$

$$ Y=\int I(\lambda) \bar{y}(\lambda) d\lambda $$

$$ Z=\int I(\lambda) \bar{z}(\lambda) d\lambda $$

where $I(\lambda)$ is the spectral power distribution and $\bar{x}, \bar{y}, \bar{z}$ are the color matching functions.

**Syntax**

|Code|Function|
|:---|:---|
|`[X,Y,Z] = chromatch(spectrum, lambda);`|Returns the *X*, *Y*, and *Z* tristimulus values calculated for spectral power distribution (power per unit wavelength per unit area) given by *spectrum* using the color matching functions of chromaticity system *CIE 1931* in wavelength band (unit: nm) *lambda*.|
|`[X,Y,Z] = chromatch(spectrum, lambda, 'chromaticity_system');`|Returns the *X*, *Y*  and *Z* tristimulus values calculated for spectral power distribution (power per unit wavelength per unit area) given by *spectrum* using the designated color matching functions of chromaticity system *'chromaticity_system'* in wavelength band (unit: nm) *lambda*. |

**Example**

```msf
# create a dummy spectrum
lambda = linspace(380, 700, 500);             # unit: nm
spectrum = exp(-(lambda-550).^2 ./ (30).^2);  # spectral power distribution


[X1, Y1, Z1] = chromatch(spectrum, lambda);
[X2, Y2, Z2] = chromatch(spectrum, lambda, 'CIE 1931');
[X3, Y3, Z3] = chromatch(spectrum, lambda, 'CIE 1964');

```

**See also**
[`chromatchfun`](chromatchfun.md)
