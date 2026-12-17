---
title: removesweepparameter
description: Removes a parameter from a parameter sweep, optimization or S-matrix sweep item.
keywords: removesweepparameter,Setting Objects,对象设置
businessId: Script-Commands_removesweepparameter
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# removesweepparameter

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Removes a parameter from a parameter sweep, optimization or S-matrix sweep item.

**Syntax**
|Code|Function|
|:---|:---|
|`removesweepparameter('name', 'parameter_name');`|Removes the row by parameter Name.|
|`removesweepparameter('name', index);`|Removes the index-th row (1-based), which is the S-Matrix ID for an S-matrix sweep.|

**Example**
```msf
removesweepparameter('width_sweep', 'width');
removesweepparameter('optimization', 1);
removesweepparameter('s-matrix sweep', 2);
```

**See also**
[`addsweepparameter`](addsweepparameter.md), [`removesweepresult`](removesweepresult.md), [`removeallportmodes`](removeallportmodes.md)
