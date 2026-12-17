---
title: removesweepresult
description: Removes a result to a parameter sweep, or a figure-of-merit row to an optimization. It is invalid on an S-matrix sweep.
keywords: removesweepresult,Setting Objects,对象设置
businessId: Script-Commands_removesweepresult
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# removesweepresult

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Removes a result to a parameter sweep, or a figure-of-merit row to an optimization. It is invalid on an S-matrix sweep.

**Syntax**
|Code|Function|
|:---|:---|
|`removesweepresult('name', 'result_name');`|Removes a result to a parameter sweep, or a figure-of-merit row to an optimization.|

**Example**
```msf
removesweepresult('width_sweep', 'T');
```

**See also**
[`addsweepresult`](addsweepresult.md), [`removesweepparameter`](removesweepparameter.md)
