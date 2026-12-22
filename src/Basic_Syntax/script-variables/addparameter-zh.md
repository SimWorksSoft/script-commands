---
title: addparameter
description: 介绍变量和常量中 `addparameter` 命令的用途、语法和示例。
keywords: addparameter,Script Variables,变量和常量
businessId: Script-Commands_addparameter
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# addparameter

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
向已定义的数据集添加指定参数。

**语法**
|代码| 功能|
|:---|:---|
|`R.addparameter('p_name', p);`|向数据集 *R* 添加名为 *'p_name'*、值为 *p* 的参数。|
|`R.addparameter('p1_name', p1, 'p2_name', p2, ...);`|向数据集 *R* 添加相互关联的参数 *p1_name*、*p2_name* 等。|

**示例**
```msf
x = 3;
y = 4;
p1 = 1;
p2 = 2;
dataset = matrixdataset('test_dataset');
dataset.addparameter('x', 1:x);
dataset.addparameter('y', 1:y);
dataset.addparameter('p1', p1, 'p2', p2);
```
**另见**
[`dataset`](script-variables-overview-zh.md#dataset), [`matrixdataset`](matrixdataset-zh.md), [`unstructureddataset`](unstructureddataset-zh.md), [`addattribute`](addattribute-zh.md)
