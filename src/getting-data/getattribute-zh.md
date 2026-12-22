---
title: getattribute
description: 介绍数据获取中 `getattribute` 命令的用途、语法和示例。
keywords: getattribute,Getting Data,数据获取
businessId: Script-Commands_getattribute
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getattribute

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
获取所有属性列表或指定属性的值。同时支持矩阵数据集（matrixdataset）和非结构化数据集（unstructureddataset）。

**语法**

|代码|功能|
|:---|:---|
|`getattribute(dataset)` 或 `dataset.getattribute()`|获取所有属性列表。|
|`getattribute(dataset,'attr')` 或 `dataset.getattribute('attr')`|获取指定属性的值。|

**示例**
```msf
x = [-1;1;1;-1];
y = [-1;-1;1;1];
z = [0;0;0;0];
# point A; B; C; D;
C = [1,2,4;
    2,3,4];
# C is the connectivity matrix, each row contains three indices corresponding to the three vertices of a triangular face

Result=[1;2;3;4];
Result2 = [4;3;2;1];
uds = unstructureddataset('name',x,y,z,C);
uds.addparameter("f",1);
uds.addattribute("Result",Result);
uds.addattribute("Result2",Result2);

getattribute(uds)

uds.getattribute()

uds.getattribute('Result')
```

**另见**
[`addattribute`](../Basic_Syntax/script-variables/addattribute-zh.md), [`getparameter`](getparameter-zh.md)
