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
**Description**
Creates an empty dataset. 
Dataset is a data structure consisting of attributes and parameters. For details, see `addparameter` and `addattribute`.

**Syntax**
|Code| Function|
|:---|:---|
|`matrixdataset;`|Creates an empty dataset without a name.|
|`matrixdataset('dts_name');`|Create a dataset named *'dts_name'*. |

**Example**
Create a dataset named 'epsr'.

```msf
dataset=matrixdataset('epsr');
```

**See also**
[`dataset`](script-variables-overview-zh.md#dataset), [`rectilineardataset`](rectilineardataset-zh.md), [`unstructureddataset`](unstructureddataset-zh.md), [`addparameter`](addparameter-zh.md), [`addattribute`](addattribute-zh.md)
