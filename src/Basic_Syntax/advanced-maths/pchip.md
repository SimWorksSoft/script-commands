---
title: pchip
description: Calculates 1D cubic interpolation by piecewise cubic Hermite interpolating polynomial (PCHIP).
keywords: pchip,Advanced Maths,高等数学
businessId: Script-Commands_pchip
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# pchip

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Calculates 1D cubic interpolation by piecewise cubic Hermite interpolating polynomial (PCHIP).

**Syntax**
|Code|Function|
|:---|:---|
|`pchip(D, x, x1);`|Calculates 1D cubic interpolation at new coordinates *x1* based on the original data D and original coordinates *x* using the PCHIP method.|

**Example**
```msf
x_old = -3:3; 
data_old = [-1 -1 -1 0 1 1 1]; 

x_new = -3:0.01:3;
data_new = pchip(data_old, x_old, x_new);

figure();
plot(x_old, data_old, "o");
holdon;
plot(x_new, data_new);
legend("data_old","data_new");
title("Piecewise Cubic Hermite Interpolating Polynomial");
```
Result:
![PCHIP](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/pchip_example.png)

**See also**
[`interp`](interp.md)
