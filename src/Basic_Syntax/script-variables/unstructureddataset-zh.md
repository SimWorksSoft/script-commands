---
title: unstructureddataset
description: 介绍变量和常量中 `unstructureddataset` 命令的用途、语法和示例。
keywords: unstructureddataset,Script Variables,变量和常量
businessId: Script-Commands_unstructureddataset
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# unstructureddataset

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
创建一个空的非结构化数据集。
非结构化数据集表示与空间中任意 x/y/z 坐标关联的数据集，同时包含一个连接矩阵，用于定义这些点如何连接以构成线段、曲面或体。与矩阵数据集类似，非结构化数据集可以进行参数化，并可包含任意数量的属性和参数。

**语法**
|代码| 功能|
|:---|:---|
|`unstructureddataset(x,y,z,C);`|创建一个与 x/y/z 坐标以及用于连接这些点的连接矩阵关联的空非结构化数据集。参数 'x'、'y' 和 'z' 的长度必须相同，且等于点的总数。参数 'C' 应为一个整数矩阵，其行数等于网格中的单元形状数量，列数应为 2（线段）、3（三角形）或 4（四面体），且所有值均应为整数。|
|`unstructureddataset("dts_name",x,y,z,C);`|创建一个名为 *'dts_name'* 且与 x/y/z 坐标及连接矩阵关联的空非结构化数据集。|

**示例**

1. 创建一个名为 `'data'` 的非结构化数据集，并添加参数和属性。

```msf
x = [0; 1; 0; 0];
y = [0; 0; 1; 0];
z = [0; 0; 0; 1];
C = [1, 2, 3, 4]; # connectivity matrix (a tetrahedron)
V = [0; 1; 2; 3]; # scalar attribute defined on the 4 vertices

dataset = unstructureddataset('data', x, y, z, C);
dataset.addparameter("V_bias", 1);
dataset.addattribute("V", V);
```

2. 使用 `getdata` 获取原始数据并创建非结构化数据集。

```msf
m = "FDCharge::monitor"; # monitor name
x = getdata(m, "electrostatics", "x");
y = getdata(m, "electrostatics", "y");
z = getdata(m, "electrostatics", "z");
C = getdata(m, "electrostatics", "elements");
V = getdata(m, "electrostatics", "V");

uds = unstructureddataset('electrostatics', x, y, z, C);
uds.addattribute("V", V);
```

3. 访问已创建数据集中的数据。

```msf
params = uds.getparameter();           # list all parameter names
attrs = uds.getattribute();            # list all attribute names

x_val = uds.x;                         # get vertex coordinate x
C_val = uds.elements;                  # get connectivity matrix
V_val = uds.getattribute("V");         # get attribute using getattribute
V_val2 = uds.V;                        # get attribute using dot operator
```

**另见**
[`dataset`](script-variables-overview-zh.md#dataset), [`matrixdataset`](matrixdataset-zh.md), [`rectilineardataset`](rectilineardataset-zh.md), [`addparameter`](addparameter-zh.md), [`addattribute`](addattribute-zh.md), [`getdata`](../../getting-data/getdata-zh.md), [`getparameter`](../../getting-data/getparameter-zh.md), [`getattribute`](../../getting-data/getattribute-zh.md)
