---
title: farfieldpolar
description: Returns far fields in a spherical coordinate system that is decomposed into plane wave spectrum (or Fourier series) in 2D or 3D simulation. For 3D simulation,...
keywords: farfieldpolar,Functions,函数
businessId: Script-Commands_farfieldpolar
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# farfieldpolar

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Returns far fields in a spherical coordinate system that is decomposed into plane wave spectrum (or Fourier series) in 2D or 3D simulation. For 3D simulation, it returns $E_r, E_{\theta}, E_{\phi}$. For 2D simulation, it returns $E_r, E_{\theta}, E_z$.

**Syntax**

|Code|Function|
|:---|:---|
|`[Er, Eth, Ephi] = farfieldpolar(myname, lambda_i, index, k_num1, k_num2);`|Projecting the given FDFP monitor to the far field, where `index` specifies the refractive index at the location of the FDFP monitor. Returns the far field projection including three electric field components $E_r, E_{\theta}, E_{\phi}$ in spherical coordinate system, which can be used in 3D simulation. This returns an $N \times M$ matrix if 1 wavelength point is projected, or a $N \times M \times P$ matrix if more than 1 wavelength point is projected, where $N$ and $M$ correspond to the resolution of the projection (k_num1, and k_num2), and $P$ corresponds to the number of frequency points projected.|
|`[Er, Eth, Ez] = farfieldpolar(myname, lambda_i, index, k_num1);`|Projecting the given FDFP monitor to the far field, where `index` specifies the refractive index at the location of the FDFP monitor. Returns the far field projection including three electric field components $E_r, E_{\theta}, E_z$ in spherical coordinate system, which can be used in 2D simulation. The result is an $N \times M$ matrix where the first dimension is the resolution of the far field projection, and the second dimension is the number of wavelength points projected.|

**Example**

This example demonstrates how to calculate the far field of a specified monitor.

```msf
# 3D simulation
# 1m far-field hemisphere
k_num1 = 200;
k_num2 = 200;
ux = linspace(-1, 1, k_num1);
uy = linspace(-1, 1, k_num2);

myname = "FDTD::field";
[Er, Eth, Ephi] = farfieldpolar(myname, 1, 1, k_num1, k_num2);
figure;
image(ux, uy, abs(Er));
figure;
image(ux, uy, abs(Eth));
figure;
image(ux, uy, abs(Ephi));
```
abs(Er):

![Er](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldpolar_Er.png)

abs(Eth):

![Eth](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldpolar_Eth.png)

abs(Ephi):

![Ephi](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldpolar_Ephi.png)

**See also**
[`farfieldas`](farfieldas.md)
