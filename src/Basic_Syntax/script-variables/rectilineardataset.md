---
title: rectilineardataset
description: Creates an empty rectilinear dataset that is associated with the x/y/z coordinates in space. Like matrix datasets, rectilinear datasets can be parameterized,...
keywords: rectilineardataset,Script Variables,变量和常量
businessId: Script-Commands_rectilineardataset
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# rectilineardataset

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Creates an empty rectilinear dataset that is associated with the x/y/z coordinates in space. Like matrix datasets, rectilinear datasets can be parameterized, and can contain an arbitrary number of attributes and parameters.

**Syntax**
|Code| Function|
|:---|:---|
|`rectilineardataset(x,y,z);`|Creates an empty rectilinear dataset associated with the coordinates x/y/z.|
|`rectilineardataset('dataset_name',x,y,z);`|Creates a empty rectilinear dataset named "dataset_name" associated with the coordinates x/y/z. |

**Example**
Create a rectlinear dataset named 'E'.

```msf
m="FDTD::monitor"; # monitor name
x=getdata(m,"E","x");
y=getdata(m,"E","y");
z=getdata(m,"E","z");
lambda=getdata(m,"E","lambda");
Ex=getdata(m,"E","Ex");
Ey=getdata(m,"E","Ey");
Ez=getdata(m,"E","Ez");
E=rectilineardataset('E',x,y,z);
E.addparameter("lambda",lambda,"f",c./lambda);
E.addattribute("E",Ex,Ey,Ez);
```

**See also**
[`dataset`](script-variables-overview.md#dataset), [`matrixdataset`](matrixdataset.md), [`unstructureddataset`](unstructureddataset.md), [`addparameter`](addparameter.md), [`addattribute`](addattribute.md)
