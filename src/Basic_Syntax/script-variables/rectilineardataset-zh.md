---
title: rectilineardataset
description: 介绍变量和常量中 `rectilineardataset` 命令的用途、语法和示例。
keywords: rectilineardataset,Script Variables,变量和常量
businessId: Script-Commands_rectilineardataset
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# rectilineardataset

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
创建一个与空间中 x/y/z 坐标关联的空直线数据集。与矩阵数据集类似，直线数据集可以进行参数化，并可包含任意数量的属性和参数。

**语法**
|代码| 功能|
|:---|:---|
|`rectilineardataset(x,y,z);`|创建一个与 x/y/z 坐标关联的空直线数据集。|
|`rectilineardataset('dataset_name',x,y,z);`|创建一个名为 "dataset_name" 且与 x/y/z 坐标关联的空直线数据集。|

**示例**

1. 创建一个名为 `'E'` 的直线数据集，并添加参数和属性。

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

2. 使用 `getdata` 获取原始数据并创建直线数据集。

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

3. 访问已创建数据集中的数据。

```msf
params = E.getparameter();             # list all parameter names
attrs = E.getattribute();              # list all attribute names

x_val = E.x;                           # get coordinate x
lambda_val = E.getparameter("lambda"); # get parameter using getparameter
f_val = E.f;                           # get parameter using dot operator

E_val = E.getattribute("E");           # get vector attribute using getattribute
Ex_val = E.Ex;                         # get x-component of vector attribute E
```

**另见**
[`dataset`](script-variables-overview-zh.md#dataset), [`matrixdataset`](matrixdataset-zh.md), [`unstructureddataset`](unstructureddataset-zh.md), [`addparameter`](addparameter-zh.md), [`addattribute`](addattribute-zh.md), [`getdata`](../../getting-data/getdata-zh.md), [`getparameter`](../../getting-data/getparameter-zh.md), [`getattribute`](../../getting-data/getattribute-zh.md)
