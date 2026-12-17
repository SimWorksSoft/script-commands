---
title: addsweep
description: Adds a parameter sweep, optimization, or S-matrix sweep as a top-level item in Optimizations and Sweeps. For S-Matrix sweeps, only FDTD and EME are supported.
keywords: addsweep,Setting Objects,对象设置
businessId: Script-Commands_addsweep
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsweep

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a parameter sweep, optimization, or S-matrix sweep as a top-level item in Optimizations and Sweeps.
For S-Matrix sweeps, only FDTD and EME are supported.

**Syntax**
|Code|Function|
|:---|:---|
|`addsweep(type);`|Adds a parameter sweep, optimization, or S-matrix sweep as a top-level item in Optimizations and Sweeps. If type is not provided, by default type 0 will be applied to add a parameter sweep.|

The meanings of the parameters in the above tabulation are illustrated as following:
|Name|Type|Default|Description|
|:---:|:---:|:---:|:---|
|type|number|0|`type = 0` for a parameter sweep, `type = 1` for an optimization, `type = 2 or 3` for an S-matrix sweep.|

**Example**
```msf
addsweep;  # add a parameter sweep

addsweep(1);  # add an optimization

addsweep(2);  # add an S-matrix sweep
```

**See also**
[`insertsweep`](insertsweep.md), [`deletesweep`](deletesweep.md), [`setsweep`](setsweep.md), [`runsweep`](../simulation/runsweep.md)
