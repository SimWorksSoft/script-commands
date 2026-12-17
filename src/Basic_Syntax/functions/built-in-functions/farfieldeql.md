---
title: farfieldeql
description: farfieldeql projects any surface fields from the pre-defined monitors to a series of points defined by vector lists. The X/Y/Z coordinates of each evaluation...
keywords: farfieldeql,Functions,函数
businessId: Script-Commands_farfieldeql
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# farfieldeql

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
`farfieldeql` projects any surface fields from the pre-defined monitors to a series of points defined by vector lists. The X/Y/Z coordinates of each evaluation point are taken element-by-element from the vector lists. This command returns three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system. This function can be used both in 2D and 3D simulation.

**Syntax**
|Code|Function|
|:---|:---|
|`[Ex, Ey, Ez] = farfieldeql(z, x, 0, nearfield, index_n2f);`|Returns the far field projection including three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system, which can be used in 2D simulation. The size of each component is determined by the length of *z*, *x* vector. |
|`[Ex, Ey, Ez] = farfieldeql(x, y, z, nearfield, index_n2f);`|Returns the far field projection including three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system, which can be used in 3D simulation. The size of each component is determined by the length of *x*, *y*, *z* vector.|

The meanings of the parameters in the above tabulation are illustrated as following:

|name|type|default|description|
|:---|:---|:---|:---|
|x|vector|-|The x coordinates of the grid points where far field is calculated. Column vector is recommended. The length of X is L or 1.|
|y|vector|-|The y coordinates of the grid points where far field is calculated. Column vector is recommended. The length of Y is L or 1.|
|z|vector|-|The z coordinates of the grid points where far field is calculated. Column vector is recommended. The length of Z is L or 1.|
|nearfield|struct|-|The near field data prepared for far field projection  from the `farfieldeqlprepareneardata` function.|
|index_n2f|num|1 (optional)|The background refractive index of the transmission process from near-field to far-field.|

**Compare between farfieldeql and farfieldeql2d**

Definition of far-field projection space and selection of simulation space:

|-|2D simulation|3D simulation|
|:-:|:-:|:-:|
|1D projection|`farfieldeql`|`farfieldeql`|
|2D projection|`farfieldeql2d`|`farfieldeql2d`|
|3D projection|-|`farfieldeql`|

> Notice: the $E^{ff}(E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff})$ is the exact result, but the scatter's far field should sum all monitors' projections over the "closed box" or far field analysis group.  

**Example**

```msf
# define phi in dashboard
phi = linspace(0, 360, 180);
# 3D simulation of 1D farfield
# define the projection plane
x = -sind(phi);
y = cosd(phi);
z = 0;
# calculate far field
myname = "FDTD::far field from a closed box::xp";
nearfield = farfieldeqlprepareneardata(myname);
[Ex_xp, Ey_xp, Ez_xp] = farfieldeql(x, y, z,nearfield);
# show the far field
figure;
polar(phi*pi/180, abs(Ex_xp),'b');
figure;
polar(phi*pi/180, abs(Ey_xp),'b');
figure;
polar(phi*pi/180, abs(Ez_xp),'b');
```

Result:
abs(Ex_xp):
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_example_Ex.png)

abs(Ey_xp):
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_example_Ey.png)

abs(Ez_xp):
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_example_Ez.png)

**See also**
[`farfieldeqlprepareneardata`](farfieldeqlprepareneardata.md), [`farfieldeql2d`](farfieldeql2d.md)
