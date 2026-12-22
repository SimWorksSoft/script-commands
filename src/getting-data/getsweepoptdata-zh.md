---
title: getsweepoptdata
description: 介绍数据获取中 `getsweepoptdata` 命令的用途、语法和示例。
keywords: getsweepoptdata,Getting Data,数据获取
businessId: Script-Commands_getsweepoptdata
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getsweepoptdata

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
从参数扫描、优化或 S 矩阵扫描中获取结果。
对于 S 矩阵扫描，仅支持 FDTD 和 EME。

**语法**
|代码|功能|
|:---|:---|
|`getsweepoptdata('sweep_name', 'dataset_name')`|从名为 *'sweep_name'* 的参数扫描、优化或 S 矩阵扫描中获取名为 *'dataset_name'* 的数据集。|
|`getsweepoptdata('sweep_name', 'dataset_name', 'data_name')`|从指定的参数扫描、优化或 S 矩阵扫描中，获取名为 *'dataset_name'* 的数据集里名为 *'data_name'* 的数据。|

**示例**
从名为 'new optimization' 的优化中获取数据集 'fom history' 里的 'fom history' 数据。
```msf
fom_history = getsweepoptdata('new_optimization', 'fom history', 'fom history');
```

**另见**
[`getdata`](getdata-zh.md), [`getsweep`](../setting-objects/getsweep-zh.md)
