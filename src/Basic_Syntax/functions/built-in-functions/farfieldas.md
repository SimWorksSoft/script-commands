---
title: farfieldas
description: Returns far fields decomposed into plane wave spectrum (or Fourier series). In a 3D simulation, the far field is projected to a 1-meter hemisphere, while in a...
keywords: farfieldas,Functions,函数
businessId: Script-Commands_farfieldas
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# farfieldas

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Returns far fields decomposed into plane wave spectrum (or Fourier series). In a 3D simulation, the far field is projected to a 1-meter hemisphere, while in a 2D simulation, it is projected to a 1-meter semicircular ring.

**Syntax**

|Code|Function|
|:---|:---|
|`[Exfm, Eyfm, Ezfm] = farfieldas(myname, lambda_i, index, k_num1, k_num2);`|Projecting the given FDFP monitor to the far field, where `index` specifies the refractive index at the location of the FDFP monitor. Returns the far field projection including three electric field components $E_x^{fm}, E_y^{fm}, E_z^{fm}$ in Cartesian coordinate system, which can be used in 3D simulation. This returns an $N \times M$ matrix if 1 wavelength point is projected, or a $N \times M \times P$ matrix if more than 1 wavelength point is projected, where $N$ and $M$ correspond to the resolution of the projection (k_num1, and k_num2), and $P$ corresponds to the number of frequency points projected.|
|`[Exfm, Eyfm, Ezfm] = farfieldas(myname, lambda_i, index, k_num1 );`|Projecting the given FDFP monitor to the far field, where `index` specifies the refractive index at the location of the FDFP monitor. Returns the far field projection including three electric field components $E_x^{fm}, E_y^{fm}, E_z^{fm}$ in Cartesian coordinate system, which can be used in 2D simulation. The result is an $N \times M$ matrix where the first dimension is the resolution of the far field projection, and the second dimension is the number of wavelength points projected.|

The meanings of the parameters in the above tabulation are illustrated as following:

|name|type|default|description|
|:---|:---|:---|:---|
|myname|string|--|the name of the FDFP monitor|
|lambda_i|vector|1|the serial number of wavelength points|
|index|number|1|the index at the FDFP monitor center|
|k_num1|number|200(3D), 1000(2D)|the number of samples of kx|
|k_num2|number|200(3D)|the number of samples of ky|

**Example**

This example demonstrates how to calculate the far field of a 3D monitor. The electric field intensity $|E|^2$ is used to represent far field results.

```msf
# 3D simulation
# 1m far-field hemisphere
k_num1 = 200;
k_num2 = 200;
ux = linspace(-1,1,k_num1);
uy = linspace(-1,1,k_num2);

myname = "FDTD::field";
[Exfm, Eyfm, Ezfm] = farfieldas(myname, 1, 1, k_num1, k_num2);
E2 = abs(Exfm).^2 + abs(Eyfm).^2 + abs(Ezfm).^2;
image(ux, uy, E2);
```

$|E|^2$:

![E2](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldas_E2.png)

**See also**
[`farfieldeql`](farfieldeql.md), [`farfieldeql2d`](farfieldeql2d.md)
