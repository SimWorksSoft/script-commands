---
title: havesweepoptdata
description: Queries if the selected parameter sweep, optimization sweep, or S-Matrix sweep has the desired data. For S-Matrix sweeps, only FDTD and EME are supported.
keywords: havesweepoptdata,Getting Data,数据获取
businessId: Script-Commands_havesweepoptdata
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# havesweepoptdata

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Queries if the selected parameter sweep, optimization sweep, or S-Matrix sweep has the desired data.
For S-Matrix sweeps, only FDTD and EME are supported.

**Syntax**
|Code	|Function|
|:---|:---|
|`havesweepoptdata('sweep_name', 'data_name');`| Returns 1 if the parameter sweep, optimization sweep, or S-Matrix sweep named 'sweep_name' has the data named *'data_name'* .|

**See also**
[`getsweep`](../setting-objects/getsweep.md), [`havedata`](havedata.md)
