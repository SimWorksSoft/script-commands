---
title: getparameter
description: 介绍数据获取中 `getparameter` 命令的用途、语法和示例。
keywords: getparameter,Getting Data,数据获取
businessId: Script-Commands_getparameter
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getparameter

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
获取所有参数列表或指定参数的值。同时支持矩阵数据集（matrixdataset）和非结构化数据集（unstructureddataset）。

**语法**

|代码|功能|
|:---|:---|
|`getparameter(dataset)` 或 `dataset.getparameter()`|获取所有参数列表。|
|`getparameter(dataset,'param')` 或 `dataset.getparameter('param')`|获取指定参数的值。|

**示例**

```msf
x=3;
y=4;
z=5;

mds=matrixdataset('abc');
mds.addparameter('p1',1:x,'p1_friend',1:x);
mds.addparameter('p2',1:y);
mds.addparameter('p3',1:z,'p4',1:z);

getparameter(mds)

mds.getparameter()

mds.getparameter('p1')
```

**另见**
[`addparameter`](../Basic_Syntax/script-variables/addparameter-zh.md), [`getattribute`](getattribute-zh.md)
