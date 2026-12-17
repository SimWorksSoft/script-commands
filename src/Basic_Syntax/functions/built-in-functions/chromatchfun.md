---
title: chromatchfun
description: Returns the set $\bar{x}$, $\bar{y}$, $\bar{z}$ of color matching functions of chromaticity system CIE 1931 or CIE 1964 in designated wavelength band (unit -...
keywords: chromatchfun,Functions,函数
businessId: Script-Commands_chromatchfun
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# chromatchfun

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**
Returns the set $\bar{x}$, $\bar{y}$, $\bar{z}$ of color matching functions of chromaticity system *CIE 1931* or *CIE 1964* in designated wavelength band (unit: nm), the result is dimensionless.

**Syntax**
|Code|Function|
|:---|:---|
|`D = chromatchfun('chromaticity_system');`|Gets the set of designated color matching functions in default wavelength band. The parameter *'chromaticity_system'* can be *'CIE 1931'* or *'CIE 1964'*. The first row of the result *D* is the wavelength (unit: nm), the second, third and fourth rows of the result *D* are $\bar{x}$, $\bar{y}$, $\bar{z}$ respectively.|
|`D = chromatchfun('chromaticity_system', lambda);`|Gets the set of designated color matching functions in wavelength band designated by wavelength parameter *lambda*. The parameter *'chromaticity_system'* can be *'CIE 1931'* or *'CIE 1964'*. The first row of the result *D* is the wavelength (unit: nm), the second, third and fourth rows of the result *D* are $\bar{x}$, $\bar{y}$, $\bar{z}$ respectively.|

**Example**  

This example shows how to get the list of available color matching functions and plot them.

```msf
D1 = chromatchfun('CIE 1931'); # CIE 1931
D2 = chromatchfun('CIE 1964'); # CIE 1964

plot(D1(1, :), D1(2, :), 'r');
holdon;
plot(D1(1, :), D1(3, :), 'g');
holdon;
plot(D1(1, :), D1(4,: ), 'b');
holdon;
plot(D2(1, :), D2(2, :), 'm--');
holdon;
plot(D2(1, :), D2(3, :), 'c--');
holdon;
plot(D2(1, :), D2(4, :), 'k--');
legend('xbar(CIE 1931)', 'ybar(CIE 1931)', 'zbar(CIE 1931)', 'xbar(CIE 1964)', 'ybar(CIE 1964)', 'zbar(CIE 1964)');
xlabel('wavelength(nm)');
ylabel('Color matching functions');
title('CIE 1931 and CIE 1964');

```

Result:

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/chromatchfun_example_20241018.png)

**See also**
[`chromatch`](chromatch.md)
