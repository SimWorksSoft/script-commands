---
title: chromaspacexy
description: Returns the $x$ and $y$ coordinates in the color space calculated using the given spectral power distribution (reflective cases), the light source, and color...
keywords: chromaspacexy,Functions,函数
businessId: Script-Commands_chromaspacexy
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# chromaspacexy

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**
Returns the $x$ and $y$ coordinates in the color space calculated using the given spectral power distribution (reflective cases), the light source, and color matching functions. 

The spectral power distribution is:
$$P(\lambda)=I(\lambda)R(\lambda)$$

where $I(\lambda)$ is the relative radiance spectrum of the light source, $R(\lambda)$ is the spectral power distribution(the simulated reflectance spectrum). The tristimulus values $X, Y$ and $Z$ are computed through:

$$X=\frac{1}{K}\int_{L} \bar{x}(\lambda)P(\lambda)d\lambda$$
$$Y=\frac{1}{K}\int_{L} \bar{y}(\lambda)P(\lambda)d\lambda$$
$$Z=\frac{1}{K}\int_{L} \bar{z}(\lambda)P(\lambda)d\lambda$$

Here, $\bar{x},\bar{y}$ and $\bar{z}$ are the CIE standard observer functions. The integrals are computed over the visible range $L$. $K$ is the normalized constant:

$$K=\int_{L} \bar{y}(\lambda)I(\lambda)d\lambda$$

The CIE chromaticity coordinate ($x, y, z$) can be obtained by normalization:

$$x=\frac{X}{X+Y+Z}$$
$$y=\frac{Y}{X+Y+Z}$$
$$z=\frac{Z}{X+Y+Z}=1-x-y$$

It is noteworthy that only two values of ($x, y, z$) are independent, because the intensity of the incident light source is normalized.

**Syntax**
|Code|Function|
|:---|:---|
|`[x,y] = chromaspacexy(spectrum,light,lambda);`|Returns the $x$ and $y$ coordinates in the color space according to the given spectral power distribution designated by *spectrum*, the light source designated by *light*, and color matching function of the chromaticity system *CIE 1931*.|
|`[x,y] = chromaspacexy(spectrum,light,lambda,'chromaticity_system');`|Returns the $x$ and $y$ coordinates in the color space according to the given spectral power distribution designated by *spectrum*, the light source designated by *light*, and color matching function of chromaticity system designated by *'chromaticity_system'*. The parameter *'chromaticity_system'* can be *'CIE 1931'* or *'CIE 1964'*.| 

**Example**

```msf
# create a dummy spectrum
lambda = linspace(380, 700, 500); # unit: nm
spectrum = exp(-(lambda-550).^2./(30).^2); # spectrum

# light source using D65
light_D65 = lightsource('D65'); 

# to gain the light source in desired wavelength points
light_source=interp(light_D65(2, :), light_D65(1, :), lambda); 

light=[lambda; light_source];

[x, y] = chromaspacexy(spectrum, light, lambda, 'CIE 1931');
```
