---
title: havesweepoptdata
description: 介绍数据获取中 `havesweepoptdata` 命令的用途、语法和示例。
keywords: havesweepoptdata,Getting Data,数据获取
businessId: Script-Commands_havesweepoptdata
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# havesweepoptdata

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**Description**
Queries if the selected parameter sweep, optimization sweep, or S-Matrix sweep has the desired data.
For S-Matrix sweeps, only FDTD and EME are supported.

**Syntax**
|Code	|Function|
|:---|:---|
|`havesweepoptdata('sweep_name', 'data_name');`| Returns 1 if the parameter sweep, optimization sweep, or S-Matrix sweep that named 'sweep_name' has the data named *'data_name'* .|

**See also**
[`getsweep`](../setting-objects/getsweep-zh.md), [`havedata`](havedata-zh.md)
