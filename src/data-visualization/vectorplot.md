---
title: vectorplot
description: Creates a vector plot by axis and data (like E field).
keywords: vectorplot,Data Visualization,数据可视化
businessId: Script-Commands_vectorplot
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# vectorplot

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Creates a vector plot by axis and data (like E field).

**Syntax**
|Code|Function|
|:---|:---|
|`vectorplot(x, y, z, Ex, Ey, Ez)`|Creates a vector plot. The parameters *x, y, z*  are coordinate vector arrays to set coordinate axis range respectively. The parameters *Ex, Ey, Ez* are field component matrices, whose dimensions are the same as ndgrid (*x, y, z*). |

**Example**
```msf
x = linspace(1, 8, 30);
y = linspace(1, 9, 40);
z = linspace(1, 10, 50);
[Ex, Ey, Ez] = ndgrid(x, y, z); # x,y,z determine the dimensions of Ex, Ey, EZ

Ez = Ex.^2+Ey.^2;               # set E field

figure; 
vectorplot(x, y, z, Ex, Ey, Ez);

```
Result:

![vectorplot_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/vectorplot_example.png)

**See also**
[`surf`](surf.md), [`mesh`](mesh.md), [`surfsph`](surfsph.md)
