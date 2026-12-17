---
title: farfieldeql2d
description: farfieldeql2d projects any surface fields from the pre-defined monitors to a series of points defined by vector lists. The X/Y/Z coordinates of each...
keywords: farfieldeql2d,Functions,函数
businessId: Script-Commands_farfieldeql2d
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# farfieldeql2d

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
`farfieldeql2d` projects any surface fields from the pre-defined monitors to a series of points defined by vector lists. The X/Y/Z coordinates of each evaluatation point are generated from the vector lists as the 2D/3D grid coordinates. This command returns three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system. This function can be used both in 2D and 3D simulation.
Calculate the far field projection on 2D projection surface.

**Syntax**
|Code|Function|
|:---|:---|
|`[Ex, Ey, Ez] = farfieldeql2d(z, x, 0, nearfield, index_n2f);`|Returns the far field projection including three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system, which can be used in 2D simulation. The size of each component is determined by the length of *z*, *x* vector.|
|`[Ex, Ey, Ez] = farfieldeql2d(x, y, z, nearfield, index_n2f);`|Returns the far field projection including three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system, which can be used in 3D simulation. The size of each component is determined by the length of *x*, *y*, *z* vector.|

The meanings of the parameters in the above tabulation are illustrated as following:

|name|type|default|description|
|:---|:---|:---|:---|
|x|vector|-|The x coordinates of the grid points where far field is calculated. Column vector is recommended. The length of X is M or 1.|
|y|vector|-|The y coordinates of the grid points where far field is calculated. Column vector is recommended. The length of Y is N or 1.|
|z|vector|-|The z coordinates of the grid points where far field is calculated. Column vector is recommended. The length of Z is P or 1.|
|nearfield|struct|-|The near field data prepared for far field projection  from the `farfieldeqlprepareneardata` function.|
|index_n2f|num|1 (optional)|The background refractive index of the transmission process from near-field to far-field.|

**Example**

```msf
# 2D simulation of 2D farfield
# define the projection plane
z = linspace(-1, 1, 72);
x = linspace(-1, 1, 70);
y = 0;

# calculate farfield
myname = "FDTD::far field from a closed box::zp";
nearfield = farfieldeqlprepareneardata(myname);
[Ez_xp, Ex_xp, Ey_xp] = farfieldeql2d(z, x, 0, nearfield);

# show the far field
figure;
image(x, z, abs(Ex_xp));
figure;
image(x, z, abs(Ey_xp));
figure;
image(x, z, abs(Ez_xp));
```

Result:

Ex_xp:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield2d_example_Ex.png)

Ey_xp:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield2d_example_Ey.png)

Ez_xp:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield2d_example_Ez.png)

**Reference**
C. A. Balanis, Antenna Theory and Design, 4th Edition. John Wiley & Sons , 2016.

**See also**
[`farfieldeqlprepareneardata`](farfieldeqlprepareneardata.md), [`farfieldeql`](farfieldeql.md)
