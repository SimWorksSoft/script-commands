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
**描述**
查询选中的参数扫描、优化扫描或 S 矩阵扫描是否包含所需数据。
对于 S 矩阵扫描，仅支持 FDTD 和 EME。

**语法**
|代码|功能|
|:---|:---|
|`havesweepoptdata('sweep_name', 'data_name');`|如果名为 'sweep_name' 的参数扫描、优化扫描或 S 矩阵扫描包含名为 *'data_name'* 的数据，则返回 1。|

**另见**
[`getsweep`](../setting-objects/getsweep-zh.md), [`havedata`](havedata-zh.md)
