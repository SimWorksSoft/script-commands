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

1. Create a rectilinear dataset named `'E'` and add parameters and an attribute.

```msf
x = linspace(-1e-6, 1e-6, 5);
y = linspace(-1e-6, 1e-6, 4);
z = 0;
lambda = [1.5e-6; 1.55e-6; 1.6e-6];
Ex = rand(5, 4, 1, 3);
Ey = rand(5, 4, 1, 3);
Ez = rand(5, 4, 1, 3);

E = rectilineardataset('E', x, y, z);
E.addparameter("lambda", lambda, "f", c./lambda);
E.addattribute("E", Ex, Ey, Ez);
```

2. Get raw data with `getdata` and create a rectilinear dataset.

```msf
m = "FDTD::monitor"; # monitor name
x = getdata(m, "E", "x");
y = getdata(m, "E", "y");
z = getdata(m, "E", "z");
lambda = getdata(m, "E", "lambda");
Ex = getdata(m, "E", "Ex");
Ey = getdata(m, "E", "Ey");
Ez = getdata(m, "E", "Ez");

E = rectilineardataset('E', x, y, z);
E.addparameter("lambda", lambda, "f", c./lambda);
E.addattribute("E", Ex, Ey, Ez);
```

3. Access data in the created dataset.

```msf
params = E.getparameter();             # list all parameter names
attrs = E.getattribute();              # list all attribute names

x_val = E.x;                           # get coordinate x
lambda_val = E.getparameter("lambda"); # get parameter using getparameter
f_val = E.f;                           # get parameter using dot operator

E_val = E.getattribute("E");           # get vector attribute using getattribute
Ex_val = E.Ex;                         # get x-component of vector attribute E
```

**See also**
[`dataset`](script-variables-overview.md#dataset), [`matrixdataset`](matrixdataset.md), [`unstructureddataset`](unstructureddataset.md), [`addparameter`](addparameter.md), [`addattribute`](addattribute.md), [`getdata`](../../getting-data/getdata.md), [`getparameter`](../../getting-data/getparameter.md), [`getattribute`](../../getting-data/getattribute.md)
