---
title: matrixdataset
description: 介绍变量和常量中 `matrixdataset` 命令的用途、语法和示例。
keywords: matrixdataset,Script Variables,变量和常量
businessId: Script-Commands_matrixdataset
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# matrixdataset

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
创建一个空数据集。
数据集是由属性和参数组成的数据结构。详情请参阅 `addparameter` 和 `addattribute`。

**语法**
|代码| 功能|
|:---|:---|
|`matrixdataset;`|创建一个无名称的空数据集。|
|`matrixdataset('dts_name');`|创建一个名为 *'dts_name'* 的数据集。|

**示例**

1. 创建一个名为 `'epsr'` 的矩阵数据集，并添加参数和属性。

```msf
x = 1:3;
y = 1:4;
z = 1:5;
epsr = rand(3, 4, 5);

dataset = matrixdataset('epsr');
dataset.addparameter('x', x);
dataset.addparameter('y', y);
dataset.addparameter('z', z);
dataset.addattribute('epsr', epsr);
```

2. 使用 `getdata` 获取原始数据并创建矩阵数据集。

```msf
m = "FDTD::monitor"; # monitor name
lambda = getdata(m, "T", "lambda");
T_data = getdata(m, "T", "T");

T = matrixdataset('T');
T.addparameter("lambda", lambda, "f", c./lambda);
T.addattribute("T", T_data);
```

3. 访问已创建数据集中的数据。

```msf
params = T.getparameter();             # list all parameter names
attrs = T.getattribute();              # list all attribute names

lambda_val = T.getparameter("lambda"); # get parameter using getparameter
T_val = T.getattribute("T");           # get attribute using getattribute

f_val = T.f;                           # get parameter using dot operator
T_val2 = T.T;                          # get attribute using dot operator
```

**另见**
[`dataset`](script-variables-overview-zh.md#dataset), [`rectilineardataset`](rectilineardataset-zh.md), [`unstructureddataset`](unstructureddataset-zh.md), [`addparameter`](addparameter-zh.md), [`addattribute`](addattribute-zh.md), [`getdata`](../../getting-data/getdata-zh.md), [`getparameter`](../../getting-data/getparameter-zh.md), [`getattribute`](../../getting-data/getattribute-zh.md)
