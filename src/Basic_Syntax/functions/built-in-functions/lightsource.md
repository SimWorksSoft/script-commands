---
title: lightsource
description: Returns the desired set of light source from the available lists of D50, D65, or Standard Illuminant A.
keywords: lightsource,Functions,函数
businessId: Script-Commands_lightsource
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# lightsource

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the desired set of light source from the available lists of *D50*, *D65*, or *Standard Illuminant A*.

**Syntax**
|Code|Function|
|:---|:---|
|`S = lightsource('function');`|Gets the desired set of light source from the list of available ones. In this function, the number 1 represents "D50", the number 2 represents "D65", and the number 3 represents "Standard Illuminant A". The first row of result matrix *S* is the wavelength (unit: nm), the second row is the relative radiance spectrum of the light source. |

**Example**

This example shows how to get the list of available light sources and plot them.

```msf
# The first row is the wavelength,(360-830), unit: nm
# The second row is the relative radiance spectrum of the light source.

D50 = lightsource('D50'); # D50
D65 = lightsource('D65'); # D65
Standard_Illuminant_A = lightsource('Standard Illuminant A'); # Standard Illuminant A

# plot 
figure;
plot(D50(1, :),D50(2, :), 'r');
holdon;
plot(D65(1, :),D65(2, :), 'b');
holdon;
plot(Standard_Illuminant_A(1, :), Standard_Illuminant_A(2, :), 'k');
legend('D50', 'D65', 'Standard_Illuminant_A');
xlabel('wavelength(nm)');
ylabel('light source');
legend('D50', 'D65', 'Standard_Illuminant_A');
title('light source : D50, D65, Standard_Illuminant_A');

```

Result:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/lightsource_example.png)

**See also**
[`chromaspacexy`](chromaspacexy.md)
